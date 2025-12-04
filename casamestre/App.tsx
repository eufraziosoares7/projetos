
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { AuthScreen } from './components/AuthScreen';
import { Dashboard } from './components/Dashboard';
import { Tasks } from './components/Tasks';
import { Shopping } from './components/Shopping';
import { Assistant } from './components/Assistant';
import { Premium } from './components/Premium';
import { Finance } from './components/Finance';
import { Settings } from './components/Settings';
import { AppView, Task, Transaction, ShoppingItem, UserProfile, Priority, TaskStatus, ReminderOption, UserMode, Notification } from './types';

// Mock Initial Data (Only used if localStorage is empty)
const INITIAL_TASKS: Task[] = [
  { id: '1', title: 'Limpar a geladeira', priority: Priority.MEDIUM, status: TaskStatus.TODO, assignee: 'Maria', dueDate: '2023-10-25', reminder: ReminderOption.ONE_HOUR_BEFORE },
  { id: '2', title: 'Pagar conta de luz', priority: Priority.HIGH, status: TaskStatus.TODO, assignee: 'João', dueDate: '2023-10-24', reminder: ReminderOption.ONE_DAY_BEFORE },
  { id: '3', title: 'Levar o cachorro passear', priority: Priority.LOW, status: TaskStatus.DONE, assignee: 'Eu', dueDate: '2023-10-24', reminder: ReminderOption.NONE },
];

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: '1', description: 'Supermercado Semanal', amount: 450.50, date: '2023-10-20', category: 'Alimentação', type: 'expense', paidBy: 'Eu' },
  { id: '2', description: 'Netflix', amount: 55.90, date: '2023-10-15', category: 'Lazer', type: 'expense', paidBy: 'Maria' },
  { id: '3', description: 'Manutenção Ar Condicionado', amount: 200.00, date: '2023-10-10', category: 'Moradia', type: 'expense', paidBy: 'Eu' },
  { id: '4', description: 'Salário', amount: 5000.00, date: '2023-10-05', category: 'Salário', type: 'income', paidBy: 'Eu' },
];

const INITIAL_SHOPPING: ShoppingItem[] = [
  { id: '1', name: 'Leite', quantity: '2L', completed: false, category: 'Laticínios' },
  { id: '2', name: 'Pão Integral', quantity: '1 pct', completed: true, category: 'Padaria' },
];

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  
  // -- Data Persistence --
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('casamestre_tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });
  
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('casamestre_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [shoppingItems, setShoppingItems] = useState<ShoppingItem[]>(() => {
    const saved = localStorage.getItem('casamestre_shopping');
    return saved ? JSON.parse(saved) : INITIAL_SHOPPING;
  });
  
  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('casamestre_user');
    return saved ? JSON.parse(saved) : { 
      name: '', 
      isPro: false, 
      theme: 'light',
      mode: UserMode.STANDARD 
    };
  });

  // Save to LocalStorage whenever data changes
  useEffect(() => { localStorage.setItem('casamestre_tasks', JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem('casamestre_transactions', JSON.stringify(transactions)); }, [transactions]);
  useEffect(() => { localStorage.setItem('casamestre_shopping', JSON.stringify(shoppingItems)); }, [shoppingItems]);
  useEffect(() => { localStorage.setItem('casamestre_user', JSON.stringify(user)); }, [user]);

  // -- Accessibility & Theme --
  useEffect(() => {
    // Handle Theme
    if (user.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Handle User Mode Classes
    if (user.mode === UserMode.ELDERLY) {
      document.body.classList.add('mode-elderly');
    } else {
      document.body.classList.remove('mode-elderly');
    }
  }, [user.theme, user.mode]);

  // -- Notifications --
  const addNotification = (type: 'success' | 'error' | 'info', message: string) => {
    const id = Date.now().toString();
    setNotifications(prev => [...prev, { id, type, message }]);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3000);
  };

  const handleLogin = (userName: string) => {
    setUser(prev => ({ ...prev, name: userName }));
    setIsAuthenticated(true);
    addNotification('success', `Bem-vindo, ${userName}!`);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView(AppView.DASHBOARD);
    addNotification('info', 'Você saiu da conta.');
  };

  const handleSubscription = (planName: string) => {
    setUser(prev => ({ ...prev, isPro: true }));
    addNotification('success', `Parabéns! Você agora é CasaMestre PRO (${planName}).`);
  };

  const renderContent = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard tasks={tasks} transactions={transactions} userName={user.name} userMode={user.mode || UserMode.STANDARD} />;
      case AppView.TASKS:
        return <Tasks tasks={tasks} setTasks={setTasks} addNotification={addNotification} />;
      case AppView.SHOPPING:
        return <Shopping items={shoppingItems} setItems={setShoppingItems} addNotification={addNotification} />;
      case AppView.ASSISTANT:
        return <Assistant />;
      case AppView.PREMIUM:
        return <Premium onSubscribe={handleSubscription} isPro={user.isPro} />;
      case AppView.FINANCE:
        return <Finance transactions={transactions} setTransactions={setTransactions} addNotification={addNotification} />;
      case AppView.SETTINGS:
         return <Settings user={user} setUser={setUser} onLogout={handleLogout} />;
      default:
        return <Dashboard tasks={tasks} transactions={transactions} userName={user.name} userMode={user.mode || UserMode.STANDARD} />;
    }
  };

  if (!isAuthenticated) {
    return <AuthScreen onLogin={handleLogin} />;
  }

  return (
    <Layout 
      currentView={currentView} 
      onChangeView={setCurrentView} 
      user={user} 
      onLogout={handleLogout}
      notifications={notifications}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
