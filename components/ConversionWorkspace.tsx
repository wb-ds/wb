import React, { useState, useRef, useCallback } from 'react';
import { Tool, ConversionStatus, ConversionResult, BatchItem } from '../types';
import { UploadCloud, File as FileIcon, X, Download, ArrowLeft, RefreshCcw, Eye, Trash2, Plus, Play, Copy, Code, FileText as FileTextIcon } from 'lucide-react';
import { Button } from './Button';
import { processWithGemini } from '../services/geminiService';
import { useHistory } from '../contexts/HistoryContext';
import { useSettings } from '../contexts/SettingsContext';

interface WorkspaceProps {
  tool: Tool;
  onBack: () => void;
}

export const ConversionWorkspace: React.FC<WorkspaceProps> = ({ tool, onBack }) => {
  const [batchItems, setBatchItems] = useState<BatchItem[]>([]);
  const [isProcessingBatch, setIsProcessingBatch] = useState(false);
  const [previewItem, setPreviewItem] = useState<BatchItem | null>(null);
  const [previewMode, setPreviewMode] = useState<'source' | 'render'>('source');
  const [isDragging, setIsDragging] = useState(false);
  const dragCounter = useRef(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const { addToHistory } = useHistory();
  const { settings, notifyTaskCompletion, t, showToast } = useSettings();

  const handleFilesAdded = (files: FileList | null) => {
    if (!files) return;
    
    const newItems: BatchItem[] = Array.from(files).map(file => ({
      id: crypto.randomUUID(),
      file,
      status: ConversionStatus.IDLE
    }));

    setBatchItems(prev => [...prev, ...newItems]);
    setPreviewItem(null); 
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFilesAdded(e.target.files);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current += 1;
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setIsDragging(true);
    }
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current -= 1;
    if (dragCounter.current === 0) {
      setIsDragging(false);
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    dragCounter.current = 0;
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFilesAdded(e.dataTransfer.files);
      e.dataTransfer.clearData();
    }
  }, []);

  const handleRemoveItem = (id: string) => {
    setBatchItems(prev => prev.filter(item => item.id !== id));
    if (previewItem?.id === id) setPreviewItem(null);
  };

  const fileToDataURL = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
  };

  const handleDownload = (item: BatchItem) => {
    if (!item.result) return;
    
    const blob = item.result.type === 'blob' 
      ? item.result.content as Blob 
      : new Blob([item.result.content as string], { type: item.result.mimeType });
      
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = item.result.fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopy = async (content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      showToast(t('toast.copySuccess'), 'success');
    } catch (err) {
      showToast(t('toast.copyFail'), 'error');
    }
  };

  const processSingleItem = async (item: BatchItem): Promise<BatchItem> => {
    try {
      let result: ConversionResult;

      // --- Client Side Processing Logic ---
      if (tool.id === 'image-to-pdf') {
         const { jsPDF } = await import('jspdf');
         const pdf = new jsPDF();
         const imgData = await fileToDataURL(item.file);
         const imgProps = pdf.getImageProperties(imgData);
         const pdfWidth = pdf.internal.pageSize.getWidth();
         const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
         
         pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
         const blob = pdf.output('blob');
         
         result = {
            fileName: `converted_${item.file.name.split('.')[0]}.pdf`,
            content: blob,
            type: 'blob',
            mimeType: 'application/pdf'
         };
      } 
      else if (tool.id === 'txt-to-pdf') {
         // Local TXT to PDF using jsPDF
         const text = await item.file.text();
         const { jsPDF } = await import('jspdf');
         const pdf = new jsPDF();
         const splitText = pdf.splitTextToSize(text, 180);
         pdf.text(splitText, 15, 15);
         const blob = pdf.output('blob');

         result = {
            fileName: `converted_${item.file.name.split('.')[0]}.pdf`,
            content: blob,
            type: 'blob',
            mimeType: 'application/pdf'
         };
      }
      else if (tool.isAiPowered || tool.id.includes('to-word') || tool.id.includes('to-txt')) {
        // --- AI Processing ---
        result = await processWithGemini(item.file, tool.id);
      } 
      else {
        // --- Fallback / Simulation for Binary-to-Binary ---
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const isSupportedSimulation = ['word-to-pdf', 'ppt-to-pdf', 'rtf-to-pdf'].includes(tool.id);
        
        if (isSupportedSimulation) {
           const { jsPDF } = await import('jspdf');
           const pdf = new jsPDF();
           pdf.setFontSize(16);
           pdf.text("FlowConvert Demo Mode", 20, 20);
           pdf.setFontSize(12);
           pdf.text("Binary file conversion (e.g. DOCX/PPT to PDF) requires", 20, 40);
           pdf.text("a backend server engine (like LibreOffice).", 20, 50);
           pdf.text("This PDF is generated client-side to demonstrate the UI flow.", 20, 60);
           pdf.text(`Original File: ${item.file.name}`, 20, 80);
           
           const blob = pdf.output('blob');
           result = {
              fileName: `converted_${item.file.name.split('.')[0]}.pdf`,
              content: blob,
              type: 'blob',
              mimeType: 'application/pdf'
           };
        } else {
           throw new Error("Conversion tool not implemented for this file type.");
        }
      }
      
      addToHistory({
        toolName: tool.name,
        originalName: item.file.name,
        result: result
      });

      return { ...item, status: ConversionStatus.COMPLETED, result };
    } catch (err: any) {
      console.error(err);
      return { ...item, status: ConversionStatus.ERROR, error: err.message || "转换失败" };
    }
  };

  const handleConvertBatch = async () => {
    if (batchItems.length === 0) return;

    if (tool.isAiPowered && !process.env.API_KEY) {
       showToast("请先在代码或环境变量中配置 Gemini API Key", "error");
       return;
    }

    setIsProcessingBatch(true);
    setPreviewItem(null);

    const newItems = [...batchItems];
    let hasSuccess = false;
    
    for (let i = 0; i < newItems.length; i++) {
      if (newItems[i].status === ConversionStatus.COMPLETED) continue; 

      setBatchItems(prev => prev.map((item, idx) => idx === i ? { ...item, status: ConversionStatus.PROCESSING } : item));
      
      const updatedItem = await processSingleItem(newItems[i]);
      
      setBatchItems(prev => prev.map((item, idx) => idx === i ? updatedItem : item));
      newItems[i] = updatedItem; 

      if (updatedItem.status === ConversionStatus.COMPLETED) {
        hasSuccess = true;
        if (settings.autoDownload) {
          handleDownload(updatedItem);
        }
      }
    }

    setIsProcessingBatch(false);
    
    if (hasSuccess) {
      notifyTaskCompletion();
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 md:py-12">
      <button 
        onClick={onBack}
        className="flex items-center text-slate-400 hover:text-white mb-6 md:mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        {t('workspace.back')}
      </button>

      <div 
        className="glass-panel rounded-2xl md:rounded-3xl p-4 md:p-8 relative overflow-hidden min-h-[400px] md:min-h-[500px] flex flex-col transition-colors duration-200"
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        {/* Drag Overlay */}
        {isDragging && (
          <div className="absolute inset-0 z-50 bg-slate-900/90 backdrop-blur-sm border-2 border-dashed border-indigo-500 rounded-2xl md:rounded-3xl flex flex-col items-center justify-center animate-in fade-in duration-200 pointer-events-none p-4 text-center">
             <div className="bg-indigo-500/20 p-6 rounded-full mb-4 animate-bounce">
                <UploadCloud className="w-12 h-12 text-indigo-400" />
             </div>
             <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{t('workspace.dragDrop')}</h3>
             <p className="text-slate-400">{t('workspace.dragDropDesc')}</p>
          </div>
        )}

        {/* Header - Stacks on mobile */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 md:mb-8 pb-4 md:pb-6 border-b border-white/5 gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center flex-shrink-0">
              <tool.icon className="w-6 h-6 md:w-7 md:h-7" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-white leading-tight">{tool.name}</h2>
              <p className="text-slate-400 text-xs md:text-sm">{t('workspace.batchMode')}</p>
            </div>
          </div>
          
          {batchItems.length > 0 && (
             <div className="flex w-full sm:w-auto gap-3">
               <Button 
                  variant="secondary" 
                  className="!py-2 !px-4 text-sm flex-1 sm:flex-initial"
                  onClick={() => setBatchItems([])}
                  disabled={isProcessingBatch}
               >
                 <Trash2 className="w-4 h-4 mr-2" />
                 {t('workspace.clear')}
               </Button>
               <Button 
                  className="!py-2 !px-4 text-sm flex-1 sm:flex-initial"
                  onClick={handleConvertBatch}
                  disabled={isProcessingBatch || batchItems.every(i => i.status === ConversionStatus.COMPLETED)}
               >
                  {isProcessingBatch ? (
                    <>
                      <RefreshCcw className="w-4 h-4 mr-2 animate-spin" />
                      {t('workspace.processing')}
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2 fill-current" />
                      {t('workspace.convertAll')}
                    </>
                  )}
               </Button>
             </div>
          )}
        </div>

        {/* Content Area */}
        {batchItems.length === 0 ? (
          /* Empty State / Upload */
          <div 
            className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-slate-700 rounded-xl md:rounded-2xl p-6 md:p-12 text-center hover:border-indigo-500/50 hover:bg-white/5 transition-all cursor-pointer group"
            onClick={() => fileInputRef.current?.click()}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept={tool.accept}
              multiple
              onChange={handleFileChange}
            />
            <div className="w-16 h-16 md:w-20 md:h-20 bg-slate-800 rounded-full flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform">
              <UploadCloud className="w-8 h-8 md:w-10 md:h-10 text-indigo-400" />
            </div>
            <h3 className="text-lg md:text-xl font-medium text-white mb-2">{t('workspace.dragDrop')}</h3>
            <p className="text-slate-500 mb-6 text-sm md:text-base">{t('workspace.dragDropDesc')} • {tool.accept}</p>
            <Button variant="secondary" className="w-full sm:w-auto">{t('workspace.selectFile')}</Button>
          </div>
        ) : (
          /* File List & Preview Layout */
          <div className="flex-1 flex flex-col md:flex-row gap-6 overflow-hidden min-h-0">
            
            {/* File List */}
            <div className={`flex-1 flex flex-col min-w-0 ${previewItem ? 'hidden md:flex' : 'flex'}`}>
              <div className="flex-1 overflow-y-auto pr-2 space-y-3 min-h-[300px] md:min-h-0">
                {batchItems.map((item) => (
                  <div 
                    key={item.id}
                    className={`flex items-center p-3 md:p-4 rounded-xl border transition-all ${
                      item.status === ConversionStatus.ERROR 
                        ? 'bg-red-500/5 border-red-500/20' 
                        : item.status === ConversionStatus.COMPLETED
                        ? 'bg-green-500/5 border-green-500/20'
                        : 'bg-slate-800/40 border-white/5'
                    }`}
                  >
                    {/* Icon */}
                    <div className="mr-3 md:mr-4 text-slate-400">
                      <FileIcon className="w-6 h-6 md:w-8 md:h-8" />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0 mr-3 md:mr-4">
                      <p className="text-sm font-medium text-white truncate">{item.file.name}</p>
                      <p className="text-xs text-slate-500">
                        {(item.file.size / 1024).toFixed(1)} KB
                        {item.status === ConversionStatus.ERROR && <span className="text-red-400 ml-2 block sm:inline">• {item.error}</span>}
                      </p>
                    </div>

                    {/* Status & Actions */}
                    <div className="flex items-center gap-2">
                       {item.status === ConversionStatus.PROCESSING && (
                         <RefreshCcw className="w-5 h-5 text-indigo-400 animate-spin" />
                       )}
                       
                       {item.status === ConversionStatus.COMPLETED && (
                         <div className="flex items-center gap-2">
                           {item.result?.type === 'text' && (
                             <button 
                               onClick={() => setPreviewItem(item)}
                               className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-indigo-300 transition-colors"
                               title={t('workspace.preview')}
                             >
                               <Eye className="w-5 h-5" />
                             </button>
                           )}
                           <button 
                             onClick={() => handleDownload(item)}
                             className="p-2 bg-green-500/20 hover:bg-green-500/30 text-green-400 rounded-lg transition-colors"
                             title={t('workspace.download')}
                           >
                             <Download className="w-5 h-5" />
                           </button>
                         </div>
                       )}

                       {item.status === ConversionStatus.IDLE && (
                         <button 
                           onClick={() => handleRemoveItem(item.id)}
                           className="p-2 hover:bg-white/10 rounded-lg text-slate-500 hover:text-red-400 transition-colors"
                         >
                           <X className="w-5 h-5" />
                         </button>
                       )}
                    </div>
                  </div>
                ))}
                
                {/* Add More Button */}
                <div 
                   className="border-2 border-dashed border-slate-700/50 rounded-xl p-4 text-center hover:border-indigo-500/30 hover:bg-white/5 transition-all cursor-pointer text-slate-500 hover:text-indigo-300 flex items-center justify-center gap-2"
                   onClick={() => fileInputRef.current?.click()}
                >
                   <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept={tool.accept}
                    multiple
                    onChange={handleFileChange}
                  />
                   <Plus className="w-4 h-4" />
                   {t('workspace.addMore')}
                </div>
              </div>
            </div>

            {/* Preview Panel */}
            {previewItem && (
               <div className="flex-1 md:w-1/2 bg-slate-900 rounded-2xl border border-white/10 flex flex-col overflow-hidden animate-in fade-in slide-in-from-right-4 duration-300 fixed md:static inset-0 z-50 md:z-auto m-0 md:m-0">
                  <div className="p-4 border-b border-white/5 flex items-center justify-between bg-slate-800/50 mt-safe md:mt-0">
                     <h3 className="font-medium flex items-center gap-2 truncate max-w-[200px] text-white">
                        <Eye className="w-4 h-4 text-indigo-400" />
                        <span className="truncate">{previewItem.file.name}</span>
                     </h3>
                     <div className="flex items-center gap-1">
                        {/* Copy Button */}
                        <button 
                           onClick={() => handleCopy(previewItem.result?.content as string)} 
                           className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors"
                           title={t('workspace.copy')}
                        >
                           <Copy className="w-4 h-4" />
                        </button>

                        {/* View Toggle (Only if HTML/MD) */}
                        {previewItem.result?.mimeType.includes('html') && (
                           <div className="flex bg-slate-800 rounded-lg p-0.5 border border-slate-700 ml-2">
                              <button 
                                 onClick={() => setPreviewMode('source')}
                                 className={`p-1.5 rounded-md transition-all ${previewMode === 'source' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
                                 title={t('workspace.previewSource')}
                              >
                                 <Code className="w-4 h-4" />
                              </button>
                              <button 
                                 onClick={() => setPreviewMode('render')}
                                 className={`p-1.5 rounded-md transition-all ${previewMode === 'render' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
                                 title={t('workspace.previewRender')}
                              >
                                 <FileTextIcon className="w-4 h-4" />
                              </button>
                           </div>
                        )}

                        <button onClick={() => setPreviewItem(null)} className="md:hidden p-2 ml-2 text-slate-400">
                           <X className="w-6 h-6" />
                        </button>
                     </div>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto bg-slate-950/50 relative">
                      {previewMode === 'render' && previewItem.result?.mimeType.includes('html') ? (
                         <div className="p-6 bg-white text-black min-h-full prose prose-sm max-w-none">
                            <div dangerouslySetInnerHTML={{ __html: previewItem.result.content as string }} />
                         </div>
                      ) : (
                         <pre className="p-4 text-xs md:text-sm text-slate-300 font-mono whitespace-pre-wrap leading-relaxed">
                           {previewItem.result?.content as string}
                         </pre>
                      )}
                  </div>
                  
                  <div className="p-4 border-t border-white/5 bg-slate-800/50 flex justify-end pb-safe">
                     <Button 
                       onClick={() => handleDownload(previewItem)}
                       className="w-full md:w-auto"
                       variant="primary"
                     >
                        <Download className="w-4 h-4 mr-2" />
                        {t('workspace.download')}
                     </Button>
                  </div>
               </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};