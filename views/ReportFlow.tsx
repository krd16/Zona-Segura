import React, { useState } from 'react';
import { ArrowLeft, User, Eye, Users, MessageSquare, ShieldCheck, Check, AlertCircle } from 'lucide-react';
import { ViewState, UserRole, ReportType } from '../types';
import { useUI } from '../contexts/UIContext';
import { useAuth } from '../contexts/AuthContext';
import { SchoolSelector } from '../components/SchoolSelector';

interface ReportFlowProps {
  setView: (view: ViewState) => void;
}

export const ReportFlow: React.FC<ReportFlowProps> = ({ setView }) => {
  const { t } = useUI();
  const { user, addReport } = useAuth();
  
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<UserRole>(UserRole.NONE);
  const [type, setType] = useState<ReportType | null>(null);
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [description, setDescription] = useState('');
  const [school, setSchool] = useState(user?.school || '');
  
  // Non-anonymous data
  const [name, setName] = useState(user?.username || '');
  const [contact, setContact] = useState('');
  
  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => Math.max(1, s - 1));

  const validateAndSubmit = () => {
    if (!isAnonymous && (!name.trim() || !contact.trim())) {
        return;
    }
    
    // Save to History via AuthContext
    const newReport = {
        id: Date.now().toString(),
        role,
        type,
        description,
        isAnonymous,
        school,
        contactInfo: isAnonymous ? undefined : { name, emailOrPhone: contact },
        timestamp: Date.now()
    };
    
    addReport(newReport);
    setView(ViewState.SUCCESS);
  };

  const renderProgressBar = () => (
    <div className="w-full bg-calm-200 dark:bg-calm-700 h-1.5 rounded-full mb-8 overflow-hidden">
      <div 
        className="bg-safe-500 h-full rounded-full transition-all duration-500 ease-out"
        style={{ width: `${(step / 4) * 100}%` }}
      />
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-white dark:bg-calm-900 shadow-xl min-h-full">
      <div className="px-6 pt-8 pb-4 bg-white dark:bg-calm-900 sticky top-0 z-10 transition-colors">
        <div className="flex items-center justify-between mb-4">
          <button 
            onClick={step === 1 ? () => setView(ViewState.HOME) : prevStep}
            className="p-2 -ml-2 text-calm-600 dark:text-calm-300 hover:bg-calm-50 dark:hover:bg-calm-800 rounded-full transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <span className="text-xs font-bold text-calm-400 dark:text-calm-500 tracking-wider uppercase">Paso {step} de 4</span>
          <div className="w-8" />
        </div>
        {renderProgressBar()}
      </div>

      <div className="flex-1 px-6 pb-24 overflow-y-auto animate-fade-in text-calm-800 dark:text-calm-100">
        
        {/* STEP 1: ROLE & SCHOOL */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-3xl font-display font-bold text-calm-800 dark:text-white">
              {t('step1Title')} <br/>
              <span className="text-safe-500 text-2xl font-normal">{t('step1Subtitle')}</span>
            </h2>

            <div className="mb-6">
                 <SchoolSelector onSelect={setSchool} selectedSchool={school} />
            </div>

            <p className="text-calm-600 dark:text-calm-300 leading-relaxed">{t('step1Desc')}</p>

            <div className="space-y-3 mt-4">
              <RoleOption icon={<User />} title={t('roleVictim')} subtitle="" selected={role === UserRole.VICTIM} onClick={() => setRole(UserRole.VICTIM)} />
              <RoleOption icon={<Eye />} title={t('roleWitness')} subtitle="" selected={role === UserRole.WITNESS} onClick={() => setRole(UserRole.WITNESS)} />
              <RoleOption icon={<Users />} title={t('roleFamily')} subtitle="" selected={role === UserRole.FAMILY} onClick={() => setRole(UserRole.FAMILY)} />
            </div>
          </div>
        )}

        {/* STEP 2: TYPE */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-display font-bold text-calm-800 dark:text-white">{t('step2Title')}</h2>
            <div className="grid grid-cols-1 gap-3 mt-4">
               {[
                 { label: t('typePhysical'), val: ReportType.PHYSICAL },
                 { label: t('typeCyber'), val: ReportType.CYBER },
                 { label: t('typeVerbal'), val: ReportType.VERBAL },
                 { label: t('typeExclusion'), val: ReportType.EXCLUSION },
               ].map((opt) => (
                 <button
                    key={opt.val}
                    onClick={() => setType(opt.val)}
                    className={`p-4 rounded-xl text-left border-2 transition-all ${
                      type === opt.val 
                        ? 'border-safe-500 bg-safe-50 dark:bg-safe-900/20 shadow-sm' 
                        : 'border-calm-100 dark:border-calm-700 bg-white dark:bg-calm-800 hover:border-safe-200 dark:hover:border-safe-800'
                    }`}
                 >
                   <div className="font-semibold text-calm-800 dark:text-calm-100">{opt.label}</div>
                 </button>
               ))}
            </div>
          </div>
        )}

        {/* STEP 3: DETAILS */}
        {step === 3 && (
          <div className="space-y-6">
             <h2 className="text-2xl font-display font-bold text-calm-800 dark:text-white">{t('step3Title')}</h2>
             <div className="bg-safe-50 dark:bg-safe-900/20 p-4 rounded-xl flex gap-3 items-start">
               <ShieldCheck className="text-safe-600 dark:text-safe-400 shrink-0 mt-1" size={20} />
               <p className="text-sm text-safe-800 dark:text-safe-200">{t('step3Note')}</p>
             </div>
             <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-4 rounded-xl border border-calm-200 dark:border-calm-600 bg-calm-50 dark:bg-calm-800 focus:ring-2 focus:ring-safe-400 focus:outline-none min-h-[120px] resize-none text-calm-800 dark:text-white placeholder:text-calm-400"
                placeholder={t('placeholderDesc')}
             ></textarea>
             <div className="flex items-center gap-3 p-4 border border-calm-200 dark:border-calm-700 rounded-xl bg-white dark:bg-calm-800/50">
               <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center cursor-pointer transition-colors ${isAnonymous ? 'bg-safe-500 border-safe-500' : 'border-calm-300 dark:border-calm-500'}`} onClick={() => setIsAnonymous(!isAnonymous)}>
                  {isAnonymous && <Check size={14} className="text-white" />}
               </div>
               <div className="flex-1 cursor-pointer" onClick={() => setIsAnonymous(!isAnonymous)}>
                 <div className="font-semibold text-calm-800 dark:text-white">{t('anonymousLabel')}</div>
                 <div className="text-xs text-calm-500 dark:text-calm-400">{t('anonymousHint')}</div>
               </div>
            </div>
            <div className={`space-y-4 overflow-hidden transition-all duration-300 ease-in-out ${!isAnonymous ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="p-4 bg-calm-50 dark:bg-calm-800 rounded-xl space-y-4 border border-calm-200 dark:border-calm-700">
                    <h3 className="text-sm font-bold text-calm-800 dark:text-calm-200 uppercase tracking-wide">{t('contactInfoTitle')}</h3>
                    <input type="text" placeholder={t('labelName')} value={name} onChange={(e) => setName(e.target.value)} className="w-full p-3 rounded-lg border border-calm-200 dark:border-calm-600 bg-white dark:bg-calm-900 focus:outline-none focus:ring-2 focus:ring-safe-400" />
                    <input type="text" placeholder={t('labelContact')} value={contact} onChange={(e) => setContact(e.target.value)} className="w-full p-3 rounded-lg border border-calm-200 dark:border-calm-600 bg-white dark:bg-calm-900 focus:outline-none focus:ring-2 focus:ring-safe-400" />
                </div>
            </div>
          </div>
        )}

        {/* STEP 4: REVIEW */}
        {step === 4 && (
          <div className="space-y-8 text-center pt-8">
            <div className="mx-auto w-24 h-24 bg-safe-100 dark:bg-safe-900/30 rounded-full flex items-center justify-center text-safe-600 dark:text-safe-400 mb-6">
              <MessageSquare size={40} className="fill-current" />
            </div>
            <h2 className="text-2xl font-display font-bold text-calm-800 dark:text-white">{t('step4Title')}</h2>
            <div className="bg-white dark:bg-calm-800 border border-calm-200 dark:border-calm-700 rounded-2xl p-6 text-left shadow-sm space-y-3">
              <div className="flex justify-between border-b border-calm-100 dark:border-calm-700 pb-2">
                <span className="text-calm-500 dark:text-calm-400 text-sm">Escuela</span>
                <span className="font-medium text-calm-800 dark:text-calm-100">{school || 'No especificada'}</span>
              </div>
              <div className="flex justify-between border-b border-calm-100 dark:border-calm-700 pb-2">
                <span className="text-calm-500 dark:text-calm-400 text-sm">Rol</span>
                <span className="font-medium text-calm-800 dark:text-calm-100 capitalize">{role.toLowerCase()}</span>
              </div>
              <div className="flex justify-between border-b border-calm-100 dark:border-calm-700 pb-2">
                <span className="text-calm-500 dark:text-calm-400 text-sm">Tipo</span>
                <span className="font-medium text-calm-800 dark:text-calm-100 capitalize">{type?.toLowerCase()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-calm-500 dark:text-calm-400 text-sm">{t('privacyLabel')}</span>
                <span className="font-medium text-calm-800 dark:text-calm-100">{isAnonymous ? 'Anónimo' : name}</span>
              </div>
            </div>
            {!isAnonymous && (!name || !contact) && (
                 <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-300 p-4 rounded-xl flex items-center gap-2 text-sm text-left animate-slide-up">
                    <AlertCircle size={20} className="shrink-0" />
                    <p>{t('errorMissingData')}</p>
                 </div>
            )}
            {(!school) && (
                 <div className="bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-300 p-4 rounded-xl flex items-center gap-2 text-sm text-left animate-slide-up">
                    <AlertCircle size={20} className="shrink-0" />
                    <p>Por favor selecciona el centro escolar (Paso 1)</p>
                 </div>
            )}
          </div>
        )}
      </div>

      <div className="fixed bottom-0 w-full max-w-md bg-white dark:bg-calm-900 border-t border-calm-100 dark:border-calm-800 p-6 flex gap-4 z-20 transition-colors">
        {step < 4 ? (
          <button 
            onClick={nextStep}
            disabled={step === 1 && role === UserRole.NONE}
            className="w-full bg-safe-600 hover:bg-safe-700 disabled:bg-calm-300 dark:disabled:bg-calm-700 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-2xl shadow-lg transition-all active:scale-[0.98] flex justify-center items-center gap-2"
          >
            {t('continue')}
          </button>
        ) : (
          <button 
             onClick={validateAndSubmit}
             disabled={(!isAnonymous && (!name || !contact)) || !school}
             className="w-full bg-calm-800 hover:bg-black dark:bg-safe-600 dark:hover:bg-safe-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-2xl shadow-lg transition-all active:scale-[0.98]"
          >
            {t('btnSubmit')}
          </button>
        )}
      </div>
    </div>
  );
};

const RoleOption = ({ icon, title, subtitle, selected, onClick }: { icon: React.ReactNode, title: string, subtitle: string, selected: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center p-5 rounded-2xl border-2 transition-all duration-200 group ${
      selected ? 'border-safe-500 bg-safe-50 dark:bg-safe-900/30 shadow-md' : 'border-transparent bg-calm-50 dark:bg-calm-800 hover:bg-calm-100 dark:hover:bg-calm-700'
    }`}
  >
    <div className={`p-3 rounded-full mr-4 transition-colors ${selected ? 'bg-safe-500 text-white' : 'bg-calm-200 dark:bg-calm-700 text-calm-600 dark:text-calm-300'}`}>
      {icon}
    </div>
    <div className="text-left flex-1">
      <h3 className={`font-bold text-lg ${selected ? 'text-safe-900 dark:text-safe-200' : 'text-calm-800 dark:text-white'}`}>{title}</h3>
    </div>
    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selected ? 'border-safe-500 bg-safe-500' : 'border-calm-300 dark:border-calm-600'}`}>
      {selected && <Check size={14} className="text-white" />}
    </div>
  </button>
);
