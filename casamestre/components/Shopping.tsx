
import React, { useState } from 'react';
import { ShoppingItem } from '../types';
import { Plus, Trash2, ShoppingBag, Wand2, Share2, X, Tag, Package } from 'lucide-react';
import { generateSmartShoppingList } from '../services/geminiService';

interface ShoppingProps {
  items: ShoppingItem[];
  setItems: React.Dispatch<React.SetStateAction<ShoppingItem[]>>;
  addNotification: (type: 'success' | 'error' | 'info', message: string) => void;
}

const CATEGORIES = [
  { name: 'Hortifruti', color: 'bg-green-100 text-green-700' },
  { name: 'Carnes', color: 'bg-red-100 text-red-700' },
  { name: 'Laticínios', color: 'bg-yellow-100 text-yellow-700' },
  { name: 'Padaria', color: 'bg-orange-100 text-orange-700' },
  { name: 'Bebidas', color: 'bg-blue-100 text-blue-700' },
  { name: 'Limpeza', color: 'bg-cyan-100 text-cyan-700' },
  { name: 'Higiene', color: 'bg-purple-100 text-purple-700' },
  { name: 'Outros', color: 'bg-gray-100 text-gray-700' }
];

export const Shopping: React.FC<ShoppingProps> = ({ items, setItems, addNotification }) => {
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);
  
  // Form State
  const [itemName, setItemName] = useState('');
  const [itemQuantity, setItemQuantity] = useState('');
  const [itemCategory, setItemCategory] = useState('Outros');

  // AI State
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleToggle = (id: string) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, completed: !item.completed } : item));
  };

  const openModal = () => {
    setItemName('');
    setItemQuantity('');
    setItemCategory('Outros');
    setIsModalOpen(true);
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName.trim()) return;

    const newItem: ShoppingItem = {
      id: Date.now().toString(),
      name: itemName,
      quantity: itemQuantity || '1 un',
      category: itemCategory,
      completed: false
    };

    setItems(prev => [newItem, ...prev]);
    addNotification('success', 'Item adicionado à lista.');
    setIsModalOpen(false);
  };

  const deleteItem = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
    addNotification('info', 'Item removido.');
  };

  const handleAiGenerate = async () => {
    if(!aiPrompt.trim()) return;
    setIsGenerating(true);
    addNotification('info', 'Gerando lista inteligente...');
    try {
        const newItems = await generateSmartShoppingList(aiPrompt);
        setItems(prev => [...newItems, ...prev]);
        setShowAiModal(false);
        setAiPrompt('');
        addNotification('success', 'Lista gerada com sucesso!');
    } catch (e) {
        addNotification('error', 'Erro ao conectar com a IA.');
    } finally {
        setIsGenerating(false);
    }
  };

  const getCategoryColor = (catName: string) => {
    return CATEGORIES.find(c => c.name === catName)?.color || 'bg-gray-100 text-gray-600';
  };

  return (
    <div className="space-y-6 relative h-full">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Lista de Compras</h2>
          <p className="text-sm text-gray-500">Nunca mais esqueça nada no mercado.</p>
        </div>
        <div className="flex gap-2">
           <button 
            onClick={() => setShowAiModal(true)}
            className="p-2 text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg transition"
            title="Usar IA"
           >
              <Wand2 size={24} />
           </button>
           <button 
             onClick={openModal}
             className="bg-primary-600 hover:bg-primary-700 text-white p-2 px-4 rounded-lg flex items-center gap-2 shadow-lg shadow-primary-500/30 transition-transform active:scale-95"
           >
             <Plus size={20} />
             <span className="hidden sm:inline font-medium">Adicionar</span>
           </button>
        </div>
      </div>

      {/* AI Modal */}
      {showAiModal && (
        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-gray-800 dark:to-gray-800 border border-purple-100 dark:border-gray-700 p-6 rounded-2xl animate-fade-in shadow-lg">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-bold text-lg text-purple-900 dark:text-purple-100 flex items-center gap-2">
                <Wand2 size={20} />
                Gerador Inteligente
              </h3>
              <button onClick={() => setShowAiModal(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            
            <textarea 
                value={aiPrompt}
                onChange={e => setAiPrompt(e.target.value)}
                className="w-full p-4 rounded-xl border-gray-200 dark:bg-gray-900 dark:border-gray-600 mb-4 focus:ring-purple-500 shadow-inner"
                rows={3}
                placeholder="Ex: Lista completa para um churrasco de 10 pessoas..."
            />
            <div className="flex justify-end">
                <button 
                    onClick={handleAiGenerate}
                    disabled={isGenerating}
                    className="px-6 py-2 bg-purple-600 text-white rounded-xl font-medium disabled:opacity-50 hover:bg-purple-700 transition shadow-md"
                >
                    {isGenerating ? 'Criando Mágica...' : 'Gerar Lista Agora'}
                </button>
            </div>
        </div>
      )}

      {/* Manual Item Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-gray-800 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-slide-in">
            <div className="bg-primary-600 p-4 flex justify-between items-center text-white">
              <h3 className="font-bold text-lg">Novo Item</h3>
              <button onClick={() => setIsModalOpen(false)} className="hover:bg-white/20 p-1 rounded-full transition"><X size={20}/></button>
            </div>
            
            <form onSubmit={handleAddItem} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">O que precisa comprar?</label>
                <input 
                  autoFocus
                  type="text"
                  value={itemName}
                  onChange={e => setItemName(e.target.value)}
                  placeholder="Ex: Detergente, Arroz..."
                  className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 text-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Quantidade</label>
                   <div className="relative">
                     <Package className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
                     <input 
                      type="text"
                      value={itemQuantity}
                      onChange={e => setItemQuantity(e.target.value)}
                      placeholder="Ex: 2 un"
                      className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                   </div>
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Categoria</label>
                   <select 
                      value={itemCategory}
                      onChange={e => setItemCategory(e.target.value)}
                      className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none"
                   >
                      {CATEGORIES.map(cat => <option key={cat.name} value={cat.name}>{cat.name}</option>)}
                   </select>
                </div>
              </div>

              {/* Quick Category Tags */}
              <div className="pt-2">
                <p className="text-xs text-gray-400 mb-2 font-medium uppercase tracking-wider">Categorias Rápidas</p>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.slice(0, 5).map(cat => (
                    <button
                      key={cat.name}
                      type="button"
                      onClick={() => setItemCategory(cat.name)}
                      className={`text-xs px-2 py-1 rounded-md transition border ${
                        itemCategory === cat.name 
                        ? 'bg-primary-100 border-primary-300 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300' 
                        : 'bg-gray-50 border-gray-100 text-gray-500 hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 bg-primary-600 text-white font-bold rounded-xl shadow-lg shadow-primary-500/30 hover:bg-primary-700 transition"
                >
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Main List */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden min-h-[400px]">
        {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center p-8 text-gray-400 mt-10">
                <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-full mb-4">
                  <ShoppingBag size={48} className="opacity-50" />
                </div>
                <p className="text-lg font-medium">Sua lista está vazia.</p>
                <p className="text-sm">Clique no + para adicionar itens.</p>
            </div>
        ) : (
            <div className="divide-y divide-gray-50 dark:divide-gray-700">
                {items.map(item => (
                <div 
                  key={item.id} 
                  className="flex items-center p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group"
                >
                    <label className="relative flex items-center cursor-pointer p-2">
                      <input 
                          type="checkbox" 
                          checked={item.completed}
                          onChange={() => handleToggle(item.id)}
                          className="peer sr-only"
                      />
                      <div className="w-6 h-6 border-2 border-gray-300 dark:border-gray-500 rounded-full peer-checked:bg-green-500 peer-checked:border-green-500 transition-all flex items-center justify-center">
                        <Check size={14} className="text-white opacity-0 peer-checked:opacity-100" strokeWidth={3} />
                      </div>
                    </label>

                    <div className={`ml-3 flex-1 transition-opacity ${item.completed ? 'opacity-40' : ''}`}>
                        <div className="flex items-baseline gap-2">
                           <p className={`font-semibold text-gray-800 dark:text-gray-200 text-lg ${item.completed ? 'line-through' : ''}`}>{item.name}</p>
                           {item.quantity && <span className="text-sm text-gray-500 font-medium bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full">{item.quantity}</span>}
                        </div>
                        <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded mt-1 ${getCategoryColor(item.category)}`}>
                          {item.category}
                        </span>
                    </div>

                    <button 
                        onClick={() => deleteItem(item.id)}
                        className="text-gray-300 hover:text-red-500 p-3 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
                        title="Remover"
                    >
                        <Trash2 size={20} />
                    </button>
                </div>
            ))}
            </div>
        )}
      </div>

      {/* Check Icon Helper for the checkbox above */}
      {/* (We import Check from lucide-react) */}
    </div>
  );
};
    
// Helper component for the checkbox icon not needed as we imported Check directly
const Check = ({size, className, strokeWidth}: any) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
)
