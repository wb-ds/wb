import React from 'react';
import { useHistory } from '../contexts/HistoryContext';
import { X, Clock, Download, FileText, Trash2, History as HistoryIcon } from 'lucide-react';
import { Button } from './Button';

export const HistoryDrawer: React.FC = () => {
  const { isOpen, setIsOpen, items, clearHistory } = useHistory();

  if (!isOpen) return null;

  const handleDownload = (item: any) => {
    const result = item.result;
    if (!result) return;
    
    const blob = result.type === 'blob' 
      ? result.content as Blob 
      : new Blob([result.content as string], { type: result.mimeType });
      
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = result.fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('zh-CN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity"
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-slate-900 border-l border-white/10 shadow-2xl z-50 transform transition-transform duration-300 ease-out flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-slate-800/50">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <HistoryIcon className="w-5 h-5 text-indigo-400" />
            转换历史
          </h2>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-slate-500">
              <Clock className="w-12 h-12 mb-4 opacity-20" />
              <p>暂无转换记录</p>
              <p className="text-xs mt-2 text-slate-600">本次会话的转换将显示在这里</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="bg-white/5 border border-white/5 rounded-xl p-4 hover:border-indigo-500/30 transition-all group">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium px-2 py-1 rounded-md bg-indigo-500/20 text-indigo-300">
                      {item.toolName}
                    </span>
                    <span className="text-xs text-slate-500">{formatTime(item.timestamp)}</span>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 mb-4">
                  <div className="p-2 bg-slate-800 rounded-lg text-slate-400">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate" title={item.originalName}>
                      {item.originalName}
                    </p>
                    <p className="text-xs text-green-400 mt-0.5">转换成功</p>
                  </div>
                </div>

                <Button 
                  variant="secondary" 
                  className="w-full !py-2 !text-sm flex items-center justify-center gap-2 group-hover:bg-indigo-600 group-hover:border-indigo-500 group-hover:text-white transition-all"
                  onClick={() => handleDownload(item)}
                >
                  <Download className="w-4 h-4" />
                  下载 {item.result.fileName}
                </Button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-4 border-t border-white/5 bg-slate-800/30">
            <Button 
              variant="ghost" 
              className="w-full text-red-400 hover:text-red-300 hover:bg-red-500/10"
              onClick={clearHistory}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              清空历史记录
            </Button>
          </div>
        )}
      </div>
    </>
  );
};