'use client';
import { Menu, User } from 'lucide-react';

interface HeaderProps {
  setIsOpen: (open: boolean) => void;
}

export default function Header({ setIsOpen }: HeaderProps) {
  return (
    <header className="flex items-center justify-between h-16 px-6 bg-white border-b border-slate-200 sticky top-0 z-40">
      <button onClick={() => setIsOpen(true)} className="text-slate-500 md:hidden hover:text-slate-700">
        <Menu size={24} />
      </button>
      <div className="flex items-center ml-auto space-x-2">
        <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold text-sm">
          U
        </div>
        <span className="text-sm font-medium text-slate-700 hidden sm:inline-block">Admin</span>
      </div>
    </header>
  );
}