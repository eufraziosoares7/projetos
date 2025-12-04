
import React from 'react';
import { Task, Transaction, Priority, UserMode } from '../types';
import { CheckCircle2, TrendingUp, AlertCircle, Calendar, Sparkles, Trophy, Star, Target } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DashboardProps {
  tasks: Task[];
  transactions: Transaction[];
  userName: string;
  userMode: UserMode;
}

export const Dashboard: React.FC<DashboardProps> = ({ tasks, transactions, userName, userMode }) => {
  const pendingTasks = tasks.filter(t => t.status !== 'Concluído').length;
  const completedTasksCount = tasks.filter(t => t.status === 'Concluído').length;
  
  // -- GAMIFIED CHILD DASHBOARD --
  if (userMode === UserMode.CHILD) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 rounded-3xl text-white shadow-xl relative overflow-hidden">
           <div className="absolute top-0 right-0 p-4 opacity-20">
             <Trophy size={150} />
           </div>
           <h2 className="text-3xl font-extrabold mb-2 relative z-10">Oi, {userName}! 🚀</h2>
           <p className="text-purple-100 text-lg relative z-10">Você já completou {completedTasksCount} missões!</p>
           
           <div className="mt-6 flex items-center gap-2 relative z-10">
              <div className="flex gap-1">
                 {[...Array(5)].map((_, i) => (
                    <Star key={i} size={24} className={i < (completedTasksCount % 5) ? "fill-yellow-300 text-yellow-300" : "text-purple-300"} />
                 ))}
              </div>
              <span className="font-bold ml-2">Nível {Math.floor(completedTasksCount / 5) + 1}</span>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl border-4 border-yellow-200 shadow-sm flex flex-col items-center text-center">
              <div className="bg-yellow-100 p-4 rounded-full text-yellow-500 mb-3">
                <Target size={40} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white">Missões de Hoje</h3>
              <p className="text-4xl font-black text-primary-600 mt-2">{pendingTasks}</p>
              <p className="text-gray-500">Tarefas para fazer</p>
           </div>
           
           <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl border-4 border-green-200 shadow-sm flex flex-col items-center text-center">
              <div className="bg-green-100 p-4 rounded-full text-green-500 mb-3">
                <Trophy size={40} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white">Conquistas</h3>
              <p className="text-4xl font-black text-green-500 mt-2">{completedTasksCount * 10}</p>
              <p className="text-gray-500">Pontos Ganhos</p>
           </div>
        </div>
      </div>
    );
  }

  // -- STANDARD DASHBOARD --
  const highPriorityTasks = tasks.filter(t => t.priority === Priority.HIGH && t.status !== 'Concluído').length;
  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => acc + curr.amount, 0);

  // Prepare Chart Data (Expenses by Category)
  const expensesByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {} as Record<string, number>);

  const chartData = Object.entries(expensesByCategory).map(([name, value]) => ({ name, value }));
  const COLORS = ['#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6'];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Olá, {userName} 👋</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Aqui está o resumo da sua casa hoje.</p>
        </div>
        <div className="text-right hidden md:block">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{new Date().toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4">
          <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-xl text-blue-600 dark:text-blue-400">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Tarefas Pendentes</p>
            <p className="text-2xl font-bold">{pendingTasks}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4">
          <div className="bg-red-100 dark:bg-red-900/30 p-3 rounded-xl text-red-600 dark:text-red-400">
            <AlertCircle size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Prioridade Alta</p>
            <p className="text-2xl font-bold">{highPriorityTasks}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4">
          <div className="bg-purple-100 dark:bg-purple-900/30 p-3 rounded-xl text-purple-600 dark:text-purple-400">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Gastos do Mês</p>
            <p className="text-2xl font-bold">R$ {totalExpenses.toFixed(2)}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4">
           <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-xl text-green-600 dark:text-green-400">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Próx. Evento</p>
            <p className="text-lg font-bold truncate">Reunião de Cond.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="font-semibold text-lg mb-4">Análise Financeira</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `R$${value}`} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Actions / Recommendations */}
        <div className="bg-gradient-to-b from-primary-600 to-primary-800 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Sparkles size={120} />
          </div>
          <h3 className="font-bold text-xl mb-2 relative z-10">Sugestão da IA</h3>
          <p className="text-primary-100 mb-6 relative z-10 text-sm leading-relaxed">
            Notei que você tem 3 contas para vencer esta semana. Quer que eu agende lembretes e verifique o saldo?
          </p>
          <button className="relative z-10 bg-white text-primary-700 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-gray-100 transition shadow-md w-full">
            Resolver Agora
          </button>
          
          <div className="mt-6 pt-6 border-t border-white/20 relative z-10">
             <div className="flex items-center justify-between text-sm">
                <span>Eficiência da Casa</span>
                <span className="font-bold">87%</span>
             </div>
             <div className="w-full bg-black/20 rounded-full h-2 mt-2">
                <div className="bg-green-400 h-2 rounded-full" style={{width: '87%'}}></div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};