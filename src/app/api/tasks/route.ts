// src/app/api/tasks/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// 1. API GET: Mengambil semua data dari tabel 'tasks'
export async function GET() {
  try {
    // Mengambil data diurutkan dari yang paling baru dibuat
    const [rows] = await db.query("SELECT * FROM tasks ORDER BY id DESC");
    
    return NextResponse.json(rows, { status: 200 });
  } catch (error: any) {
    console.log("============= EROR API GET TASKS =============");
    console.error(error);
    console.log("==============================================");
    
    return NextResponse.json(
      { 
        message: "Gagal mengambil data dari database.", 
        error: error.message 
      }, 
      { status: 500 }
    );
  }
}

// 2. API POST: Menambahkan data tugas baru ke tabel 'tasks'
export async function POST(request: Request) {
  try {
    // Membaca data JSON yang dikirimkan oleh frontend (client)
    const { title, description, status } = await request.json();

    // Validasi sederhana jika judul tugas kosong
    if (!title) {
      return NextResponse.json(
        { message: "Judul tugas (title) wajib diisi." },
        { status: 400 }
      );
    }

    // Memasukkan data baru ke dalam database MySQL
    const queryText = "INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)";
    const [result]: any = await db.query(queryText, [
      title, 
      description || "", 
      status || "pending"
    ]);

    // Mengembalikan respon sukses beserta ID data yang baru dibuat
    return NextResponse.json(
      { 
        message: "Tugas berhasil ditambahkan!", 
        taskId: result.insertId 
      }, 
      { status: 201 }
    );

  } catch (error: any) {
    console.log("============= EROR API POST TASKS =============");
    console.error(error);
    console.log("==============================================");

    return NextResponse.json(
      { 
        message: "Gagal menambahkan data ke database.", 
        error: error.message 
      }, 
      { status: 500 }
    );
  }
}