import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiInstinctDrawer from "@/components/ai/AiInstinctDrawer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SNBT Juara 2025 - Platform Belajar & Simulasi UTBK SNBT Terbaik",
  description:
    "Kuasai 7 Subtes UTBK SNBT dengan materi komprehensif, bank soal HOTS sistem IRT, tryout realistis, dan asisten AI Instinct cerdas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css"
          crossOrigin="anonymous"
        />
      </head>
      <body className={`${inter.className} min-h-screen bg-slate-50 text-slate-900 flex flex-col antialiased selection:bg-blue-600 selection:text-white`}>
        <Navbar />
        
        <main className="flex-1">
          {children}
        </main>

        <Footer />

        {/* Floating AI Instinct Global Drawer & Launcher */}
        <AiInstinctDrawer />
      </body>
    </html>
  );
}
