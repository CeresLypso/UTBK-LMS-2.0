import React from "react";
import Link from "next/link";
import { GraduationCap, ExternalLink, ShieldCheck, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#001f35] text-slate-300 border-t-4 border-[#f4b41a]">
      {/* Upper Footer: Academic Links & Information */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Institutional Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#002b49] border-2 border-[#f4b41a]">
                <GraduationCap className="h-6 w-6 text-[#f4b41a]" />
              </div>
              <div>
                <h3 className="font-serif font-black text-white text-base tracking-wide">
                  PORTAL SNBT
                </h3>
                <p className="text-[11px] text-slate-400">
                  Pusat Pembelajaran Masuk PTN
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Platform pembelajaran dan simulasi ujian berbasis Item Response Theory (IRT) terstandar untuk persiapan Seleksi Nasional Berdasarkan Tes (SNBT) ke universitas negeri unggulan di Indonesia.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-[#f4b41a] font-semibold">
              <ShieldCheck className="h-4 w-4" />
              <span>Standar Kurikulum Resmi SNPMB</span>
            </div>
          </div>

          {/* Column 2: 7 Subtes SNBT */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-slate-700 pb-2">
              7 Subtes Resmi SNBT
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/materi/pu" className="hover:text-[#f4b41a] transition-colors">
                  • Penalaran Umum (PU)
                </Link>
              </li>
              <li>
                <Link href="/materi/pbm" className="hover:text-[#f4b41a] transition-colors">
                  • Pemahaman Bacaan & Menulis (PBM)
                </Link>
              </li>
              <li>
                <Link href="/materi/ppu" className="hover:text-[#f4b41a] transition-colors">
                  • Pengetahuan & Pemahaman Umum (PPU)
                </Link>
              </li>
              <li>
                <Link href="/materi/pk" className="hover:text-[#f4b41a] transition-colors">
                  • Pengetahuan Kuantitatif (PK)
                </Link>
              </li>
              <li>
                <Link href="/materi/lbi" className="hover:text-[#f4b41a] transition-colors">
                  • Literasi Bahasa Indonesia (LBI)
                </Link>
              </li>
              <li>
                <Link href="/materi/lbe" className="hover:text-[#f4b41a] transition-colors">
                  • Literasi Bahasa Inggris (LBE)
                </Link>
              </li>
              <li>
                <Link href="/materi/pm" className="hover:text-[#f4b41a] transition-colors">
                  • Penalaran Matematika (PM)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Layanan Akademik */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-slate-700 pb-2">
              Layanan & Fasilitas
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/dashboard" className="hover:text-[#f4b41a] transition-colors">
                  • Dashboard Target Kelolosan PTN
                </Link>
              </li>
              <li>
                <Link href="/bank-soal" className="hover:text-[#f4b41a] transition-colors">
                  • Bank Soal HOTS & Pembahasan KaTeX
                </Link>
              </li>
              <li>
                <Link href="/tryout" className="hover:text-[#f4b41a] transition-colors">
                  • Simulasi CBT Berwaktu Resmi
                </Link>
              </li>
              <li>
                <Link href="/ai-instinct" className="hover:text-[#f4b41a] transition-colors">
                  • Asistensi Nalar Sokratik
                </Link>
              </li>
              <li>
                <a
                  href="https://snpmb.bppp.kemdikbud.go.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f4b41a] transition-colors flex items-center gap-1 text-slate-400"
                >
                  <span>• Informasi Resmi SNPMB</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Kontak & Informasi */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-slate-700 pb-2">
              Sekretariat & Bantuan
            </h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#f4b41a] shrink-0 mt-0.5" />
                <span>Gedung Pusat Pembelajaran Akademik, Kampus UI Depok, Jawa Barat 16424</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#f4b41a] shrink-0" />
                <span>akademik@snbt-juara.ac.id</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#f4b41a] shrink-0" />
                <span>(021) 786-7222 (Ext. Akademik)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Footer: Copyright & Legal */}
      <div className="bg-[#001728] border-t border-slate-800 py-4 px-4 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© 2026 Portal SNBT UTBK. Hak Cipta Dilindungi Undang-Undang.</p>
          <p className="text-[11px] text-slate-500">
            Terinspirasi dari standar keunggulan akademik Fakultas Teknik Universitas Indonesia (FTUI).
          </p>
        </div>
      </div>
    </footer>
  );
}
