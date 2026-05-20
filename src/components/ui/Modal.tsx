'use client';
import { useState, useEffect } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  onSubmit: (data: any) => void;
  initialData?: any;
}

export default function Modal({ onClose, title, onSubmit, initialData }: ModalProps) {
  const [taskTitle, setTaskTitle] = useState('');
  const [category, setCategory] = useState('Development');
  const [priority, setPriority] = useState('Medium');
  const [status, setStatus] = useState('Pending');

  // Sinkronisasi data saat komponen mendeteksi adanya data awal (Mode Edit)
  useEffect(() => {
    if (initialData) {
      setTaskTitle(initialData.title || '');
      setCategory(initialData.category || 'Development');
      setPriority(initialData.priority || 'Medium');
      setStatus(initialData.status || 'Pending'); 
    } else {
      setTaskTitle('');
      setCategory('Development');
      setPriority('Medium');
      setStatus('Pending');
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ title: taskTitle, category, priority, status });
  };

  return (
    <div className="w-full text-left font-sans">
      {/* Header Modal - Bersih tanpa tombol silang ganda */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
        <h3 className="text-lg font-bold text-slate-900 tracking-tight">{title}</h3>
      </div>

      {/* Form Konten */}
      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        {/* Input Judul */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Judul Tugas</label>
          <input
            type="text"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            placeholder="Contoh: Rapikan dokumentasi kode"
            required
            className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-200 text-slate-800"
          />
        </div>

        {/* Dropdown Kategori */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Kategori</label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-full px-4 py-2.5 h-auto text-sm bg-slate-50/50 rounded-xl border border-slate-200 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none cursor-pointer text-slate-800">
              <SelectValue placeholder="Pilih Kategori" />
            </SelectTrigger>
            <SelectContent className="rounded-xl border border-slate-200/80 bg-white/95 backdrop-blur-md p-1 shadow-xl animate-in fade-in-50 slide-in-from-top-1 duration-200">
              <SelectItem value="Development" className="rounded-lg cursor-pointer focus:bg-indigo-50 focus:text-indigo-600 transition-colors">💻 Development</SelectItem>
              <SelectItem value="Design" className="rounded-lg cursor-pointer focus:bg-indigo-50 focus:text-indigo-600 transition-colors">🎨 Design</SelectItem>
              <SelectItem value="Marketing" className="rounded-lg cursor-pointer focus:bg-indigo-50 focus:text-indigo-600 transition-colors">📢 Marketing</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Dropdown Prioritas */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Prioritas</label>
          <Select value={priority} onValueChange={setPriority}>
            <SelectTrigger className="w-full px-4 py-2.5 h-auto text-sm bg-slate-50/50 rounded-xl border border-slate-200 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none cursor-pointer text-slate-800">
              <SelectValue placeholder="Pilih Prioritas" />
            </SelectTrigger>
            <SelectContent className="rounded-xl border border-slate-200/80 bg-white/95 backdrop-blur-md p-1 shadow-xl animate-in fade-in-50 slide-in-from-top-1 duration-200">
              <SelectItem value="Low" className="rounded-lg cursor-pointer focus:bg-emerald-50 focus:text-emerald-700 transition-colors">💤 Low</SelectItem>
              <SelectItem value="Medium" className="rounded-lg cursor-pointer focus:bg-amber-50 focus:text-amber-700 transition-colors">⚡ Medium</SelectItem>
              <SelectItem value="High" className="rounded-lg cursor-pointer focus:bg-rose-50 focus:text-rose-700 transition-colors">🔥 High</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Dropdown Status */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Status</label>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="w-full px-4 py-2.5 h-auto text-sm bg-slate-50/50 rounded-xl border border-slate-200 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none cursor-pointer text-slate-800">
              <SelectValue placeholder="Pilih Status" />
            </SelectTrigger>
            <SelectContent className="rounded-xl border border-slate-200/80 bg-white/95 backdrop-blur-md p-1 shadow-xl animate-in fade-in-50 slide-in-from-top-1 duration-200">
              <SelectItem value="Pending" className="rounded-lg cursor-pointer focus:bg-amber-50 focus:text-amber-700 transition-colors">⏳ Pending</SelectItem>
              <SelectItem value="Completed" className="rounded-lg cursor-pointer focus:bg-emerald-50 focus:text-emerald-700 transition-colors">✅ Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Tombol Aksi */}
        <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all active:scale-98 cursor-pointer"
          >
            Batal
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-lg shadow-indigo-600/15 transition-all active:scale-98 cursor-pointer"
          >
            Simpan
          </button>
        </div>
      </form>
    </div>
  );
}