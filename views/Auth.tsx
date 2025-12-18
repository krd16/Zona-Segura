import React, { useState } from 'react';
import { ViewState } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { useUI } from '../contexts/UIContext';
import { ArrowLeft, UserPlus, LogIn, School } from 'lucide-react';
import { SchoolSelector } from '../components/SchoolSelector';

export const Auth: React.FC<{ setView: (v: ViewState) => void }> = ({ setView }) => {
  const { t } = useUI();
  const { login, signup } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [pin, setPin] = useState('');
  const [school, setSchool] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!username || !pin) {
        setError(t('errorMissingData'));
        return;
    }

    if (isLogin) {
        const success = login(username, pin);
        if (success) setView(ViewState.HOME);
        else setError('Usuario o PIN incorrectos');
    } else {
        const success = signup(username, pin, school);
        if (success) setView(ViewState.HOME);
        else setError('El usuario ya existe');
    }
  };

  return (
    <div className="min-h-screen p-6 bg-white dark:bg-calm-900 flex flex-col justify-center max-w-md mx-auto animate-fade-in">
        <button onClick={() => setView(ViewState.HOME)} className="absolute top-6 left-6 text-calm-500">
            <ArrowLeft />
        </button>

        <h1 className="text-3xl font-display font-bold text-calm-800 dark:text-white mb-2">
            {isLogin ? t('loginTitle') : t('signupTitle')}
        </h1>
        <p className="text-calm-500 mb-8">{t('accountDesc')}</p>

        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-calm-600 dark:text-calm-300 mb-1">{t('username')}</label>
                <input 
                    type="text" 
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    className="w-full p-4 rounded-xl bg-calm-50 dark:bg-calm-800 border border-calm-200 dark:border-calm-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-safe-400"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-calm-600 dark:text-calm-300 mb-1">{t('pin')}</label>
                <input 
                    type="password" 
                    value={pin}
                    onChange={e => setPin(e.target.value)}
                    maxLength={4}
                    className="w-full p-4 rounded-xl bg-calm-50 dark:bg-calm-800 border border-calm-200 dark:border-calm-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-safe-400 tracking-widest text-center text-xl"
                />
            </div>

            {!isLogin && (
                <SchoolSelector onSelect={setSchool} selectedSchool={school} />
            )}

            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

            <button type="submit" className="w-full bg-calm-800 dark:bg-safe-600 text-white py-4 rounded-xl font-bold shadow-lg mt-4">
                {isLogin ? t('continue') : t('signupTitle')}
            </button>
        </form>

        <button 
            onClick={() => { setIsLogin(!isLogin); setError(''); }}
            className="mt-6 text-calm-500 text-sm hover:text-safe-600 transition-colors"
        >
            {isLogin ? "¿No tienes cuenta? Regístrate" : "¿Ya tienes cuenta? Inicia sesión"}
        </button>
    </div>
  );
};
