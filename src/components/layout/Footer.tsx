import React from "react";
import Link from "next/link";
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  Trophy,
  HelpCircle,
  ShieldCheck,
  Zap,
  Target,
  ExternalLink,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      {/* Top Banner / Tip of the day */}
      <div className="border-b border-slate-800 bg-slate-950/60 py-4 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-amber-400">
            <Zap className="h-4 w-4 shrink-0 fill-amber-400" />
            <span className="font-semibold uppercase tracking-wider text-amber-300">
              Tips UTBK Hari Ini:
            </span>
            <span className="text-slate-300">
              Sistem IRT memberi bobot lebih tinggi pada soal sulit yang dijawab benar. Jangan lewatkan soal penalaran tingkat tinggi!
            </span>
          </div>
          <Link
            href="/materi"
            className="flex items-center gap-1 font-semibold text-blue-400 hover:text-blue-300 hover:underline shrink-0"
          >
            <span>Pelajari Rumus IRT</span>
            <ExternalLink className="h-3 w-3" />
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-500/30">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-white">
                  SNBT Juara
                </span>
                <span className="ml-2 rounded bg-blue-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-blue-400 border border-blue-500/30">
                  Platform UTBK 2025
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Platform belajar persiapan SNBT UTBK nomor satu di Indonesia. Dilengkapi materi komprehensif 7 Subtes, bank soal berbobot IRT, simulasi tryout berwaktu real-time, dan asisten AI Instinct cerdas.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-800 px-3 py-1 font-medium text-slate-300 border border-slate-700">
                <Target className="h-3.5 w-3.5 text-red-400" /> Target PTN Top 10
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-800 px-3 py-1 font-medium text-slate-300 border border-slate-700">
                <Sparkles className="h-3.5 w-3.5 text-violet-400" /> AI Mentor 24/7
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-800 px-3 py-1 font-medium text-slate-300 border border-slate-700">
                <Trophy className="h-3.5 w-3.5 text-amber-400" /> Standar BPPP Kemdikbud
              </span>
            </div>
          </div>

          {/* 7 Subtes Nav */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-white">
              7 Subtes Resmi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/materi?subtest=pu"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Penalaran Umum (PU)
                </Link>
              </li>
              <li>
                <Link
                  href="/materi?subtest=pbm"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Pemahaman Bacaan & Menulis (PBM)
                </Link>
              </li>
              <li>
                <Link
                  href="/materi?subtest=ppu"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Pengetahuan & Pemahaman Umum (PPU)
                </Link>
              </li>
              <li>
                <Link
                  href="/materi?subtest=pk"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Pengetahuan Kuantitatif (PK)
                </Link>
              </li>
              <li>
                <Link
                  href="/materi?subtest=lit-indo"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Literasi Bhs Indonesia
                </Link>
              </li>
              <li>
                <Link
                  href="/materi?subtest=lit-ing"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Literasi Bhs Inggris
                </Link>
              </li>
              <li>
                <Link
                  href="/materi?subtest=pm"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Penalaran Matematika (PM)
                </Link>
              </li>
            </ul>
          </div>

          {/* Fitur Utama */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-white">
              Fitur Unggulan
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/dashboard"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Dashboard Siswa & Analitik
                </Link>
              </li>
              <li>
                <Link
                  href="/bank-soal"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Bank Soal HOTS & Pembahasan
                </Link>
              </li>
              <li>
                <Link
                  href="/tryout"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Simulasi Try Out Realistis
                </Link>
              </li>
              <li>
                <Link
                  href="/ai-instinct"
                  className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
                >
                  AI Instinct (Bedah Soal Cepat)
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Kalkulator Peluang Lolos PTN
                </Link>
              </li>
            </ul>
          </div>

          {/* PTN Favorit & Komunitas */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-white">
              Target Universitas
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center justify-between">
                <span>Universitas Indonesia (UI)</span>
                <span className="text-xs font-semibold text-blue-400">720+</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Institut Teknologi Bandung (ITB)</span>
                <span className="text-xs font-semibold text-blue-400">735+</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Universitas Gadjah Mada (UGM)</span>
                <span className="text-xs font-semibold text-blue-400">715+</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Institut Teknologi Sepuluh Nopember</span>
                <span className="text-xs font-semibold text-blue-400">690+</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Universitas Airlangga (UNAIR)</span>
                <span className="text-xs font-semibold text-blue-400">695+</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-8 sm:flex sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} SNBT Juara. Hak Cipta Dilindungi. Dikembangkan untuk pejuang PTN Indonesia.
          </p>
          <div className="mt-4 flex items-center gap-6 sm:mt-0 text-xs text-slate-500">
            <span className="hover:text-slate-400 cursor-pointer">Panduan Resmi UTBK</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Kebijakan Privasi</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Syarat & Ketentuan</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
