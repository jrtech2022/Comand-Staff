import React from 'react';
import { CATEGORIES } from '../data';
import { LayoutGrid } from 'lucide-react';

interface SidebarProps {
  activeCategory: string;
  onSelectCategory: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeCategory, onSelectCategory }) => {
  return (
    <aside className="w-full md:w-64 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0 h-auto md:h-full">
      <div className="p-6 flex items-center gap-3 border-b border-slate-800">
        <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-900/50">
          <LayoutGrid className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="font-bold text-lg leading-none">Admin HUD</h1>
          <span className="text-xs text-slate-400">GTA RP Command Center</span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        <button
          onClick={() => onSelectCategory('all')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium ${
            activeCategory === 'all'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-900/30'
              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <LayoutGrid size={18} />
          <span>Todos os Comandos</span>
        </button>

        <div className="my-4 border-t border-slate-800"></div>
        <p className="px-4 mb-2 text-xs font-bold text-slate-500 uppercase tracking-wider">Categorias</p>

        {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
                <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium ${
                    activeCategory === cat.id
                    ? 'bg-slate-800 text-white border border-slate-700'
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                }`}
                >
                <Icon size={18} className={activeCategory === cat.id ? cat.color : ''} />
                <span>{cat.label}</span>
                </button>
            );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-4 py-3 bg-slate-950 rounded-xl border border-slate-800">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600"></div>
            <div className="overflow-hidden">
                <p className="text-sm font-medium truncate">Admin User</p>
                <p className="text-xs text-green-500">Online</p>
            </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;