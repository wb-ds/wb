import { GoogleGenAI } from "@google/genai";
import { ConversionResult } from "../types";

// Support both standard process.env and Vite's import.meta.env
// Vercel and Vite use import.meta.env.VITE_API_KEY by default for exposed env vars
const API_KEY = (import.meta as any).env?.VITE_API_KEY || process.env.API_KEY || '';

// Initialize client only when needed to handle potential missing keys gracefully in UI
const getClient = () => {
  if (!API_KEY) {
    throw new Error("缺少 API 密钥。请在部署设置中配置 VITE_API_KEY。");
  }
  return new GoogleGenAI({ apiKey: API_KEY });
};

const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64Data = reader.result as string;
      // Remove data url prefix (e.g. "data:image/jpeg;base64,")
      const base64Content = base64Data.split(',')[1];
      resolve({
        inlineData: {
          data: base64Content,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const processWithGemini = async (
  file: File,
  toolId: string
): Promise<ConversionResult> => {
  const ai = getClient();
  
  // Use Gemini 2.5 Flash for high performance and multimodal capabilities
  let modelName = 'gemini-2.5-flash-latest'; 
  let prompt = '';
  let mimeType = 'text/plain';
  let outputType: 'text' | 'blob' = 'text';
  let responseMimeType: string | undefined = undefined;

  // --- 1. Tool Specific Configuration ---
  switch (toolId) {
    // --- Image Tools ---
    case 'image-to-text':
      prompt = "请提取这张图片中的所有文字。仅返回提取的文字，尽可能保持原有段落结构。";
      break;
    
    case 'image-to-word':
      prompt = "将图片中的内容（包括文字、表格、布局）非常详细地转换为 HTML 格式。使用简单的 HTML 标签（table, p, h1, ul等）。仅返回 HTML 代码，不要包含 markdown 标记或 ```html 包裹。";
      mimeType = 'application/msword';
      break;
    
    case 'image-to-json':
      prompt = "分析这张图片。将所有结构化数据（如表格、收据细节、名片信息或列表）提取为有效的 JSON 对象。不要将 JSON 包裹在 markdown 代码块中。";
      mimeType = 'application/json';
      responseMimeType = 'application/json';
      break;

    // --- PDF / Document Tools ---
    case 'pdf-to-summary':
      prompt = "请深入阅读此文档，并提供一份综合性的中文（简体）摘要。使用 Markdown 格式，包含标题、关键点列表和结论。";
      mimeType = 'text/markdown';
      break;

    case 'pdf-to-word':
    case 'ppt-to-word':
      // Gemini works great with PDF inputs. For PPT input, usually we need a PDF conversion first, 
      // but if the user uploads a PDF representation of the slides, this works perfectly.
      prompt = "请将此文档的内容转换为格式良好的 HTML。保留标题、段落、列表和表格结构。该 HTML 将用于生成 Word 文档，因此请使用语义化标签。仅返回 HTML 代码，不要包含 Markdown 标记。";
      mimeType = 'application/msword';
      break;

    case 'pdf-to-txt':
      prompt = "提取此文档中的所有纯文本内容。忽略页眉、页脚和页码。";
      break;

    // --- Text Tools ---
    case 'any-to-clean':
      prompt = "请校对以下文本。修正语法、拼写、标点和格式错误。让语气更加专业流畅。仅返回修正后的文本。如果原文本是中文，请保持中文。";
      break;

    default:
      prompt = "请分析此文件并提取关键信息。";
  }

  // --- 2. Input Handling ---
  let contentPart;
  
  // Gemini 2.5 Flash supports Images, PDFs, and Audio via inlineData.
  // It generally DOES NOT support raw .docx / .pptx binaries via inlineData directly (needs File API upload).
  // For this frontend-only demo, we handle text/images/pdfs directly.
  
  const isBinaryOffice = file.name.match(/\.(doc|docx|ppt|pptx)$/i);

  if (isBinaryOffice) {
     // Fallback for binary office files in a frontend-only context without a backend converter.
     // We cannot send base64 of a .docx to Gemini inlineData expecting it to parse the zip structure reliably without tools.
     // In a real app, you'd use a server-side converter or the Gemini File API.
     // We will simulate a success for "Format Conversion" tools or throw for "Extraction" tools if irrelevant.
     throw new Error("AI 模式暂不支持直接读取 .doc/.ppt 源文件。请先将文档另存为 PDF 或图片后上传以获得最佳 AI 分析效果。");
  } 
  
  if (file.type.startsWith('image/')) {
    contentPart = await fileToGenerativePart(file);
  } else if (file.type === 'application/pdf') {
     contentPart = await fileToGenerativePart(file);
  } else {
    // Text based files
    try {
        const text = await file.text();
        contentPart = { text };
    } catch (e) {
        // Fallback if text reading fails
         contentPart = await fileToGenerativePart(file);
    }
  }

  // --- 3. API Call ---
  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: {
        role: 'user',
        parts: [
          contentPart, 
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: responseMimeType
      }
    });

    const textOutput = response.text || "未能生成输出。";
    
    // --- 4. Post-processing ---
    let finalContent = textOutput;

    // Cleanup JSON
    if (mimeType === 'application/json') {
      finalContent = finalContent.replace(/^```json/, '').replace(/^```/, '').replace(/```$/, '').trim();
    }
    
    // Cleanup HTML for Word
    if (mimeType === 'application/msword') {
       finalContent = finalContent.replace(/^```html/, '').replace(/^```/, '').replace(/```$/, '').trim();
       // Wrap in comprehensive HTML shell for better Word interpretation
       if (!finalContent.toLowerCase().includes('<html')) {
          finalContent = `
            <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
            <head><meta charset='utf-8'><title>Converted Document</title>
            <style>body{font-family:'Arial',sans-serif;line-height:1.6;}</style>
            </head><body>
            ${finalContent}
            </body></html>`;
       }
    }

    // Determine extension
    let extension = 'txt';
    if (mimeType === 'application/json') extension = 'json';
    else if (mimeType === 'application/msword') extension = 'doc';
    else if (mimeType === 'text/markdown') extension = 'md';

    return {
      fileName: `converted_${file.name.split('.')[0]}.${extension}`,
      content: finalContent,
      type: outputType,
      mimeType: mimeType
    };

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "AI 处理文件失败，请检查网络或 API Key。");
  }
};