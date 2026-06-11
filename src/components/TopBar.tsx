import React from 'react';
import { Search, Bell, History, HelpCircle } from 'lucide-react';

export const TopBar: React.FC = () => {
  return (
    <header id="top-bar" className="fixed top-0 right-0 w-[calc(100%-16rem)] z-40 h-16 bg-surface-container-lowest border-b border-outline-variant flex justify-between items-center px-8">
      <div className="flex items-center flex-1 max-w-xl">
        <div className="relative w-full group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors" size={18} />
          <input
            type="text"
            className="w-full pl-12 pr-4 py-2.5 bg-surface-container rounded-full border-none focus:ring-2 focus:ring-primary transition-all text-sm placeholder:text-on-surface-variant/60 outline-none"
            placeholder="Search medical supplies, batch IDs, or medications..."
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
          <button className="hover:bg-surface-container rounded-full p-2 text-on-surface-variant transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-error rounded-full border-2 border-surface-container-lowest"></span>
          </button>
          <button className="hover:bg-surface-container rounded-full p-2 text-on-surface-variant transition-colors">
            <History size={20} />
          </button>
          <button className="hover:bg-surface-container rounded-full p-2 text-on-surface-variant transition-colors">
            <HelpCircle size={20} />
          </button>
        </div>

        <div className="h-8 w-px bg-outline-variant mx-2"></div>

        <div className="flex items-center gap-3 pl-2">
          <img
            src="https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=100&h=100"
            alt="Dr. Sarah Chen"
            className="w-9 h-9 rounded-full object-cover border border-outline-variant"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col">
            <span className="text-sm font-bold text-on-surface leading-none">Dr. Sarah Chen</span>
            <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider mt-1">Inventory Lead</span>
          </div>
        </div>
      </div>
    </header>
  );
};
