
import React from 'react';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Wallet, 
  ShoppingCart, 
  Sparkles, 
  Settings, 
  Menu,
  X,
  Home,
  LogOut,
  Crown,
  CheckCircle2,
  AlertCircle,
  Info
} from 'lucide-react';
import { AppView, UserProfile, Notification, UserMode } from '../types';

interface LayoutProps {
  currentView: AppView;
  onChangeView: (view: AppView) => void;
  user: UserProfile;
  children: React.ReactNode;
  onLogout: () => void;
  notifications: Notification[];
}

export const Layout: React.FC<LayoutProps> = ({ currentView, onChangeView, user, children, onLogout, notifications }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  // Filter Nav Items based on User Mode (Hide complex stuff for Kids)
  let navItems = [
    { id: AppView.DASHBOARD, label: 'Painel', icon: LayoutDashboard },
    { id: AppView.TASKS, label: 'Tarefas', icon: CheckSquare },
    { id: AppView.FINANCE, label: 'Finanças', icon: Wallet },
    { id: AppView.SHOPPING, label: 'Mercado', icon: ShoppingCart },
    { id: AppView.ASSISTANT, label: 'CasaMestre AI', icon: Sparkles },
    { id: AppView.PREMIUM, label: 'Seja PRO', icon: Crown },
    { id: AppView.SETTINGS, label: 'Configurações', icon: Settings },
  ];

  if (user.mode === UserMode.CHILD) {
    // Kids see: Dashboard, Tasks, Assistant (limited), Settings
    navItems = navItems.filter(item => 
      [AppView.DASHBOARD, AppView.TASKS, AppView.ASSISTANT, AppView.SETTINGS].includes(item.id)
    );
  }

  const handleNavClick = (view: AppView) => {
    onChangeView(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex text-gray-800 dark:text-gray-100 font-sans transition-colors duration-200">
      
      {/* Toast Notifications Container */}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
        {notifications.map((n) => (
          <div 
            key={n.id}
            className={`
              pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg animate-slide-in
              ${n.type === 'success' ? 'bg-green-500 text-white' : ''}
              ${n.type === 'error' ? 'bg-red-500 text-white' : ''}
              ${n.type === 'info' ? 'bg-blue-500 text-white' : ''}
            `}
          >
            {n.type === 'success' && <CheckCircle2 size={20} />}
            {n.type === 'error' && <AlertCircle size={20} />}
            {n.type === 'info' && <Info size={20} />}
            <span className="font-medium text-sm">{n.message}</span>
          </div>
        ))}
      </div>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full z-20 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-primary-600 p-1.5 rounded-lg">
            <Home className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-lg tracking-tight">CasaMestre</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed md:sticky md:top-0 h-screen z-10 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700
        w-64 transform transition-transform duration-300 ease-in-out flex flex-col
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        pt-20 md:pt-0
      `}>
        <div className="hidden md:flex p-6 items-center gap-3">
          <div className="bg-gradient-to-br from-primary-500 to-primary-700 p-2 rounded-xl shadow-lg shadow-primary-500/30">
            <Home className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-xl leading-none">CasaMestre</h1>
            <span className="text-xs text-primary-600 dark:text-primary-400 font-medium tracking-wide">
              {user.isPro ? 'PRO' : 'FREE'}
            </span>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            const Icon = item.icon;
            const isPremium = item.id === AppView.PREMIUM;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
                  ${isActive 
                    ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 font-semibold shadow-sm' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-200'}
                  ${isPremium && !isActive ? 'text-yellow-600 dark:text-yellow-400 hover:text-yellow-700 hover:bg-yellow-50' : ''}
                `}
              >
                <Icon size={20} className={`
                  ${isActive ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300'}
                  ${isPremium ? 'text-yellow-500' : ''}
                `} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-100 dark:border-gray-700">
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 dark:from-gray-700 dark:to-gray-600 rounded-xl p-4 text-white shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 to-orange-500 flex items-center justify-center text-sm font-bold">
                {user.name.charAt(0)}
              </div>
              <div className="overflow-hidden flex-1">
                <p className="font-medium truncate">{user.name}</p>
                <p className="text-xs text-gray-300 truncate">{user.isPro ? 'Plano Vitalício' : 'Plano Gratuito'}</p>
              </div>
              <button 
                onClick={onLogout}
                className="text-gray-400 hover:text-white transition-colors"
                title="Sair"
              >
                <LogOut size={16} />
              </button>
            </div>
            {!user.isPro && (
              <button 
                onClick={() => handleNavClick(AppView.PREMIUM)}
                className="w-full mt-2 text-xs bg-white/10 hover:bg-white/20 py-1.5 rounded transition-colors text-center border border-white/10"
              >
                Upgrade Pro
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 pt-20 md:pt-0 overflow-y-auto h-screen">
        <div className="max-w-7xl mx-auto p-4 md:p-8">
          {children}
        </div>
      </main>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-0 md:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};