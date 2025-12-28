import React from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { useAuth } from '../contexts/AuthContext';
import { X, Settings as SettingsIcon, Download, Bell, Globe, Moon, Monitor, Trash2 } from 'lucide-react';
import { Button } from './Button';
import { useHistory } from '../contexts/HistoryContext';

export const SettingsModal: React.FC = () => {
  const { isOpen, closeSettings, settings, updateSetting, t, showToast } = useSettings();
  const { user } = useAuth();
  const { clearHistory } = useHistory();

  if (!isOpen) return null;

  const handleClearHistory = () => {
    clearHistory();
    showToast(t('toast.historyCleared'), 'success');
  };

  const Toggle: React.FC<{ checked: boolean; onChange: (checked: boolean) => void }> = ({ checked, onChange }) => (
    <button 
      onClick={() => onChange(!checked)}
      className={`relative w-11 h-6 rounded-full transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-900 ${
        checked ? 'bg-indigo-600' : 'bg-slate-700'
      }`}
    >
      <span 
        className={`inline-block w-5 h-5 transform bg-white rounded-full shadow transition-transform duration-200 ease-in-out mt-0.5 ml-0.5 ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={closeSettings}
      />

      {/* Modal Content */}
      <div className="relative w-[90%] md:w-full max-w-lg bg-slate-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="p-5 md:p-6 border-b border-white/5 flex items-center justify-between bg-slate-800/50">
          <h2 className="text-lg md:text-xl font-bold flex items-center gap-2 text-white">
            <SettingsIcon className="w-5 h-5 text-indigo-400" />
            {t('settings.title')}
          </h2>
          <button 
            onClick={closeSettings}
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 md:p-6 space-y-6 md:space-y-8 overflow-y-auto">
          
          {/* Section: General */}
          <section>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">{t('settings.general')}</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/40 border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{t('settings.language')}</p>
                    <p className="text-xs text-slate-500">{t('settings.language.desc')}</p>
                  </div>
                </div>
                <select 
                  value={settings.language}
                  onChange={(e) => updateSetting('language', e.target.value as 'zh' | 'en')}
                  className="bg-slate-900 border border-slate-700 text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2"
                >
                  <option value="zh">简体中文</option>
                  <option value="en">English</option>
                </select>
              </div>

               {/* Mock Theme Selection */}
               <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/40 border border-white/5 opacity-75 cursor-not-allowed" title="暂仅支持深色模式">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
                    <Moon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{t('settings.theme')}</p>
                    <p className="text-xs text-slate-500">{t('settings.theme.desc')}</p>
                  </div>
                </div>
                <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-700">
                    <button className="p-1 rounded bg-slate-700"><Moon className="w-4 h-4 text-white" /></button>
                    <button className="p-1 rounded text-slate-500"><Monitor className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          </section>

          {/* Section: Conversion */}
          <section>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">{t('settings.conversion')}</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/40 border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-500/10 rounded-lg text-green-400">
                    <Download className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{t('settings.autoDownload')}</p>
                    <p className="text-xs text-slate-500">{t('settings.autoDownload.desc')}</p>
                  </div>
                </div>
                <Toggle 
                  checked={settings.autoDownload} 
                  onChange={(val) => updateSetting('autoDownload', val)} 
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/40 border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-yellow-500/10 rounded-lg text-yellow-400">
                    <Bell className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{t('settings.notifications')}</p>
                    <p className="text-xs text-slate-500">{t('settings.notifications.desc')}</p>
                  </div>
                </div>
                <Toggle 
                  checked={settings.notifications} 
                  onChange={(val) => updateSetting('notifications', val)} 
                />
              </div>
            </div>
          </section>

          {/* Section: Data */}
          <section>
             <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">{t('settings.data')}</h3>
             <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/5">
                <h4 className="text-sm font-medium text-white mb-2">{t('settings.clearData')}</h4>
                <p className="text-xs text-slate-400 mb-4">{t('settings.clearData.desc')}</p>
                <Button variant="ghost" className="text-red-400 hover:bg-red-500/10 hover:text-red-300 !px-0" onClick={handleClearHistory}>
                   <Trash2 className="w-4 h-4 mr-2" />
                   {t('settings.clearHistory')}
                </Button>
             </div>
          </section>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/5 bg-slate-800/30 text-center flex-shrink-0">
           <p className="text-xs text-slate-500">
             {t('settings.footer')} • {user ? `${t('settings.loggedIn')}: ${user.name}` : t('settings.notLoggedIn')}
           </p>
        </div>
      </div>
    </div>
  );
};