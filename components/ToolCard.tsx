import React from 'react';
import { Tool } from '../types';
import clsx from 'clsx';
import { Sparkles } from 'lucide-react';

interface ToolCardProps {
  tool: Tool;
  onClick: (tool: Tool) => void;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool, onClick }) => {
  return (
    <button
      onClick={() => onClick(tool)}
      className="group relative flex flex-col items-start p-6 glass-panel rounded-2xl hover:bg-white/5 transition-all duration-300 hover:-translate-y-1 text-left w-full h-full"
    >
      <div className={clsx(
        "w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors",
        tool.isAiPowered ? "bg-indigo-500/20 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white" : "bg-slate-700/50 text-slate-400 group-hover:bg-slate-600 group-hover:text-white"
      )}>
        <tool.icon className="w-6 h-6" />
      </div>

      <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
        {tool.name}
        {tool.isAiPowered && <Sparkles className="w-3 h-3 text-indigo-400" />}
      </h3>
      
      <p className="text-sm text-slate-400 leading-relaxed">
        {tool.description}
      </p>

      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.5)]"></div>
      </div>
    </button>
  );
};