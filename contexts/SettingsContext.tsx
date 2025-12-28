import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { dictionary, Language, DictionaryKey } from '../utils/dictionary';
import { Toast, ToastType } from '../components/Toast';

interface Settings {
  autoDownload: boolean;
  notifications: boolean;
  language: Language;
  theme: 'dark' | 'light';
}

interface SettingsContextType {
  settings: Settings;
  updateSetting: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  isOpen: boolean;
  openSettings: () => void;
  closeSettings: () => void;
  t: (key: DictionaryKey) => string;
  showToast: (message: string, type?: ToastType) => void;
  notifyTaskCompletion: () => void;
}

const defaultSettings: Settings = {
  autoDownload: false,
  notifications: true, // Default to true so user experiences the feature
  language: 'zh',
  theme: 'dark'
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

// Simple "ding" sound base64
const NOTIFICATION_SOUND = "data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU"; // Shortened placeholder, real sound logic below

export const SettingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [isOpen, setIsOpen] = useState(false);
  
  // Toast State
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);

  // Load settings from local storage
  useEffect(() => {
    const storedSettings = localStorage.getItem('flowconvert_settings');
    if (storedSettings) {
      try {
        setSettings({ ...defaultSettings, ...JSON.parse(storedSettings) });
      } catch (e) {
        console.error("Failed to parse settings", e);
      }
    }
  }, []);

  const updateSetting = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings(prev => {
      const newSettings = { ...prev, [key]: value };
      localStorage.setItem('flowconvert_settings', JSON.stringify(newSettings));
      return newSettings;
    });
  };

  const t = (key: DictionaryKey): string => {
    return dictionary[settings.language][key] || key;
  };

  const showToast = (message: string, type: ToastType = 'info') => {
    setToast({ message, type });
  };

  const notifyTaskCompletion = () => {
    if (settings.notifications) {
      // 1. Show Toast
      showToast(t('toast.conversionSuccess'), 'success');
      
      // 2. Play Sound (Create oscillator for a pleasant 'ding')
      try {
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContext) {
          const ctx = new AudioContext();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          
          osc.connect(gain);
          gain.connect(ctx.destination);
          
          osc.type = 'sine';
          osc.frequency.setValueAtTime(880, ctx.currentTime); // A5
          osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.5);
          
          gain.gain.setValueAtTime(0.1, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
          
          osc.start();
          osc.stop(ctx.currentTime + 0.5);
        }
      } catch (e) {
        console.error("Audio play failed", e);
      }
    }
  };

  return (
    <SettingsContext.Provider value={{ 
      settings, 
      updateSetting,
      isOpen,
      openSettings: () => setIsOpen(true),
      closeSettings: () => setIsOpen(false),
      t,
      showToast,
      notifyTaskCompletion
    }}>
      {children}
      
      {/* Global Toast Container */}
      <div className="fixed top-24 right-4 z-[110] flex flex-col gap-2 pointer-events-none">
        <div className="pointer-events-auto">
          {toast && (
            <Toast 
              message={toast.message} 
              type={toast.type} 
              onClose={() => setToast(null)} 
            />
          )}
        </div>
      </div>
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};