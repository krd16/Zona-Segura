import React, { useState } from 'react';
import { AlertTriangle, X, CheckCircle2, LogOut } from 'lucide-react';
import { useUI } from '../contexts/UIContext';
import { useAuth } from '../contexts/AuthContext';
import { SchoolSelector } from './SchoolSelector';

export const PanicButton: React.FC = () => {
  const [showConfirm, setShowConfirm] = useState(false);
  const [alertSent, setAlertSent] = useState(false);
  const { t } = useUI();
  const { user, updateUserSchool } = useAuth();
  
  // Local state for school selection in panic mode if user doesn't have one
  const [tempSchool, setTempSchool] = useState('');

  const effectiveSchool = user?.school || tempSchool;

  const handlePanic = () => {
    if (!effectiveSchool) return; // Prevent sending without location

    if (user && !user.school && tempSchool) {
        updateUserSchool(tempSchool); // Save it for future
    }

    setAlertSent(true);
    setTimeout(() => {
        setAlertSent(false);
        setShowConfirm(false);
    }, 3000);
  };

  const handleQuickExit = () => {
    window.location.href = "https://www.google.com";
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4 items-end">
        <button 
            onClick={handleQuickExit}
            className="bg-calm-700 hover:bg-calm-800 text-white p-3 rounded-full shadow-lg transition-transform hover:scale-105 flex items-center gap-2 group dark:bg-calm-600"
            title={t('quickExit')}
        >
            <LogOut size={20} />
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap font-medium text-sm">
                {t('quickExit')}
            </span>
        </button>

        <button
          onClick={() => setShowConfirm(!showConfirm)}
          className="relative bg-red-600 hover:bg-red-700 text-white p-5 rounded-full shadow-xl shadow-red-500/40 transition-all hover:scale-110 active:scale-95 group"
        >
          <div className="absolute inset-0 rounded-full border-4 border-red-400 opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
          <AlertTriangle size={32} className="relative z-10 animate-pulse-slow" />
        </button>
      </div>

      {showConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white dark:bg-calm-800 rounded-3xl p-6 w-full max-w-sm shadow-2xl animate-slide-up border border-red-100 dark:border-red-900/30">
            {alertSent ? (
              <div className="flex flex-col items-center text-center space-y-4 py-4">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-display font-semibold text-gray-800 dark:text-white">{t('panicSentTitle')}</h3>
                <p className="text-gray-600 dark:text-calm-300">{t('panicSentDesc')}</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                    <h3 className="text-xl font-display font-bold text-red-600 dark:text-red-400">{t('panicTitle')}</h3>
                    <button onClick={() => setShowConfirm(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                        <X size={24} />
                    </button>
                </div>
                <p className="text-gray-600 dark:text-calm-300 text-sm leading-relaxed">
                  {t('panicDesc')}
                </p>

                {/* School Selector if not set */}
                {!user?.school && (
                    <div className="mt-2 p-3 bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-800/30">
                        <p className="text-xs text-red-600 dark:text-red-300 font-bold mb-2">{t('selectSchoolPanic')}</p>
                        <SchoolSelector onSelect={setTempSchool} selectedSchool={tempSchool} />
                    </div>
                )}
                {user?.school && (
                     <div className="mt-2 text-sm text-gray-500">
                        Ubicación: <b>{user.school}</b>
                     </div>
                )}

                <div className="flex gap-3 mt-6">
                  <button 
                    onClick={() => setShowConfirm(false)}
                    className="flex-1 py-3 px-4 rounded-xl border border-gray-200 dark:border-calm-600 text-gray-600 dark:text-calm-300 font-medium hover:bg-gray-50 dark:hover:bg-calm-700"
                  >
                    {t('cancel')}
                  </button>
                  <button 
                    onClick={handlePanic}
                    disabled={!effectiveSchool}
                    className="flex-1 py-3 px-4 rounded-xl bg-red-600 text-white font-bold hover:bg-red-700 shadow-lg shadow-red-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {t('panicConfirm')}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
