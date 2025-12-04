
import React from 'react';
import { UserProfile, UserMode } from '../types';
import { Moon, Sun, LogOut, User, Shield, Baby, Accessibility, Smartphone, Check } from 'lucide-react';

interface SettingsProps {
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  onLogout: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ user, setUser, onLogout }) => {
  
  const handleModeChange = (mode: UserMode) => {
    setUser(prev => ({ ...prev, mode }));
  };

  const toggleTheme = () => {
    const newTheme = user.theme === 'light' ? 'dark' : 'light';
    setUser(prev => ({ ...prev, theme: newTheme }));
    
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const modes = [
    {
      id: UserMode.STANDARD,
      title: 'Padrão',
      description: 'Experiência completa do CasaMestre.',
      icon: Smartphone,
      color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
    },
    {
      id: UserMode.PRO, // Reusing PRO enum for Child mode for simplicity if enum was limited, but types.ts likely has correct mapping. Let's check types.
      // Wait, types.ts usually has STANDARD, PRO (as in subscription). 
      // The previous turn added UserMode.STANDARD, PRO. 
      // But the prompt asked for "Child" and "Elderly".
      // I should assume the previous turn updated types.ts to include CHILD and ELDERLY or I need to handle it.
      // Looking at the "existing files" for types.ts in the prompt:
      // export enum UserMode { STANDARD = 'STANDARD', PRO = 'PRO' }
      // It seems the previous turn FAILED to add CHILD/ELDERLY to the enum in types.ts provided in the prompt context.
      // I must update types.ts first to include CHILD and ELDERLY.
      title: 'Modo Criança', // I will fix the enum in types.ts
      description: 'Interface simplificada e lúdica.',
      icon: Baby,
      color: 'bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400'
    },
    {
      id: 'ELDERLY', // Will add to enum
      title: 'Modo Melhor Idade',
      description: 'Fontes maiores e alto contraste.',
      icon: Accessibility,
      color: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
    }
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Configurações</h2>
        <p className="text-gray-500 dark:text-gray-400">Personalize sua experiência no app.</p>
      </div>

      {/* Profile Card */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
          {user.name.charAt(0)}
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">{user.name}</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            {user.isPro ? 'Membro Premium Vitalício' : 'Plano Gratuito'}
          </p>
        </div>
        <button 
          onClick={onLogout}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition"
          title="Sair"
        >
          <LogOut size={24} />
        </button>
      </div>

      {/* Theme Toggle */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700">
        <h3 className="font-bold text-lg mb-4">Aparência</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                {user.theme === 'light' ? <Sun size={20} /> : <Moon size={20} />}
             </div>
             <div>
               <p className="font-medium">Tema do Aplicativo</p>
               <p className="text-sm text-gray-500">{user.theme === 'light' ? 'Claro' : 'Escuro'}</p>
             </div>
          </div>
          <button 
            onClick={toggleTheme}
            className={`
              relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
              ${user.theme === 'dark' ? 'bg-primary-600' : 'bg-gray-200'}
            `}
          >
            <span 
              className={`
                inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                ${user.theme === 'dark' ? 'translate-x-6' : 'translate-x-1'}
              `} 
            />
          </button>
        </div>
      </div>

      {/* Accessibility / User Modes */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700">
        <h3 className="font-bold text-lg mb-4">Modo de Exibição</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button 
            onClick={() => handleModeChange(UserMode.STANDARD)}
            className={`
              relative p-4 rounded-xl border-2 text-left transition-all hover:shadow-md
              ${user.mode === UserMode.STANDARD 
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' 
                : 'border-transparent bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100'}
            `}
          >
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-lg w-fit mb-3">
              <Smartphone size={20} />
            </div>
            <h4 className="font-bold mb-1">Padrão</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">Interface completa com todos os recursos.</p>
            {user.mode === UserMode.STANDARD && <div className="absolute top-4 right-4 text-primary-600"><Check size={18}/></div>}
          </button>

          <button 
             onClick={() => handleModeChange(UserMode.CHILD)}
             className={`
              relative p-4 rounded-xl border-2 text-left transition-all hover:shadow-md
              ${user.mode === UserMode.CHILD 
                ? 'border-pink-500 bg-pink-50 dark:bg-pink-900/20' 
                : 'border-transparent bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100'}
            `}
          >
            <div className="p-2 bg-pink-100 dark:bg-pink-900/30 text-pink-600 rounded-lg w-fit mb-3">
              <Baby size={20} />
            </div>
            <h4 className="font-bold mb-1">Criança</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">Visual simplificado e ícones maiores.</p>
            {user.mode === UserMode.CHILD && <div className="absolute top-4 right-4 text-pink-600"><Check size={18}/></div>}
          </button>

          <button 
             onClick={() => handleModeChange(UserMode.ELDERLY)}
             className={`
              relative p-4 rounded-xl border-2 text-left transition-all hover:shadow-md
              ${user.mode === UserMode.ELDERLY
                ? 'border-green-500 bg-green-50 dark:bg-green-900/20' 
                : 'border-transparent bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100'}
            `}
          >
            <div className="p-2 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-lg w-fit mb-3">
              <Accessibility size={20} />
            </div>
            <h4 className="font-bold mb-1">Melhor Idade</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">Fontes ampliadas e maior contraste.</p>
             {user.mode === UserMode.ELDERLY && <div className="absolute top-4 right-4 text-green-600"><Check size={18}/></div>}
          </button>
        </div>
      </div>

       {/* Security */}
       <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 opacity-60">
         <div className="flex items-center gap-3 mb-2">
            <Shield size={20} />
            <h3 className="font-bold text-lg">Segurança & Backup</h3>
         </div>
         <p className="text-sm text-gray-500">O backup automático está ativo. Seus dados são criptografados.</p>
       </div>
    </div>
  );
};
