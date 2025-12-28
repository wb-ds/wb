import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';

export const Hero: React.FC<{ onExplore: () => void }> = ({ onExplore }) => {
  const { t } = useSettings();

  return (
    <div className="relative pt-28 pb-16 md:pt-32 md:pb-20 px-4 sm:px-6 text-center overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[800px] h-[300px] md:h-[800px] bg-indigo-500/10 rounded-full blur-[60px] md:blur-[100px] -z-10 pointer-events-none"></div>
      
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-indigo-300 text-xs md:text-sm font-medium mb-6 md:mb-8">
        <Sparkles className="w-3 h-3 md:w-4 md:h-4" />
        <span>{t('hero.badge')}</span>
      </div>

      <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-6">
        {t('hero.title.1')} <br />
        <span className="gradient-text">{t('hero.title.2')}</span>
      </h1>
      
      <p className="max-w-2xl mx-auto text-base md:text-lg text-slate-400 mb-8 md:mb-10 leading-relaxed px-2">
        {t('hero.subtitle')}
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button 
          onClick={onExplore}
          className="group relative w-full sm:w-auto px-8 py-4 bg-white text-slate-900 rounded-full font-bold text-base md:text-lg hover:bg-slate-100 transition-all flex items-center justify-center gap-2 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]"
        >
          {t('hero.cta')}
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};