import React, { useState } from 'react';
import { Search, School } from 'lucide-react';
import { SCHOOLS } from '../data/schools';
import { useUI } from '../contexts/UIContext';

interface SchoolSelectorProps {
  onSelect: (school: string) => void;
  selectedSchool?: string;
  className?: string;
}

export const SchoolSelector: React.FC<SchoolSelectorProps> = ({ onSelect, selectedSchool, className }) => {
  const { t } = useUI();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const filtered = SCHOOLS.filter(s => s.toLowerCase().includes(query.toLowerCase()));

  const handleSelect = (school: string) => {
    onSelect(school);
    setQuery(school); // Optional: keep selection in input
    setIsOpen(false);
  };

  return (
    <div className={`relative ${className}`}>
        <label className="block text-xs font-semibold text-calm-500 dark:text-calm-400 mb-1">{t('selectSchool')}</label>
        <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-calm-400" size={16} />
            <input 
                type="text"
                placeholder={selectedSchool || t('searchSchool')}
                value={query}
                onChange={(e) => {
                    setQuery(e.target.value);
                    setIsOpen(true);
                }}
                onFocus={() => setIsOpen(true)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-calm-200 dark:border-calm-600 bg-white dark:bg-calm-800 text-calm-800 dark:text-white focus:ring-2 focus:ring-safe-400 focus:outline-none"
            />
        </div>

        {isOpen && query.length > 0 && (
            <div className="absolute z-50 w-full mt-1 bg-white dark:bg-calm-800 rounded-xl shadow-xl border border-calm-100 dark:border-calm-700 max-h-48 overflow-y-auto">
                {filtered.length > 0 ? filtered.map((school, idx) => (
                    <button
                        key={idx}
                        onClick={() => handleSelect(school)}
                        className="w-full text-left px-4 py-3 hover:bg-safe-50 dark:hover:bg-calm-700 flex items-center gap-2 text-sm text-calm-700 dark:text-calm-200"
                    >
                        <School size={14} />
                        {school}
                    </button>
                )) : (
                    <div className="px-4 py-3 text-sm text-calm-500 italic">No encontrado. Usa "Otro"</div>
                )}
            </div>
        )}
        {selectedSchool && !isOpen && (
            <div className="mt-2 text-sm text-safe-600 dark:text-safe-400 font-medium flex items-center gap-1">
                <School size={14} /> {selectedSchool}
            </div>
        )}
    </div>
  );
};
