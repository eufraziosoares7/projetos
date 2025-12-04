
import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, Home, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';

interface AuthScreenProps {
  onLogin: (name: string) => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulação de validação de rede e processamento
    setTimeout(() => {
      // 1. Validação de Campos Vazios
      if (!email.trim() || !password.trim()) {
        setError('Preencha o e-mail e a senha para continuar.');
        setIsLoading(false);
        return;
      }

      // 2. Validação Rigorosa de E-mail
      if (!validateEmail(email)) {
        setError('Acesso negado: Formato de e-mail inválido.');
        setIsLoading(false);
        return;
      }

      // 3. Validação Rigorosa de Senha
      if (password.length < 6) {
        setError('Acesso negado: A senha deve ter no mínimo 6 caracteres.');
        setIsLoading(false);
        return;
      }

      // Se passou por todas as validações:
      // Gera um nome de exibição baseado no e-mail (já que removemos o campo nome)
      const derivedName = email.split('@')[0];
      const formattedName = derivedName.charAt(0).toUpperCase() + derivedName.slice(1);
      
      onLogin(formattedName);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4 animate-fade-in">
      <div className="max-w-4xl w-full bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Lado Esquerdo - Visual/Marketing */}
        <div className="md:w-1/2 bg-gradient-to-br from-primary-600 to-primary-800 p-12 text-white flex flex-col justify-between relative overflow-hidden">
          {/* Efeitos de fundo */}
          <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-8">
              <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                <Home className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight">CasaMestre</span>
            </div>
            
            <h1 className="text-4xl font-bold mb-4 leading-tight">
              Seja Bem-vindo
            </h1>
            <p className="text-primary-100 text-lg opacity-90">
              {isLogin 
                ? 'Sua casa organizada, suas finanças em dia e sua rotina simplificada.' 
                : 'Junte-se a milhares de famílias que transformaram sua organização doméstica.'}
            </p>
          </div>

          <div className="relative z-10 space-y-4 mt-8">
             <div className="flex items-center gap-3 text-sm font-medium bg-white/10 p-3 rounded-xl backdrop-blur-sm">
                <CheckCircle2 className="w-5 h-5 text-green-300" />
                <span>Organização inteligente com IA</span>
             </div>
             <div className="flex items-center gap-3 text-sm font-medium bg-white/10 p-3 rounded-xl backdrop-blur-sm">
                <CheckCircle2 className="w-5 h-5 text-green-300" />
                <span>Gestão financeira completa</span>
             </div>
          </div>
        </div>

        {/* Lado Direito - Formulário */}
        <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <div className="max-w-sm mx-auto w-full">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {isLogin ? 'Login' : 'Criar Conta'}
            </h2>
            <p className="text-gray-500 mb-8">
              {isLogin ? 'Insira seu e-mail e senha para entrar.' : 'Cadastre-se usando seu e-mail e senha.'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">E-mail</label>
                <div className="relative group">
                  <Mail className="absolute left-3 top-3.5 text-gray-400 w-5 h-5 group-focus-within:text-primary-500 transition-colors" />
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if(error) setError('');
                    }}
                    className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                    placeholder="exemplo@email.com"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex justify-between">
                  Senha
                </label>
                <div className="relative group">
                  <Lock className="absolute left-3 top-3.5 text-gray-400 w-5 h-5 group-focus-within:text-primary-500 transition-colors" />
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if(error) setError('');
                    }}
                    className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                    placeholder="Mínimo 6 caracteres"
                  />
                </div>
              </div>

              {error && (
                <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-300 text-sm flex items-start gap-2 animate-pulse">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-primary-600/30 flex items-center justify-center gap-2 mt-4 disabled:opacity-70 disabled:cursor-not-allowed transform active:scale-[0.98]"
              >
                {isLoading ? (
                  <Loader2 className="animate-spin w-5 h-5" />
                ) : (
                  <>
                    {isLogin ? 'Entrar' : 'Cadastrar'} <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-gray-500 dark:text-gray-400">
                {isLogin ? 'Não possui cadastro?' : 'Já possui conta?'}
                <button 
                  onClick={() => { 
                    setIsLogin(!isLogin); 
                    setError(''); 
                    setEmail(''); 
                    setPassword(''); 
                  }}
                  className="ml-2 text-primary-600 font-semibold hover:underline"
                >
                  {isLogin ? 'Cadastrar' : 'Entrar'}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
