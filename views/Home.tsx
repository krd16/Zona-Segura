import React, { useState } from 'react';
import { Shield, BookHeart, ChevronRight, Moon, Sun, Lock, Globe, UserCircle, LogOut, History as HistoryIcon } from 'lucide-react';
import { ViewState } from '../types';
import { useUI } from '../contexts/UIContext';
import { useAuth } from '../contexts/AuthContext';

interface HomeProps {
  setView: (view: ViewState) => void;
}

export const Home: React.FC<HomeProps> = ({ setView }) => {
  const { theme, toggleTheme, language, setLanguage, t } = useUI();
  const { user, logout } = useAuth();
  const [showLangMenu, setShowLangMenu] = useState(false);

  const languages = [
    { code: 'es', label: 'Español' },
    { code: 'en', label: 'English' },
    { code: 'fr', label: 'Français' },
    { code: 'de', label: 'Deutsch' },
    { code: 'ar', label: 'العربية' }
  ];

  return (
    <div className="flex flex-col min-h-full px-6 py-6 max-w-md mx-auto animate-fade-in relative">
      
      {/* Top Controls */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-2">
            <div className="relative">
                <button 
                    onClick={() => setShowLangMenu(!showLangMenu)}
                    className="flex items-center gap-1 bg-white dark:bg-calm-800 px-3 py-2 rounded-full shadow-sm border border-calm-100 dark:border-calm-700 text-calm-600 dark:text-calm-300 text-xs font-bold uppercase"
                >
                    <Globe size={14} /> {language}
                </button>
                {showLangMenu && (
                    <div className="absolute top-full left-0 mt-2 bg-white dark:bg-calm-800 rounded-xl shadow-xl border border-calm-100 dark:border-calm-700 overflow-hidden z-20 min-w-[120px]">
                        {languages.map(lang => (
                            <button 
                                key={lang.code}
                                onClick={() => { setLanguage(lang.code as any); setShowLangMenu(false); }}
                                className="w-full text-left px-4 py-2 hover:bg-safe-50 dark:hover:bg-calm-700 text-sm text-calm-700 dark:text-calm-200 flex justify-between"
                            >
                                {lang.label}
                                {language === lang.code && <div className="w-2 h-2 rounded-full bg-safe-500"></div>}
                            </button>
                        ))}
                    </div>
                )}
            </div>
            
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full bg-white dark:bg-calm-800 text-calm-600 dark:text-calm-300 shadow-sm border border-calm-100 dark:border-calm-700 hover:scale-105 transition-transform"
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>
        </div>

        {user ? (
             <div className="flex items-center gap-2">
                <button onClick={() => setView(ViewState.HISTORY)} className="p-2 bg-white dark:bg-calm-800 rounded-full text-calm-600 dark:text-calm-300 shadow-sm border border-calm-100 dark:border-calm-700" title={t('viewHistory')}>
                    <HistoryIcon size={18} />
                </button>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-safe-50 dark:bg-safe-900/20 rounded-full border border-safe-100 dark:border-safe-800">
                    <UserCircle size={16} className="text-safe-600" />
                    <span className="text-xs font-bold text-safe-700 dark:text-safe-300">{user.username}</span>
                </div>
                <button onClick={logout} className="p-2 text-calm-400 hover:text-red-500">
                    <LogOut size={16} />
                </button>
             </div>
        ) : (
            <button 
                onClick={() => setView(ViewState.AUTH)}
                className="text-xs font-bold text-calm-500 hover:text-safe-600 bg-white dark:bg-calm-800 px-4 py-2 rounded-full shadow-sm border border-calm-100 dark:border-calm-700"
            >
                {t('loginTitle')}
            </button>
        )}
      </div>

      {/* Hero Section */}
      <div className="text-center mb-10 space-y-4 mt-4">
        <div className="mx-auto w-20 h-20 bg-safe-50 dark:bg-safe-900/30 rounded-full flex items-center justify-center mb-6 shadow-sm ring-1 ring-safe-100 dark:ring-safe-800">
          <Shield className="w-10 h-10 text-safe-600 dark:text-safe-400" />
        </div>
        <h1 className="text-4xl font-display font-bold text-calm-800 dark:text-white tracking-tight leading-tight">
          {t('welcomeTitle')}
        </h1>
        <p className="text-lg text-calm-600 dark:text-calm-300 leading-relaxed font-light">
          {t('welcomeSubtitle')}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="space-y-4 w-full">
        <button
          onClick={() => setView(ViewState.REPORT_FLOW)}
          className="group relative w-full bg-calm-800 dark:bg-calm-700 text-white rounded-2xl p-6 shadow-xl shadow-calm-800/10 dark:shadow-none transition-all hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] text-left overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <Shield size={80} />
          </div>
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-1">{t('btnReportTitle')}</h3>
            <p className="text-calm-200 dark:text-calm-300 text-sm font-light">{t('btnReportDesc')}</p>
          </div>
          <div className="absolute bottom-6 right-6 bg-white/10 rounded-full p-2">
            <ChevronRight size={20} />
          </div>
        </button>

        <button
          onClick={() => setView(ViewState.RESOURCES)}
          className="group relative w-full bg-white dark:bg-calm-800 text-safe-800 dark:text-safe-200 border-2 border-safe-100 dark:border-safe-900 rounded-2xl p-6 shadow-sm transition-all hover:bg-safe-50 dark:hover:bg-calm-700 hover:scale-[1.02] active:scale-[0.98] text-left"
        >
           <div className="absolute top-0 right-0 p-6 opacity-10 text-safe-500">
            <BookHeart size={80} />
          </div>
          <div className="relative z-10">
            <h3 className="text-xl font-semibold mb-1">{t('btnResourcesTitle')}</h3>
            <p className="text-calm-500 dark:text-calm-400 text-sm font-light">{t('btnResourcesDesc')}</p>
          </div>
        </button>
      </div>

      {/* Redesigned Time Capsule Button */}
      <div className="mt-10">
        <button 
          onClick={() => setView(ViewState.TIME_CAPSULE)} 
          className="w-full relative overflow-hidden bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-5 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-between group"
        >
           <div className="absolute top-0 left-0 w-full h-full bg-white/0 group-hover:bg-white/10 transition-colors"></div>
           <div className="flex items-center gap-4 z-10">
              <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm text-white">
                 <Lock size={24} />
              </div>
              <div className="text-left text-white">
                  <span className="block font-bold text-lg">{t('btnTimeCapsule')}</span>
                  <span className="block text-xs text-blue-100 opacity-90">{t('btnTimeCapsuleDesc')}</span>
              </div>
           </div>
           <ChevronRight className="text-white z-10 opacity-70 group-hover:opacity-100 transition-opacity" />
        </button>
      </div>
    </div>
  );
};
