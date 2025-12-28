import { 
  FileText, 
  Image as ImageIcon, 
  FileJson, 
  FileType, 
  Wand2, 
  FileCheck,
  Presentation
} from 'lucide-react';
import { Tool, ToolCategory } from './types';

export const TOOLS: Tool[] = [
  {
    id: 'word-to-pdf',
    name: 'Word 转 PDF',
    description: '高效将 DOCX 文档转换为 PDF 格式。',
    icon: FileText,
    category: ToolCategory.DOCUMENT,
    accept: '.doc,.docx',
    targetExtension: 'pdf'
  },
  {
    id: 'ppt-to-pdf',
    name: 'PPT 转 PDF',
    description: '将演示文稿转换为 PDF 文档，保持原有排版。',
    icon: Presentation,
    category: ToolCategory.DOCUMENT,
    accept: '.ppt,.pptx',
    targetExtension: 'pdf'
  },
  {
    id: 'ppt-to-word',
    name: 'PPT 转 Word',
    description: '将演示文稿的大纲和内容转换为可编辑的 Word 文档。',
    icon: Presentation,
    category: ToolCategory.DOCUMENT,
    accept: '.ppt,.pptx',
    targetExtension: 'docx'
  },
  {
    id: 'pdf-to-word',
    name: 'PDF 转 Word',
    description: '将 PDF 文件转换回可编辑的 Word 文档。',
    icon: FileType,
    category: ToolCategory.DOCUMENT,
    accept: '.pdf',
    targetExtension: 'docx'
  },
  {
    id: 'rtf-to-pdf',
    name: 'RTF 转 PDF',
    description: '将 RTF 富文本文件转换为 PDF。',
    icon: FileText,
    category: ToolCategory.DOCUMENT,
    accept: '.rtf',
    targetExtension: 'pdf'
  },
  {
    id: 'txt-to-pdf',
    name: 'TXT 转 PDF',
    description: '将纯文本文件转换为 PDF 文档。',
    icon: FileText,
    category: ToolCategory.DOCUMENT,
    accept: '.txt',
    targetExtension: 'pdf'
  },
  {
    id: 'image-to-pdf',
    name: '图片转 PDF',
    description: '将图片转换为 PDF 文档（无损）。',
    icon: ImageIcon,
    category: ToolCategory.DOCUMENT,
    accept: 'image/*',
    targetExtension: 'pdf'
  },
  {
    id: 'pdf-to-txt',
    name: 'PDF 转 TXT',
    description: '提取 PDF 中的纯文本内容。',
    icon: FileType,
    category: ToolCategory.DOCUMENT,
    accept: '.pdf',
    targetExtension: 'txt'
  },
  {
    id: 'image-to-text',
    name: '图片转文字 (OCR)',
    description: '使用先进的 AI 技术从图片中提取文字。',
    icon: ImageIcon,
    category: ToolCategory.AI_EXTRACT,
    accept: 'image/*',
    targetExtension: 'txt',
    isAiPowered: true
  },
  {
    id: 'image-to-word',
    name: '图片转 Word',
    description: '将图片内容转换为可编辑的 Word 文档。',
    icon: FileText,
    category: ToolCategory.AI_EXTRACT,
    accept: 'image/*',
    targetExtension: 'doc',
    isAiPowered: true
  },
  {
    id: 'pdf-to-summary',
    name: 'PDF 智能摘要',
    description: '快速获取 PDF 文档的中文核心摘要。',
    icon: Wand2,
    category: ToolCategory.AI_EXTRACT,
    accept: '.pdf',
    targetExtension: 'md',
    isAiPowered: true
  },
  {
    id: 'image-to-json',
    name: '图片转 JSON',
    description: '将图片中的结构化数据（表格、收据）转换为 JSON 格式。',
    icon: FileJson,
    category: ToolCategory.AI_EXTRACT,
    accept: 'image/*',
    targetExtension: 'json',
    isAiPowered: true
  },
  {
    id: 'any-to-clean',
    name: '文本校对与润色',
    description: '修复语法错误，润色文字并优化格式。',
    icon: FileCheck,
    category: ToolCategory.AI_EXTRACT,
    accept: '.txt,.md',
    targetExtension: 'txt',
    isAiPowered: true
  }
];