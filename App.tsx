import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import Sidebar from './components/Sidebar';
import CommandCard from './components/CommandCard';
import Toast from './components/Toast';
import { COMMANDS, CATEGORIES } from './data';
import { ToastState } from './types';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState<ToastState>({
    message: '',
    type: 'success',
    visible: false,
  });

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setToast({ message: 'Comando copiado!', type: 'success', visible: true });
      setTimeout(() => {
        setToast(prev => ({ ...prev, visible: false }));
      }, 2000);
    });
  };

  const filteredCommands = useMemo(() => {
    let filtered = COMMANDS;

    // Filter by Category
    if (activeCategory !== 'all') {
      filtered = filtered.filter(cmd => cmd.category === activeCategory);
    }

    // Filter by Search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        cmd =>
          cmd.syntax.toLowerCase().includes(query) ||
          (cmd.description && cmd.description.toLowerCase().includes(query))
      );
    }

    return filtered;
  }, [activeCategory, searchQuery]);

  const activeCategoryLabel = activeCategory === 'all' 
    ? 'Todos os Comandos' 
    : CATEGORIES.find(c => c.id === activeCategory)?.label;

  return (
    <div className="flex flex-col md:flex-row h-screen overflow-hidden bg-slate-950 text-slate-100 font-sans">
      
      <Sidebar activeCategory={activeCategory} onSelectCategory={setActiveCategory} />

      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Header / Search */}
        <header className="h-20 border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm flex items-center px-8 shrink-0 z-20">
            <div className="relative w-full max-w-xl">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                    type="text"
                    placeholder="Buscar comando, item ou ID..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-0.5 rounded border border-slate-800 bg-slate-900 text-[10px] text-slate-500 font-mono hidden md:block">
                    /
                </div>
            </div>
            
            <div className="ml-auto hidden md:flex items-center gap-4 text-sm text-slate-400">
                <span>{filteredCommands.length} resultados</span>
            </div>
        </header>

        {/* Content Grid */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 relative">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-2">{activeCategoryLabel}</h2>
                    <p className="text-slate-400 text-sm">Clique em qualquer cartão para copiar o comando.</p>
                </div>

                {filteredCommands.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-20">
                        {filteredCommands.map((cmd) => (
                            <CommandCard 
                                key={cmd.id} 
                                command={cmd} 
                                category={CATEGORIES.find(c => c.id === cmd.category)}
                                onCopy={handleCopy}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-64 text-slate-500">
                        <Search size={48} className="mb-4 opacity-20" />
                        <p>Nenhum comando encontrado para "{searchQuery}"</p>
                    </div>
                )}
            </div>
        </div>

        {/* Toast Notification */}
        <Toast message={toast.message} visible={toast.visible} />
      </main>
    </div>
  );
};

export default App;