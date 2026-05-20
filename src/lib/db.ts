// src/lib/db.ts
import mysql from "mysql2/promise";

export const db = mysql.createPool({
  host: "127.0.0.1",          // Menggunakan IP lokal langsung (lebih stabil dibanding 'localhost')
  user: "root",               // User standar XAMPP
  password: "",               // Kosongkan jika menggunakan XAMPP bawaan Windows
  database: "simulasi_2_db",     // Memastikan langsung mengarah ke database simulasi_2
  port: 3306,                 // Port standar MySQL XAMPP
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});