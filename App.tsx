import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ToolCard } from './components/ToolCard';
import { ConversionWorkspace } from './components/ConversionWorkspace';
import { HistoryDrawer } from './components/HistoryDrawer';
import { LoginModal } from './components/LoginModal';
import { SettingsModal } from './components/SettingsModal';
import { TOOLS } from './constants';
import { Tool, ToolCategory } from './types';
import { Image as ImageIcon, FileText } from 'lucide-react';
import { HistoryProvider } from './contexts/HistoryContext';
import { AuthProvider } from './contexts/AuthContext';
import { SettingsProvider } from './contexts/SettingsContext';

export default function App() {
  const [activeTool, setActiveTool] = useState<Tool | null>(null);

  // Group tools for display
  const documentTools = TOOLS.filter(t => t.category === ToolCategory.DOCUMENT);
  const aiTools = TOOLS.filter(t => t.category === ToolCategory.AI_EXTRACT);

  return (
    <AuthProvider>
      <SettingsProvider>
        <HistoryProvider>
          <div className="min-h-screen bg-[#0f172a] text-white selection:bg-indigo-500/30 selection:text-indigo-200">
            <Navbar />
            <HistoryDrawer />
            <LoginModal />
            <SettingsModal />
            
            <main className="relative">
              {/* Background Gradients */}
              <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                 <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/5 blur-[120px]"></div>
                 <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/5 blur-[120px]"></div>
              </div>

              {!activeTool ? (
                <>
                  <Hero onExplore={() => {
                    document.getElementById('tools-section')?.scrollIntoView({ behavior: 'smooth' });
                  }} />
                  
                  <div id="tools-section" className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
                    {/* AI Tools Section */}
                    <div className="mb-16 animate-in slide-in-from-bottom-8 duration-700 delay-100">
                      <div className="flex items-center gap-3 mb-8">
                        <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                          <ImageIcon className="w-6 h-6" />
                        </div>
                        <h2 className="text-2xl font-bold">AI 智能提取与分析</h2>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {aiTools.map((tool) => (
                          <ToolCard key={tool.id} tool={tool} onClick={setActiveTool} />
                        ))}
                      </div>
                    </div>

                    {/* Document Tools Section */}
                    <div className="animate-in slide-in-from-bottom-8 duration-700 delay-200">
                       <div className="flex items-center gap-3 mb-8">
                        <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
                          <FileText className="w-6 h-6" />
                        </div>
                        <h2 className="text-2xl font-bold">文档格式转换</h2>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {documentTools.map((tool) => (
                          <ToolCard key={tool.id} tool={tool} onClick={setActiveTool} />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <footer className="border-t border-white/5 py-12 text-center text-slate-500 text-sm">
                    <p>© 2024 FlowConvert 智能助手. 保留所有权利.</p>
                  </footer>
                </>
              ) : (
                <div className="min-h-[calc(100vh-80px)] pt-20 animate-in fade-in zoom-in-95 duration-300">
                  <ConversionWorkspace tool={activeTool} onBack={() => setActiveTool(null)} />
                </div>
              )}
            </main>
          </div>
        </HistoryProvider>
      </SettingsProvider>
    </AuthProvider>
  );
}