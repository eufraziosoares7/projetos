
import React, { useState } from 'react';
import { Transaction } from '../types';
import { Plus, TrendingUp, TrendingDown, DollarSign, Wallet, Target, Sparkles, X, Filter } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { analyzeFinancials } from '../services/geminiService';

interface FinanceProps {
  transactions: Transaction[];
  setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>;
  addNotification: (type: 'success' | 'error' | 'info', message: string) => void;
}

export const Finance: React.FC<FinanceProps> = ({ transactions, setTransactions, addNotification }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Form State
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Alimentação');
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [paidBy, setPaidBy] = useState('Eu');

  // Calculations
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
  const balance = totalIncome - totalExpense;

  // Chart Data: Expenses by Category
  const expensesByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {} as Record<string, number>);

  const pieData = Object.entries(expensesByCategory).map(([name, value]) => ({ name, value }));
  const PIE_COLORS = ['#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#6366f1'];

  // Chart Data: Balance History (Simulated by simple aggregation for demo)
  const barData = [
    { name: 'Entradas', valor: totalIncome },
    { name: 'Saídas', valor: totalExpense },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc || !amount) return;

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      description: desc,
      amount: parseFloat(amount),
      category,
      type,
      date,
      paidBy
    };

    setTransactions(prev => [newTransaction, ...prev]);
    addNotification('success', 'Transação registrada com sucesso!');
    setIsAdding(false);
    resetForm();
  };

  const resetForm = () => {
    setDesc('');
    setAmount('');
    setCategory('Alimentação');
    setType('expense');
    setPaidBy('Eu');
  };

  const handleAiAnalysis = async () => {
    setIsAnalyzing(true);
    addNotification('info', 'Analisando finanças...');
    const analysis = await analyzeFinancials(transactions);
    setAiAnalysis(analysis);
    setIsAnalyzing(false);
    addNotification('success', 'Análise concluída!');
  };

  const handleDelete = (id: string) => {
      if(confirm("Excluir esta transação?")) {
          setTransactions(prev => prev.filter(t => t.id !== id));
          addNotification('info', 'Transação removida.');
      }
  }

  const categories = ['Alimentação', 'Moradia', 'Transporte', 'Lazer', 'Saúde', 'Educação', 'Salário', 'Investimentos', 'Outros'];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Finanças da Casa</h2>
           <p className="text-gray-500 dark:text-gray-400 text-sm">Controle de fluxo de caixa compartilhado</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
            <button 
                onClick={handleAiAnalysis}
                disabled={isAnalyzing}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition disabled:opacity-70"
            >
                <Sparkles size={18} />
                {isAnalyzing ? 'Analisando...' : 'IA Insights'}
            </button>
            <button 
                onClick={() => setIsAdding(!isAdding)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg hover:opacity-90 transition"
            >
                {isAdding ? <X size={18} /> : <Plus size={18} />}
                {isAdding ? 'Fechar' : 'Lançar'}
            </button>
        </div>
      </div>

      {aiAnalysis && (
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 p-6 rounded-2xl border border-indigo-100 dark:border-indigo-800 animate-slide-down relative">
              <button onClick={() => setAiAnalysis(null)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"><X size={18}/></button>
              <div className="flex items-start gap-3">
                  <div className="bg-indigo-100 dark:bg-indigo-900 p-2 rounded-lg text-indigo-600 dark:text-indigo-400 mt-1">
                      <Target size={24} />
                  </div>
                  <div className="prose dark:prose-invert text-sm max-w-none">
                      <h3 className="text-indigo-900 dark:text-indigo-300 font-bold m-0 mb-2">Análise Inteligente</h3>
                      <div className="whitespace-pre-line text-gray-700 dark:text-gray-300">
                        {aiAnalysis}
                      </div>
                  </div>
              </div>
          </div>
      )}

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
                <Wallet size={80} />
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Saldo Atual</p>
            <h3 className={`text-3xl font-bold mt-1 ${balance >= 0 ? 'text-gray-900 dark:text-white' : 'text-red-500'}`}>
                R$ {balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </h3>
            <div className="mt-4 flex items-center gap-1 text-xs text-gray-400">
                <span>Atualizado agora</span>
            </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg text-green-600">
                    <TrendingUp size={20} />
                </div>
                <span className="text-gray-500 dark:text-gray-400 font-medium">Receitas</span>
            </div>
            <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">
                R$ {totalIncome.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </h3>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg text-red-600">
                    <TrendingDown size={20} />
                </div>
                <span className="text-gray-500 dark:text-gray-400 font-medium">Despesas</span>
            </div>
            <h3 className="text-2xl font-bold text-red-500 dark:text-red-400">
                R$ {totalExpense.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </h3>
        </div>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 animate-slide-down">
            <h3 className="font-bold text-lg mb-4">Nova Transação</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Descrição</label>
                    <input 
                        type="text" 
                        required
                        value={desc}
                        onChange={e => setDesc(e.target.value)}
                        placeholder="Ex: Aluguel, Supermercado"
                        className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary-500"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Valor (R$)</label>
                    <input 
                        type="number" 
                        required
                        step="0.01"
                        value={amount}
                        onChange={e => setAmount(e.target.value)}
                        placeholder="0.00"
                        className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary-500"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Categoria</label>
                    <select 
                        value={category}
                        onChange={e => setCategory(e.target.value)}
                        className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary-500"
                    >
                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Tipo</label>
                    <div className="flex bg-gray-100 dark:bg-gray-900 rounded-lg p-1">
                        <button 
                            type="button"
                            onClick={() => setType('income')}
                            className={`flex-1 py-1.5 rounded-md text-sm font-medium transition-colors ${type === 'income' ? 'bg-green-500 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
                        >
                            Receita
                        </button>
                        <button 
                            type="button"
                            onClick={() => setType('expense')}
                            className={`flex-1 py-1.5 rounded-md text-sm font-medium transition-colors ${type === 'expense' ? 'bg-red-500 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
                        >
                            Despesa
                        </button>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Data</label>
                    <input 
                        type="date" 
                        value={date}
                        onChange={e => setDate(e.target.value)}
                        className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary-500"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Pago Por</label>
                    <select 
                        value={paidBy}
                        onChange={e => setPaidBy(e.target.value)}
                        className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary-500"
                    >
                        <option value="Eu">Eu</option>
                        <option value="Cônjuge">Cônjuge</option>
                        <option value="Casa">Conta Conjunta</option>
                    </select>
                </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
                <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">Cancelar</button>
                <button type="submit" className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 shadow-md">Salvar Lançamento</button>
            </div>
        </form>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Charts */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
              <h3 className="font-bold text-gray-900 dark:text-white mb-6">Despesas por Categoria</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {pieData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip formatter={(value: number) => `R$ ${value.toFixed(2)}`} />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
              </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
              <h3 className="font-bold text-gray-900 dark:text-white mb-6">Balanço</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barData}>
                        <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `R$${value/1000}k`} />
                        <Tooltip cursor={{fill: 'transparent'}} formatter={(value: number) => `R$ ${value.toFixed(2)}`} />
                        <Bar dataKey="valor" radius={[4, 4, 0, 0]}>
                            {barData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.name === 'Entradas' ? '#10b981' : '#ef4444'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
              </div>
          </div>
      </div>

      {/* Transaction List */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
            <h3 className="font-bold text-gray-900 dark:text-white">Últimos Lançamentos</h3>
            <button className="text-gray-400 hover:text-gray-600"><Filter size={18} /></button>
        </div>
        <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {transactions.length === 0 ? (
                <div className="p-8 text-center text-gray-400">Nenhuma transação registrada.</div>
            ) : (
                transactions.map((t) => (
                    <div key={t.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition flex items-center justify-between group">
                        <div className="flex items-center gap-4">
                            <div className={`p-3 rounded-full ${t.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                <DollarSign size={20} />
                            </div>
                            <div>
                                <p className="font-medium text-gray-900 dark:text-white">{t.description}</p>
                                <p className="text-xs text-gray-500">{t.category} • {new Date(t.date).toLocaleDateString('pt-BR')} • {t.paidBy}</p>
                            </div>
                        </div>
                        <div className="text-right flex items-center gap-4">
                            <p className={`font-bold ${t.type === 'income' ? 'text-green-600' : 'text-gray-900 dark:text-white'}`}>
                                {t.type === 'expense' ? '- ' : '+ '}
                                R$ {t.amount.toFixed(2)}
                            </p>
                            <button 
                                onClick={() => handleDelete(t.id)}
                                className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <X size={16} />
                            </button>
                        </div>
                    </div>
                ))
            )}
        </div>
      </div>
    </div>
  );
};