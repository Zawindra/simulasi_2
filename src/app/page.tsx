'use client';
import { useState, useEffect } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import Modal from '../components/ui/Modal'; // Form internal Anda tetap di dalam sini
import { Plus, MoreVertical, Edit2, Trash2, CheckCircle2, Circle, Layers } from 'lucide-react';

// Import komponen premium Shadcn UI
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogTitle,        // <-- Diimpor untuk aksesibilitas screen reader
  DialogDescription,  // <-- Diimpor untuk aksesibilitas screen reader
} from "@/components/ui/dialog";

interface Task {
  id: number;
  title: string;
  category: string;
  priority: string;
  status: string;
}

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const fetchTasks = async () => {
    try {
      const res = await fetch('/api/tasks');
      const data = await res.json();
      if (Array.isArray(data)) setTasks(data);
    } catch (err) {
      console.error("Gagal mengambil data:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleFormSubmit = async (formData: any) => {
    try {
      if (selectedTask) {
        await fetch(`/api/tasks/${selectedTask.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
      } else {
        await fetch('/api/tasks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
      }
      setModalOpen(false);
      fetchTasks(); 
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Apakah Anda yakin ingin menghapus tugas ini?')) {
      try {
        await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
        fetchTasks();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      <div className="flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
        <Header setIsOpen={setSidebarOpen} />
        
        <main className="p-6 max-w-7xl w-full mx-auto space-y-6">
          {/* Header Section */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/60 shadow-xs">
            <div>
              <h1 className="text-2xl font-bold text-slate-950 tracking-tight">Manajemen Tugas Fullstack</h1>
              <p className="text-sm text-slate-500 mt-0.5">Kelola operasional harianmu secara real-time.</p>
            </div>
            <button 
              onClick={() => { setSelectedTask(null); setModalOpen(true); }}
              className="flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-indigo-600/15 hover:shadow-indigo-600/25 active:scale-98 transition-all cursor-pointer"
            >
              <Plus size={18} className="stroke-[2.5]" /> <span>Tambah Tugas</span>
            </button>
          </div>

          {/* Table Container Card */}
          <div className="bg-white rounded-2xl border border-slate-200/60 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/70 border-b border-slate-200/60 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <th className="px-6 py-4.5">Nama Tugas</th>
                    <th className="px-6 py-4.5">Kategori</th>
                    <th className="px-6 py-4.5">Prioritas</th>
                    <th className="px-6 py-4.5">Status</th>
                    <th className="px-6 py-4.5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
                  {tasks.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-16 text-center text-slate-400/80 font-medium">
                        <Layers className="mx-auto mb-2 text-slate-300" size={32} />
                        Belum ada tugas. Silakan tambah data baru!
                      </td>
                    </tr>
                  ) : (
                    tasks.map((task) => (
                      <tr key={task.id} className="hover:bg-slate-50/50 transition-colors duration-200">
                        <td className="px-6 py-4 font-semibold text-slate-900">{task.title}</td>
                        <td className="px-6 py-4 text-slate-500 font-medium">{task.category || 'Umum'}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold tracking-wide border ${
                            task.priority === 'High' ? 'bg-rose-50 text-rose-700 border-rose-100' : 'bg-slate-100 text-slate-700'
                          }`}>{task.priority || 'Medium'}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                            task.status === 'Completed' ? 'bg-emerald-100/70 text-emerald-800' : 'bg-amber-100/70 text-amber-800'
                          }`}>
                            {task.status === 'Completed' ? <CheckCircle2 size={13} /> : <Circle size={13} />}
                            {task.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          {/* IMPLEMENTASI SHADCN DROPDOWN MENU */}
                          <DropdownMenu>
                            <DropdownMenuTrigger className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all outline-none cursor-pointer">
                              <MoreVertical size={16} className="stroke-[2.5]" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-40 rounded-xl p-1.5 shadow-xl border border-slate-200/80 bg-white/90 backdrop-blur-lg animate-in fade-in-50 slide-in-from-top-1 duration-200">
                              <DropdownMenuItem 
                                onClick={() => { setSelectedTask(task); setModalOpen(true); }}
                                className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg text-slate-700 focus:bg-indigo-50 focus:text-indigo-600 transition-colors cursor-pointer outline-none"
                              >
                                <Edit2 size={14} /> Edit Data
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => handleDelete(task.id)}
                                className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg text-rose-600 focus:bg-rose-50 focus:text-rose-700 transition-colors cursor-pointer outline-none"
                              >
                                <Trash2 size={14} /> Hapus Tugas
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* IMPLEMENTASI SHADCN DIALOG DENGAN FITUR AKSESIBILITAS YANG SUDAH TERSTRUKTUR */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-lg p-0 bg-transparent border-none shadow-none gap-0 outline-none">
          
          {/* Elemen Deskriptif untuk Alat Screen Reader (Disembunyikan dari visual layar dengan 'sr-only') */}
          <div className="sr-only">
            <DialogTitle>
              {selectedTask ? 'Formulir Ubah Tugas' : 'Formulir Tambah Tugas'}
            </DialogTitle>
            <DialogDescription>
              Silakan isi kolom formulir untuk melakukan manipulasi data operasional tugas harian.
            </DialogDescription>
          </div>

          {/* Konten Utama Container Modal Premium */}
          <div className="w-full bg-white/90 rounded-2xl shadow-2xl border border-slate-200/50 p-1 backdrop-blur-xl animate-in zoom-in-95 duration-200">
            <Modal 
              isOpen={modalOpen} 
              onClose={() => setModalOpen(false)} 
              title={selectedTask ? '⚙️ Edit Detail Tugas' : '🚀 Buat Tugas Baru'} 
              onSubmit={handleFormSubmit}
              initialData={selectedTask}
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}