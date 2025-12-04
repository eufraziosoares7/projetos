
import React, { useState } from 'react';
import { Task, Priority, TaskStatus, ReminderOption } from '../types';
import { Plus, Trash2, Clock, CheckCircle, Circle, Sparkles, Calendar, Bell, Flag, Pencil, X } from 'lucide-react';
import { suggestTasks } from '../services/geminiService';

interface TasksProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  addNotification: (type: 'success' | 'error' | 'info', message: string) => void;
}

export const Tasks: React.FC<TasksProps> = ({ tasks, setTasks, addNotification }) => {
  const [filter, setFilter] = useState<TaskStatus | 'ALL'>('ALL');
  const [isAdding, setIsAdding] = useState(false);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form States
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDate, setNewTaskDate] = useState(new Date().toISOString().split('T')[0]);
  const [newTaskPriority, setNewTaskPriority] = useState<Priority>(Priority.MEDIUM);
  const [newTaskReminder, setNewTaskReminder] = useState<ReminderOption>(ReminderOption.NONE);

  const handleToggleStatus = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const newStatus = t.status === TaskStatus.DONE ? TaskStatus.TODO : TaskStatus.DONE;
        if (newStatus === TaskStatus.DONE) addNotification('success', 'Tarefa concluída! 🎉');
        return { ...t, status: newStatus };
      }
      return t;
    }));
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta tarefa?')) {
      setTasks(prev => prev.filter(t => t.id !== id));
      addNotification('info', 'Tarefa removida.');
      if (editingId === id) {
        resetForm();
      }
    }
  };

  const handleEdit = (task: Task) => {
    setNewTaskTitle(task.title);
    setNewTaskDate(task.dueDate);
    setNewTaskPriority(task.priority);
    setNewTaskReminder(task.reminder || ReminderOption.NONE);
    setEditingId(task.id);
    setIsAdding(true);
  };

  const resetForm = () => {
    setNewTaskTitle('');
    setNewTaskDate(new Date().toISOString().split('T')[0]);
    setNewTaskPriority(Priority.MEDIUM);
    setNewTaskReminder(ReminderOption.NONE);
    setEditingId(null);
    setIsAdding(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    
    if (editingId) {
      // Update existing task
      setTasks(prev => prev.map(t => {
        if (t.id === editingId) {
          return {
            ...t,
            title: newTaskTitle,
            priority: newTaskPriority,
            dueDate: newTaskDate,
            reminder: newTaskReminder
          };
        }
        return t;
      }));
      addNotification('success', 'Tarefa atualizada com sucesso!');
    } else {
      // Create new task
      const newTask: Task = {
        id: Date.now().toString(),
        title: newTaskTitle,
        status: TaskStatus.TODO,
        priority: newTaskPriority,
        assignee: 'Eu',
        dueDate: newTaskDate,
        reminder: newTaskReminder
      };
      setTasks(prev => [newTask, ...prev]);
      addNotification('success', 'Nova tarefa criada!');
    }
    
    resetForm();
  };

  const handleAISuggestion = async () => {
    setIsLoadingAI(true);
    addNotification('info', 'IA está analisando sua rotina...');
    const suggestions = await suggestTasks("Limpeza semanal e organização de um apartamento pequeno com 2 pessoas.");
    if (suggestions.length > 0) {
        const mappedTasks = suggestions.map((s, idx) => ({
            id: `ai-${Date.now()}-${idx}`,
            title: s.title || "Tarefa sugerida",
            description: s.description || "",
            status: TaskStatus.TODO,
            priority: (s.priority as Priority) || Priority.MEDIUM,
            assignee: 'Sugestão IA',
            dueDate: new Date().toISOString().split('T')[0],
            reminder: ReminderOption.NONE
        }));
        setTasks(prev => [...mappedTasks, ...prev]);
        addNotification('success', 'Rotina sugerida adicionada!');
    } else {
        addNotification('error', 'Não foi possível gerar sugestões agora.');
    }
    setIsLoadingAI(false);
  };

  const filteredTasks = filter === 'ALL' ? tasks : tasks.filter(t => t.status === filter);

  const getPriorityColor = (p: Priority) => {
    switch (p) {
        case Priority.HIGH: return 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-300';
        case Priority.MEDIUM: return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-300';
        case Priority.LOW: return 'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-300';
        default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold">Tarefas da Casa</h2>
        <div className="flex gap-2 w-full sm:w-auto">
            <button 
                onClick={handleAISuggestion}
                disabled={isLoadingAI}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-lg hover:bg-purple-200 dark:hover:bg-purple-900/50 transition font-medium"
            >
                <Sparkles size={18} />
                {isLoadingAI ? 'Gerando...' : 'Sugerir Rotina'}
            </button>
            <button 
                onClick={() => {
                  if(isAdding && !editingId) {
                    setIsAdding(false);
                  } else {
                    resetForm();
                    setIsAdding(true);
                  }
                }}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 text-white rounded-lg transition shadow-lg ${
                  isAdding ? 'bg-gray-600 hover:bg-gray-700' : 'bg-primary-600 hover:bg-primary-700 shadow-primary-500/30'
                }`}
            >
                {isAdding ? <X size={18} /> : <Plus size={18} />}
                {isAdding ? 'Cancelar' : 'Nova Tarefa'}
            </button>
        </div>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 space-y-4 animate-fade-in relative overflow-hidden">
          {editingId && (
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-orange-500"></div>
          )}
          <div className="flex justify-between items-center">
             <h3 className="font-semibold text-lg">{editingId ? 'Editar Tarefa' : 'Nova Tarefa'}</h3>
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Título da Tarefa</label>
            <input 
                type="text" 
                placeholder="Ex: Limpar o filtro do ar condicionado" 
                value={newTaskTitle}
                onChange={e => setNewTaskTitle(e.target.value)}
                className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
                autoFocus
            />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <Calendar size={14} /> Data
                </label>
                <input 
                    type="date" 
                    value={newTaskDate}
                    onChange={e => setNewTaskDate(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <Flag size={14} /> Prioridade
                </label>
                <select 
                    value={newTaskPriority}
                    onChange={e => setNewTaskPriority(e.target.value as Priority)}
                    className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none"
                >
                    {Object.values(Priority).map(p => (
                        <option key={p} value={p}>{p}</option>
                    ))}
                </select>
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <Bell size={14} /> Lembrete
                </label>
                <select 
                    value={newTaskReminder}
                    onChange={e => setNewTaskReminder(e.target.value as ReminderOption)}
                    className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none"
                >
                    <option value={ReminderOption.NONE}>Sem lembrete</option>
                    <option value={ReminderOption.AT_EVENT}>No horário</option>
                    <option value={ReminderOption.ONE_HOUR_BEFORE}>1 hora antes</option>
                    <option value={ReminderOption.ONE_DAY_BEFORE}>1 dia antes</option>
                </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={resetForm} className="px-4 py-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition">Cancelar</button>
            <button type="submit" className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-medium transition shadow-md shadow-primary-500/20">
              {editingId ? 'Salvar Alterações' : 'Adicionar Tarefa'}
            </button>
          </div>
        </form>
      )}

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {(['ALL', TaskStatus.TODO, TaskStatus.IN_PROGRESS, TaskStatus.DONE] as const).map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              filter === status 
                ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 shadow-md' 
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            {status === 'ALL' ? 'Todas' : status}
          </button>
        ))}
      </div>

      <div className="grid gap-3">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <div className="inline-block p-4 bg-gray-100 dark:bg-gray-800 rounded-full mb-3">
                <CheckSquareIcon size={32} />
            </div>
            <p>Nenhuma tarefa encontrada.</p>
          </div>
        ) : (
          filteredTasks.map(task => (
            <div 
              key={task.id}
              className={`
                group flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl border transition-all hover:shadow-md
                ${task.status === TaskStatus.DONE ? 'opacity-60 border-gray-100 dark:border-gray-700' : 'border-gray-200 dark:border-gray-700'}
                ${editingId === task.id ? 'ring-2 ring-primary-500 border-transparent' : ''}
              `}
            >
              <button onClick={() => handleToggleStatus(task.id)} className="text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors flex-shrink-0">
                {task.status === TaskStatus.DONE ? <CheckCircle className="text-green-500" size={24} /> : <Circle size={24} />}
              </button>
              
              <div className="flex-1 min-w-0 cursor-pointer" onClick={() => handleEdit(task)}>
                <h3 className={`font-medium truncate ${task.status === TaskStatus.DONE ? 'line-through text-gray-500' : ''}`}>{task.title}</h3>
                <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-gray-500 dark:text-gray-400">
                  <span className={`px-2 py-0.5 rounded-md font-medium ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} /> {new Date(task.dueDate).toLocaleDateString('pt-BR', {day: '2-digit', month: 'short'})}
                  </span>
                  
                  {task.reminder && task.reminder !== ReminderOption.NONE && (
                      <span className="flex items-center gap-1 text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 px-1.5 py-0.5 rounded">
                        <Bell size={10} /> {task.reminder}
                      </span>
                  )}
                  
                  <span className="hidden sm:inline">
                    • Atribuído: <strong>{task.assignee}</strong>
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => handleEdit(task)}
                  className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all"
                  title="Editar"
                >
                  <Pencil size={18} />
                </button>
                <button 
                  onClick={() => handleDelete(task.id)} 
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
                  title="Excluir"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const CheckSquareIcon = ({size}: {size: number}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 11 12 14 22 4"></polyline>
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
    </svg>
)