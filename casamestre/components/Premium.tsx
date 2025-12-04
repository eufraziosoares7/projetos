
import React from 'react';
import { Check, Crown, Star, Zap, Shield, Users, BarChart3, Sparkles, Home, CheckCircle2 } from 'lucide-react';

interface PremiumProps {
  onSubscribe: (planName: string) => void;
  isPro: boolean;
}

export const Premium: React.FC<PremiumProps> = ({ onSubscribe, isPro }) => {

  const benefits = [
    { icon: Sparkles, text: "IA avançada completa" },
    { icon: Home, text: "Casas ilimitadas" },
    { icon: Users, text: "Membros ilimitados" },
    { icon: BarChart3, text: "Relatórios financeiros avançados" },
    { icon: Zap, text: "Estatísticas de tarefas" },
    { icon: Star, text: "Temas exclusivos" },
    { icon: Crown, text: "Widgets Premium" },
    { icon: Shield, text: "Backup ilimitado" },
    { icon: Star, text: "Suporte prioritário" },
  ];

  const plans = [
    {
      id: 'weekly',
      name: 'Semanal',
      price: 'R$ 9,90',
      period: '/semana',
      featured: false,
      description: 'Para testar o poder total.',
      features: [
        'Acesso total à IA por 7 dias',
        'Criação ilimitada de tarefas',
        'Teste os widgets premium',
        'Cancele quando quiser'
      ]
    },
    {
      id: 'monthly',
      name: 'Mensal',
      price: 'R$ 27,90',
      period: '/mês',
      featured: false,
      description: 'Flexibilidade para sua rotina.',
      features: [
        'Todas as funções de IA liberadas',
        'Casas e Membros ilimitados',
        'Gestão financeira completa',
        'Backup automático diário'
      ]
    },
    {
      id: 'annual',
      name: 'Anual',
      price: 'R$ 127,90',
      period: '/ano',
      featured: true,
      tag: 'MAIS POPULAR',
      description: 'Economize mais de 50% na assinatura.',
      features: [
        'Tudo do plano Mensal',
        'Meses grátis (economia)',
        'Relatórios anuais detalhados',
        'Suporte prioritário 24h',
        'Acesso antecipado a novidades'
      ]
    },
    {
      id: 'lifetime',
      name: 'Vitalício',
      price: 'R$ 219,90',
      period: 'pagamento único',
      featured: false,
      description: 'Acesso eterno. Pague uma vez só.',
      features: [
        'Pagamento único, sem mensalidade',
        'Acesso Vitalício a tudo',
        'Badge exclusivo de "Fundador"',
        'Temas exclusivos Gold',
        'Consultoria inicial de setup'
      ]
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      {/* Header Section */}
      <div className="text-center space-y-4 py-8">
        <div className="inline-flex items-center justify-center p-3 bg-gradient-to-tr from-yellow-400 to-orange-500 rounded-full shadow-lg shadow-orange-500/30 mb-4">
          <Crown size={40} className="text-white" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
          Seja CasaMestre <span className="text-primary-600 dark:text-primary-400">PRO</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Desbloqueie todo o potencial da sua casa com inteligência artificial, 
          recursos ilimitados e ferramentas exclusivas de gestão.
        </p>
        
        {isPro && (
          <div className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium">
            <CheckCircle2 size={18} />
            Sua assinatura PRO está ativa!
          </div>
        )}
      </div>

      {/* Benefits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
        {benefits.map((benefit, index) => (
          <div key={index} className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm transition-transform hover:scale-[1.02]">
            <div className="p-2 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-lg">
              <benefit.icon size={20} />
            </div>
            <span className="font-medium text-gray-700 dark:text-gray-200">{benefit.text}</span>
          </div>
        ))}
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
        {plans.map((plan) => (
          <div 
            key={plan.id}
            className={`
              relative flex flex-col p-6 rounded-2xl transition-all duration-300
              ${plan.featured 
                ? 'bg-gradient-to-b from-primary-600 to-primary-800 text-white shadow-xl shadow-primary-600/30 border-0 scale-105 z-10' 
                : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-lg hover:-translate-y-2'}
              ${isPro ? 'opacity-70 grayscale' : ''}
            `}
          >
            {plan.featured && !isPro && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full shadow-md whitespace-nowrap">
                {plan.tag}
              </div>
            )}
            
            <div className="mb-4">
              <h3 className={`font-bold text-lg ${plan.featured ? 'text-primary-100' : 'text-gray-900 dark:text-white'}`}>
                {plan.name}
              </h3>
              <p className={`text-sm mt-1 ${plan.featured ? 'text-primary-200' : 'text-gray-500 dark:text-gray-400'}`}>
                {plan.description}
              </p>
            </div>

            <div className="mb-6">
              <span className="text-3xl font-bold">{plan.price}</span>
              <span className={`text-sm ${plan.featured ? 'text-primary-200' : 'text-gray-500'}`}>
                {plan.period}
              </span>
            </div>

            <ul className="space-y-3 mb-8 flex-1">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <Check size={16} className={plan.featured ? 'text-yellow-400' : 'text-primary-600'} />
                  <span className={plan.featured ? 'text-primary-50' : 'text-gray-600 dark:text-gray-300'}>
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <button 
              disabled={isPro}
              onClick={() => onSubscribe(plan.name)}
              className={`
                w-full py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2
                ${plan.featured
                  ? 'bg-white text-primary-700 hover:bg-gray-100 disabled:bg-gray-200 disabled:text-gray-500'
                  : 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 disabled:bg-gray-200 dark:disabled:bg-gray-700 disabled:text-gray-500'}
              `}
            >
              {isPro ? 'Plano Atual' : 'Assinar Agora'}
            </button>
          </div>
        ))}
      </div>

      <p className="text-center text-xs text-gray-500 mt-8">
        Pagamento seguro processado via Apple App Store ou Google Play Store. Cancelamento a qualquer momento.
      </p>
    </div>
  );
};
