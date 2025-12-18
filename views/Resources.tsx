import React, { useState } from 'react';
import { ArrowLeft, Sparkles, MessageCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { ViewState, ResourceItem } from '../types';
import { RESOURCES } from '../constants'; // Note: RESOURCES should be updated to handle languages ideally, or we map it here
import { getEmpatheticAdvice } from '../services/geminiService';
import { useUI } from '../contexts/UIContext';

interface ResourcesProps {
  setView: (view: ViewState) => void;
}

export const Resources: React.FC<ResourcesProps> = ({ setView }) => {
  const { t, language } = useUI();
  const [activeTab, setActiveTab] = useState<'all' | 'action' | 'legal' | 'emotional'>('all');
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Helper to translate static resources on the fly if constants are not dynamic
  // For a real app, constants.ts should probably export a function `getResources(lang)`
  // For this demo, we'll assume the user might want to edit constants.ts or we do a simple mapping here if the user didn't request changing constants.ts structure explicitly.
  // However, I will map the 'category' strings for the tabs.
  
  // NOTE: In a real implementation we would update constants.ts to be dictionary based.
  // For this scope, I will rely on the existing constant structure but focus on the UI translation parts.
  const filteredResources = activeTab === 'all' 
    ? RESOURCES 
    : RESOURCES.filter(r => r.category === activeTab);

  const handleAiAsk = async () => {
    if (!aiQuery.trim()) return;
    setIsLoading(true);
    setAiResponse('');
    const response = await getEmpatheticAdvice(aiQuery);
    setAiResponse(response);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-calm-50 dark:bg-calm-900 max-w-md mx-auto min-h-full transition-colors">
       <div className="bg-white dark:bg-calm-900 px-6 pt-8 pb-4 sticky top-0 z-10 shadow-sm transition-colors">
        <div className="flex items-center gap-4 mb-4">
          <button 
            onClick={() => setView(ViewState.HOME)}
            className="p-2 -ml-2 text-calm-600 dark:text-calm-300 hover:bg-calm-100 dark:hover:bg-calm-800 rounded-full transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-display font-bold text-calm-800 dark:text-white">{t('resourcesTitle')}</h1>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {['all', 'action', 'legal', 'emotional'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab 
                ? 'bg-safe-600 text-white' 
                : 'bg-calm-100 dark:bg-calm-800 text-calm-600 dark:text-calm-300 hover:bg-calm-200 dark:hover:bg-calm-700'
              }`}
            >
              {tab === 'all' ? t('tabAll') : tab === 'action' ? t('tabAction') : tab === 'legal' ? t('tabLegal') : t('tabEmotional')}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 space-y-8 animate-fade-in pb-24">
        
        {/* AI Assistant Section */}
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Sparkles size={100} />
          </div>
          <div className="relative z-10">
            <h2 className="text-lg font-bold mb-2 flex items-center gap-2">
              <Sparkles size={18} /> {t('aiTitle')}
            </h2>
            <p className="text-indigo-100 text-sm mb-4">
              {t('aiDesc')}
            </p>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-1 flex items-center border border-white/20 mb-4">
              <input 
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                placeholder={t('aiPlaceholder')}
                className="bg-transparent border-none text-white placeholder-indigo-200 text-sm w-full px-3 py-2 focus:outline-none"
              />
              <button 
                onClick={handleAiAsk}
                disabled={isLoading}
                className="bg-white text-indigo-600 p-2 rounded-lg font-bold hover:bg-indigo-50 transition-colors"
              >
                {isLoading ? <span className="animate-spin block">↻</span> : <ArrowLeft className="rotate-180" size={16} />}
              </button>
            </div>

            {aiResponse && (
              <div className="bg-white/90 text-calm-800 p-4 rounded-xl text-sm animate-slide-up shadow-md">
                 <p>{aiResponse}</p>
              </div>
            )}
          </div>
        </div>

        {/* Resources Grid */}
        <div className="space-y-4">
          {filteredResources.map((res) => (
            <div key={res.id} className="bg-white dark:bg-calm-800 rounded-2xl border border-calm-200 dark:border-calm-700 overflow-hidden shadow-sm transition-all hover:shadow-md">
              <button 
                onClick={() => setExpandedId(expandedId === res.id ? null : res.id)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <div className="flex items-center gap-4">
                   <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                     res.category === 'emotional' ? 'bg-rose-100 dark:bg-rose-900/30 text-rose-500' :
                     res.category === 'legal' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-500' : 'bg-safe-100 dark:bg-safe-900/30 text-safe-500'
                   }`}>
                     <MessageCircle size={20} />
                   </div>
                   <div>
                     <h4 className="font-bold text-calm-800 dark:text-white">{res.title}</h4>
                     <span className="text-xs uppercase tracking-wider font-semibold text-calm-400 dark:text-calm-500">{res.category}</span>
                   </div>
                </div>
                {expandedId === res.id ? <ChevronUp size={20} className="text-calm-400" /> : <ChevronDown size={20} className="text-calm-400" />}
              </button>
              
              {expandedId === res.id && (
                <div className="px-5 pb-5 text-calm-600 dark:text-calm-300 text-sm leading-relaxed border-t border-calm-100 dark:border-calm-700 pt-3 animate-fade-in">
                  {res.content}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
