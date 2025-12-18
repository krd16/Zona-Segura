import React, { useState } from 'react';
import { ViewState } from './types';
import { Home } from './views/Home';
import { ReportFlow } from './views/ReportFlow';
import { Resources } from './views/Resources';
import { TimeCapsule } from './views/TimeCapsule';
import { PanicButton } from './components/PanicButton';
import { Auth } from './views/Auth';
import { History } from './views/History';
import { CheckCircle2 } from 'lucide-react';
import { useUI } from './contexts/UIContext';
import { AuthProvider } from './contexts/AuthContext';

const MainApp: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);
  const { t } = useUI();

  const renderView = () => {
    switch (currentView) {
      case ViewState.HOME:
        return <Home setView={setCurrentView} />;
      case ViewState.REPORT_FLOW:
        return <ReportFlow setView={setCurrentView} />;
      case ViewState.RESOURCES:
        return <Resources setView={setCurrentView} />;
      case ViewState.TIME_CAPSULE:
        return <TimeCapsule setView={setCurrentView} />;
      case ViewState.AUTH:
        return <Auth setView={setCurrentView} />;
      case ViewState.HISTORY:
        return <History setView={setCurrentView} />;
      case ViewState.SUCCESS:
        return (
           <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center animate-fade-in max-w-md mx-auto">
             <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6 animate-slide-up">
               <CheckCircle2 size={48} className="text-green-600 dark:text-green-400" />
             </div>
             <h2 className="text-3xl font-display font-bold text-calm-800 dark:text-white mb-2">{t('successTitle')}</h2>
             <p className="text-calm-600 dark:text-calm-300 mb-8 max-w-xs mx-auto">
               {t('successDesc')}
             </p>
             <button 
                onClick={() => setCurrentView(ViewState.HOME)}
                className="w-full bg-calm-800 hover:bg-calm-900 dark:bg-safe-600 dark:hover:bg-safe-700 text-white py-4 rounded-2xl font-semibold shadow-lg transition-colors"
             >
               {t('btnHome')}
             </button>
           </div>
        );
      default:
        return <Home setView={setCurrentView} />;
    }
  };

  return (
    <div className="bg-white dark:bg-calm-900 min-h-screen relative transition-colors duration-300">
      {renderView()}
      
      {/* Global Panic Button - available on screens except Success and Auth */}
      {currentView !== ViewState.SUCCESS && currentView !== ViewState.AUTH && <PanicButton />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}

export default App;
