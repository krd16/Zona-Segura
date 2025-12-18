import React from 'react';
import { ViewState } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { useUI } from '../contexts/UIContext';
import { ArrowLeft, Clock, FileText } from 'lucide-react';

export const History: React.FC<{ setView: (v: ViewState) => void }> = ({ setView }) => {
  const { userData } = useAuth();
  const { t } = useUI();

  return (
    <div className="min-h-screen p-6 bg-calm-50 dark:bg-calm-900 max-w-md mx-auto">
        <div className="flex items-center gap-4 mb-8">
            <button onClick={() => setView(ViewState.HOME)} className="p-2 -ml-2 rounded-full hover:bg-calm-200 dark:hover:bg-calm-800 text-calm-600 dark:text-white">
                <ArrowLeft />
            </button>
            <h1 className="text-2xl font-bold text-calm-800 dark:text-white">{t('viewHistory')}</h1>
        </div>

        <div className="space-y-4">
            {userData.reports.length === 0 ? (
                <div className="text-center text-calm-500 mt-12">
                    <p>No hay reportes guardados.</p>
                </div>
            ) : (
                userData.reports.map((report, idx) => (
                    <div key={idx} className="bg-white dark:bg-calm-800 p-4 rounded-xl shadow-sm border border-calm-100 dark:border-calm-700">
                        <div className="flex justify-between items-start mb-2">
                            <span className="bg-safe-100 dark:bg-safe-900/30 text-safe-700 dark:text-safe-300 text-xs px-2 py-1 rounded-md font-bold uppercase">
                                {report.type || 'Reporte'}
                            </span>
                            <span className="text-xs text-calm-400 flex items-center gap-1">
                                <Clock size={12} /> {new Date(report.timestamp).toLocaleDateString()}
                            </span>
                        </div>
                        <p className="text-sm text-calm-600 dark:text-calm-300 line-clamp-2 mb-2">
                            "{report.description}"
                        </p>
                        <div className="text-xs text-calm-400">
                           {report.school && <p className="mt-1">Centro: {report.school}</p>}
                           <p>Rol: {report.role}</p>
                        </div>
                    </div>
                ))
            )}
        </div>
    </div>
  );
};
