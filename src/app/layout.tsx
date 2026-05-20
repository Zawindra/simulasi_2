// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


// Mengatur font bawaan
const inter = Inter({ subsets: ["latin"] });

// Mengatur Metadata SEO Dashboard
export const metadata: Metadata = {
  title: "Taskify - Dashboard Tugas Fullstack",
  description: "Aplikasi manajemen tugas modern terintegrasi dengan MySQL",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className={`${inter.className} antialiased bg-slate-50 text-slate-950`}>
        {/* children di sini adalah komponen page.tsx kita yang akan otomatis dimasukkan oleh Next.js */}
        {children}
      </body>
    </html>
  );
}