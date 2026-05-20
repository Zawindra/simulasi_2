'use client';
import { ClipboardList, CheckSquare, Settings, X } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  return (
    <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:inset-auto`}>
      <div className="flex items-center justify-between h-16 px-6 border-b border-slate-800">
        <span className="text-xl font-bold tracking-wider text-indigo-400 flex items-center gap-2">
          <CheckSquare size={24} /> PERTUGASAN
        </span>
        <button onClick={() => setIsOpen(false)} className="md:hidden text-slate-400 hover:text-white">
          <X size={24} />
        </button>
      </div>
      <nav className="p-4 space-y-1">
        <a href="#" className="flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium bg-indigo-600 text-white">
          <ClipboardList size={20} />
          <span>Dashboard Tugas</span>
        </a>
        <a href="#" className="flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
          <Settings size={20} />
          <span>Pengaturan</span>
        </a>
      </nav>
    </aside>
  );
}