import React from 'react';
import { RefreshCw, History, LogOut, Settings as SettingsIcon } from 'lucide-react';
import { useHistory } from '../contexts/HistoryContext';
import { useAuth } from '../contexts/AuthContext';
import { useSettings } from '../contexts/SettingsContext';

export const Navbar: React.FC = () => {
  const { setIsOpen: setHistoryOpen } = useHistory();
  const { user, isAuthenticated, openLoginModal, logout } = useAuth();
  const { openSettings, t } = useSettings();

  return (
    <nav className="w-full h-16 md:h-20 border-b border-white/5 bg-slate-900/50 backdrop-blur-md fixed top-0 z-50 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
        <div className="flex items-center gap-2 md:gap-3 cursor-pointer" onClick={() => window.location.reload()}>
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <RefreshCw className="text-white w-5 h-5 md:w-6 md:h-6" />
          </div>
          <span className="text-lg md:text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            FlowConvert
          </span>
        </div>
        
        <div className="flex items-center gap-3 sm:gap-6">
          <button 
            onClick={() => setHistoryOpen(true)}
            className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
            title={t('nav.history')}
          >
            <History className="w-5 h-5" />
            <span className="hidden sm:inline">{t('nav.history')}</span>
          </button>
          
          <button
             onClick={openSettings}
             className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
             title={t('nav.settings')}
          >
             <SettingsIcon className="w-5 h-5" />
          </button>

          <div className="h-6 w-px bg-slate-800 hidden sm:block"></div>
          
          {isAuthenticated && user ? (
            <div className="flex items-center gap-3 pl-0 sm:pl-2">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-slate-200 hidden lg:block">
                  {user.name}
                </span>
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="w-8 h-8 md:w-9 md:h-9 rounded-full border border-indigo-500/30 bg-slate-800"
                />
              </div>
              <button 
                onClick={logout}
                className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                title={t('nav.logout')}
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button 
              onClick={openLoginModal}
              className="text-xs md:text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors hover:bg-indigo-500/10 px-3 py-1.5 md:px-4 md:py-2 rounded-lg whitespace-nowrap"
            >
              {t('nav.login')}
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};