import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Plus, Image as ImageIcon, Lock, X, HelpCircle, Send, Trash2, Maximize2 } from 'lucide-react';
import { ViewState, EvidenceItem } from '../types';
import { useUI } from '../contexts/UIContext';
import { useAuth } from '../contexts/AuthContext';

interface TimeCapsuleProps {
  setView: (view: ViewState) => void;
}

const EXAMPLE_ITEMS: EvidenceItem[] = [
  { id: 'ex1', type: 'text', content: 'Hoy en el recreo se burlaron de mi ropa. Me sentí muy mal.', dateAdded: Date.now() - 10000000 },
  { id: 'ex2', type: 'image', content: 'https://images.unsplash.com/photo-1609133464522-8d76d859d040?q=80&w=600&auto=format&fit=crop', dateAdded: Date.now() - 500000 },
];

export const TimeCapsule: React.FC<TimeCapsuleProps> = ({ setView }) => {
  const { t } = useUI();
  const { user, userData, addTimeCapsuleItem } = useAuth();
  
  // Local state for items to show immediately, synced with userData
  const [items, setItems] = useState<EvidenceItem[]>([]);
  const [showExample, setShowExample] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [newText, setNewText] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync with Auth Context Data
  useEffect(() => {
    if (user && userData.timeCapsule) {
        setItems(userData.timeCapsule);
    }
  }, [user, userData]);

  const handleAddItem = () => {
    if (!newText.trim() && !selectedImage) return;

    if (!user) {
        alert("Por favor, crea una cuenta o inicia sesión para guardar en tu cápsula de forma permanente.");
    }

    const timestamp = Date.now();
    
    // Use separate IDs to ensure unique keys when adding both at once
    if (selectedImage) {
        const item: EvidenceItem = { id: timestamp + '-img', type: 'image', content: selectedImage, dateAdded: timestamp };
        if(user) addTimeCapsuleItem(item);
        else setItems(prev => [item, ...prev]);
    }

    if (newText.trim()) {
        // Add slight delay to ID or timestamp to ensure order if needed, but unique ID suffix handles key collision
        const item: EvidenceItem = { id: timestamp + '-txt', type: 'text', content: newText, dateAdded: timestamp };
        if(user) addTimeCapsuleItem(item);
        else setItems(prev => [item, ...prev]);
    }
    
    setNewText('');
    setSelectedImage(null);
    setIsAdding(false);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) {
          setSelectedImage(ev.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const renderTimelineItem = (item: EvidenceItem, isExample = false) => (
    <div key={item.id} className="flex gap-4 group is-active animate-slide-up relative z-0">
        {/* Timeline Marker Column - Fixed Width to align with parent line */}
        <div className="w-12 flex-none flex justify-center pt-2">
            <div className={`w-3 h-3 rounded-full ${isExample ? "bg-indigo-400 ring-4 ring-indigo-50" : "bg-calm-400 dark:bg-calm-500 ring-4 ring-calm-100 dark:ring-calm-800"} shadow-sm transition-colors`}></div>
        </div>
        
        {/* Card Content - Flex 1 to take remaining space */}
        <div className={`flex-1 ${isExample ? 'bg-white' : 'bg-white dark:bg-calm-800'} p-4 rounded-xl shadow-sm border ${isExample ? 'border-indigo-100' : 'border-calm-100 dark:border-calm-700'} transition-colors mb-6`}>
            <span className={`text-xs ${isExample ? 'text-indigo-300' : 'text-calm-400 dark:text-calm-500'} font-medium mb-2 block`}>
                {new Date(item.dateAdded).toLocaleDateString()}
            </span>
            
            {item.type === 'text' && (
                <p className={`${isExample ? 'text-indigo-900' : 'text-calm-700 dark:text-calm-200'} text-sm leading-relaxed`}>
                   {item.content}
                </p>
            )}
            
            {item.type === 'image' && (
                <div className="rounded-lg overflow-hidden mt-2 relative">
                    <img src={item.content} alt="Evidencia" className="w-full h-40 object-cover bg-calm-100" />
                    {/* Centered Icon Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                         <div className="bg-black/30 backdrop-blur-md p-3 rounded-full text-white shadow-lg border border-white/20">
                            <ImageIcon size={24} />
                         </div>
                    </div>
                </div>
            )}
        </div>
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen bg-calm-50 dark:bg-calm-900 max-w-md mx-auto min-h-full transition-colors relative">
      <div className="bg-white dark:bg-calm-900 px-6 pt-8 pb-4 sticky top-0 z-30 shadow-sm transition-colors flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button onClick={() => setView(ViewState.HOME)} className="p-2 -ml-2 text-calm-600 dark:text-calm-300 hover:bg-calm-100 dark:hover:bg-calm-800 rounded-full transition-colors">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-display font-bold text-calm-800 dark:text-white flex items-center gap-2">
             {t('capsuleTitle')} <Lock size={16} className="text-safe-500"/>
          </h1>
        </div>
        <button onClick={() => setShowExample(true)} className="text-calm-400 hover:text-safe-500 transition-colors">
          <HelpCircle size={24} />
        </button>
      </div>

      <div className="p-6 flex-1 pb-24 overflow-y-auto">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center opacity-60 animate-fade-in">
             <div className="w-20 h-20 bg-calm-100 dark:bg-calm-800 rounded-full flex items-center justify-center mb-4">
                <Lock size={32} className="text-calm-400" />
             </div>
             <h3 className="text-lg font-bold text-calm-700 dark:text-calm-300">{t('capsuleEmpty')}</h3>
             <p className="text-sm text-calm-500 dark:text-calm-400 max-w-xs">{t('capsuleEmptyDesc')}</p>
          </div>
        ) : (
          /* Timeline Container with vertical line */
          <div className="relative">
              {/* Vertical Line positioned at left-6 (1.5rem = 24px), matching the w-12 column center (24px) */}
              <div className="absolute top-0 bottom-0 left-6 w-0.5 bg-gradient-to-b from-calm-200 via-calm-200 to-transparent dark:from-calm-700 dark:via-calm-700 -translate-x-px"></div>
              
              <div className="relative">
                  {items.map((item) => renderTimelineItem(item))}
              </div>
          </div>
        )}
      </div>

      {!isAdding && (
        <div className="fixed bottom-6 left-6 z-40">
            <button 
              onClick={() => setIsAdding(true)}
              className="bg-calm-800 dark:bg-safe-600 text-white p-4 rounded-full shadow-lg hover:scale-105 transition-transform flex items-center gap-2 pr-6"
            >
                <Plus size={24} />
                <span className="font-bold">{t('btnAddNote')}</span>
            </button>
        </div>
      )}

      {isAdding && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center animate-fade-in backdrop-blur-sm">
          <div className="bg-white dark:bg-calm-900 w-full max-w-md rounded-t-3xl p-6 shadow-2xl animate-slide-up border-t border-calm-100 dark:border-calm-800">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg text-calm-800 dark:text-white">{t('btnAddNote')}</h3>
              <button onClick={() => setIsAdding(false)} className="text-calm-400 hover:text-calm-600">
                <X size={24} />
              </button>
            </div>
            <textarea
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              placeholder={t('inputPlaceholder')}
              className="w-full p-4 bg-calm-50 dark:bg-calm-800 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-safe-500 min-h-[100px] text-calm-800 dark:text-white resize-none"
              autoFocus
            />
            {selectedImage && (
              <div className="relative mb-4 rounded-xl overflow-hidden group">
                <img src={selectedImage} alt="Preview" className="w-full h-32 object-cover" />
                <button onClick={() => setSelectedImage(null)} className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full shadow-md hover:bg-red-600">
                  <Trash2 size={16} />
                </button>
              </div>
            )}
            <div className="flex justify-between items-center">
              <div className="flex gap-2">
                <button onClick={() => fileInputRef.current?.click()} className="p-3 bg-calm-100 dark:bg-calm-800 text-calm-600 dark:text-calm-300 rounded-full hover:bg-calm-200 dark:hover:bg-calm-700 transition-colors">
                  <ImageIcon size={20} />
                </button>
                <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileSelect} />
              </div>
              <button onClick={handleAddItem} disabled={!newText.trim() && !selectedImage} className="bg-safe-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-safe-700 disabled:opacity-50">
                <span>{t('save')}</span> <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {showExample && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl animate-slide-up relative">
            <div className="bg-indigo-600 p-6 text-white text-center relative">
               <div className="absolute top-0 right-0 p-4 opacity-10"><Lock size={80} /></div>
               <h2 className="text-xl font-display font-bold relative z-10">{t('capsuleExampleTitle')}</h2>
               <p className="text-indigo-100 text-sm mt-2 relative z-10 leading-relaxed">{t('capsuleExampleDesc')}</p>
            </div>
            <div className="p-6 bg-slate-50 max-h-[300px] overflow-y-auto no-scrollbar">
               <div className="relative">
                   <div className="absolute top-0 bottom-0 left-6 w-0.5 bg-indigo-100 -translate-x-px"></div>
                   <div className="relative">
                      {EXAMPLE_ITEMS.map(item => renderTimelineItem(item, true))}
                   </div>
               </div>
            </div>
            <div className="p-4 bg-white border-t border-slate-100">
              <button onClick={() => setShowExample(false)} className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">{t('btnUnderstand')}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
