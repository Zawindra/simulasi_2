// src/app/api/tasks/[id]/route.ts
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

interface RouteParams {
  params: Promise<{ id: string }> | { id: string };
}

// 1. API PUT: Mengedit / Update data tugas
export async function PUT(request: Request, context: RouteParams) {
  try {
    // Mengamankan pembacaan ID baik di Next.js versi lama maupun baru
    const resolvedParams = await context.params;
    const id = resolvedParams.id;
    
    const { title, category, priority, status } = await request.json();

    // Jalankan kueri update ke database
    await db.query(
      'UPDATE tasks SET title = ?, category = ?, priority = ?, status = ? WHERE id = ?',
      [title, category || 'Umum', priority || 'Medium', status || 'pending', id]
    );

    return NextResponse.json({ message: 'Tugas berhasil diperbarui!' }, { status: 200 });
  } catch (error: any) {
    console.error("Eror PUT:", error);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

// 2. API DELETE: Menghapus data tugas
export async function DELETE(request: Request, context: RouteParams) {
  try {
    const resolvedParams = await context.params;
    const id = resolvedParams.id;

    await db.query('DELETE FROM tasks WHERE id = ?', [id]);
    
    return NextResponse.json({ message: 'Tugas berhasil dihapus!' }, { status: 200 });
  } catch (error: any) {
    console.error("Eror DELETE:", error);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}