import React from 'react';
import { Copy } from 'lucide-react';
import { Command, Category } from '../types';

interface CommandCardProps {
  command: Command;
  category?: Category;
  onCopy: (text: string) => void;
}

const CommandCard: React.FC<CommandCardProps> = ({ command, category, onCopy }) => {
  const Icon = category?.icon;

  // Extract the main command word for the title (e.g., "/item" or "/ban")
  const cmdTitle = command.syntax.split(' ')[0];
  const cmdArgs = command.syntax.substring(cmdTitle.length);

  return (
    <button
      onClick={() => onCopy(command.syntax)}
      className="group relative flex flex-col items-start p-4 bg-slate-800 border border-slate-700/50 rounded-xl hover:border-blue-500/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] hover:-translate-y-0.5 transition-all duration-200 text-left w-full overflow-hidden"
    >
        {/* Background Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="flex items-center justify-between w-full mb-3 relative z-10">
            <div className={`p-2 rounded-lg bg-slate-900/50 ${category?.color || 'text-slate-400'}`}>
                {Icon && <Icon size={18} />}
            </div>
            <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500 bg-slate-900/80 px-2 py-1 rounded">
                {category?.label || 'General'}
            </span>
        </div>

        <div className="relative z-10 w-full">
            <div className="font-mono text-sm mb-1 break-all">
                <span className="text-blue-400 font-bold">{cmdTitle}</span>
                <span className="text-slate-400">{cmdArgs}</span>
            </div>
            {command.description && (
                <p className="text-xs text-slate-500 line-clamp-1">{command.description}</p>
            )}
        </div>

        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <Copy size={16} className="text-blue-400" />
        </div>
    </button>
  );
};

export default CommandCard;