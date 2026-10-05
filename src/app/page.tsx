import React from "react";
import Link from "next/link";
import {
  GraduationCap,
  ArrowRight,
  BookOpen,
  Trophy,
  Target,
  ShieldCheck,
  ChevronRight,
  FileText,
  Clock,
  Compass,
  CheckCircle2,
  Brain,
  Award,
} from "lucide-react";

const TOP_PTN = [
  {
    name: "Universitas Indonesia",
    abbr: "UI",
    location: "Depok / Jakarta Pusat",
    imageUrl: "/images/universities/ui.jpg",
    targetScore: "725+",
    popularMajor: "Pendidikan Dokter, Ilmu Komputer, Hukum",
    competitiveness: "1 : 52 (Sangat Ketat)",
    ranking: "Peringkat #1 Nasional • Top 200 Dunia",
    color: "#002b49",
  },
  {
    name: "Institut Teknologi Bandung",
    abbr: "ITB",
    location: "Bandung, Jawa Barat",
    imageUrl: "/images/universities/itb.jpg",
    targetScore: "740+",
    popularMajor: "STEI-Komputasi, FTI, SBM, FTTM",
    competitiveness: "1 : 48 (Sangat Ketat)",
    ranking: "Peringkat #2 Nasional • Top Engineering",
    color: "#0b2545",
  },
  {
    name: "Universitas Gadjah Mada",
    abbr: "UGM",
    location: "Sleman, D.I. Yogyakarta",
    imageUrl: "/images/universities/ugm.jpg",
    targetScore: "715+",
    popularMajor: "Kedokteran Umum, Psikologi, Teknik Sipil",
    competitiveness: "1 : 45 (Sangat Ketat)",
    ranking: "Peringkat #3 Nasional • Kampus Kerakyatan",
    color: "#134e4a",
  },
  {
    name: "Universitas Airlangga",
    abbr: "UNAIR",
    location: "Surabaya, Jawa Timur",
    imageUrl: "/images/universities/unair.jpg",
    targetScore: "695+",
    popularMajor: "Kedokteran, Farmasi, Manajemen",
    competitiveness: "1 : 38 (Ketat)",
    ranking: "Peringkat #4 Nasional • Keunggulan Medis",
    color: "#854d0e",
  },
  {
    name: "Institut Teknologi Sepuluh Nopember",
    abbr: "ITS",
    location: "Surabaya, Jawa Timur",
    imageUrl: "/images/universities/its.jpg",
    targetScore: "690+",
    popularMajor: "Teknik Informatika, Sistem Informasi",
    competitiveness: "1 : 35 (Ketat)",
    ranking: "Peringkat #6 Nasional • Robotika & Sains Data",
    color: "#0369a1",
  },
  {
    name: "IPB University",
    abbr: "IPB",
    location: "Bogor, Jawa Barat",
    imageUrl: "/images/universities/ipb.jpg",
    targetScore: "690+",
    popularMajor: "Ilmu Komputer, Agribisnis, Kedokteran Hewan",
    competitiveness: "1 : 34 (Ketat)",
    ranking: "Peringkat #5 Nasional • Kampus Inovasi",
    color: "#047857",
  },
  {
    name: "Universitas Diponegoro",
    abbr: "UNDIP",
    location: "Semarang, Jawa Tengah",
    imageUrl: "/images/universities/undip.jpg",
    targetScore: "685+",
    popularMajor: "Ilmu Hukum, Manajemen, Kedokteran",
    competitiveness: "1 : 30 (Ketat)",
    ranking: "Peringkat #7 Nasional • Riset Unggul",
    color: "#1d4ed8",
  },
  {
    name: "Universitas Padjadjaran",
    abbr: "UNPAD",
    location: "Jatinangor / Bandung",
    imageUrl: "/images/universities/unpad.jpg",
    targetScore: "680+",
    popularMajor: "Hubungan Internasional, Kedokteran Gigi",
    competitiveness: "1 : 30 (Ketat)",
    ranking: "Peringkat #8 Nasional • Favorit Multidisiplin",
    color: "#6b21a8",
  },
  {
    name: "Universitas Brawijaya",
    abbr: "UB",
    location: "Malang, Jawa Timur",
    imageUrl: "/images/universities/ub.jpg",
    targetScore: "680+",
    popularMajor: "Kedokteran, Ilmu Hukum, Manajemen",
    competitiveness: "1 : 32 (Ketat)",
    ranking: "Peringkat #9 Nasional • Kampus Peminat Tertinggi",
    color: "#1e3a8a",
  },
];

const SUBTESTS = [
  {
    id: "pu",
    title: "Penalaran Umum (PU)",
    category: "Tes Potensi Skolastik",
    duration: "30 Menit",
    questions: "30 Soal",
    desc: "Menguji logika deduktif, induktif, dan penalaran kuantitatif analitis pemecahan masalah.",
  },
  {
    id: "pbm",
    title: "Pemahaman Bacaan & Menulis (PBM)",
    category: "Tes Potensi Skolastik",
    duration: "25 Menit",
    questions: "20 Soal",
    desc: "Evaluasi struktur kalimat efektif SPOK, tata ejaan baku EYD V, kepaduan paragraf, dan kelogisan wacana.",
  },
  {
    id: "ppu",
    title: "Pengetahuan & Pemahaman Umum (PPU)",
    category: "Tes Potensi Skolastik",
    duration: "15 Menit",
    questions: "20 Soal",
    desc: "Menguji kosakata kontekstual, makna relasional, hiponimi, serta penalaran teks akademik multi-bidang.",
  },
  {
    id: "pk",
    title: "Pengetahuan Kuantitatif (PK)",
    category: "Tes Potensi Skolastik",
    duration: "20 Menit",
    questions: "15 Soal",
    desc: "Matematika dasar terstandar: aljabar, geometri analitik, fungsi kuadrat, dan teori bilangan KaTeX.",
  },
  {
    id: "lbi",
    title: "Literasi dalam Bahasa Indonesia",
    category: "Tes Literasi",
    duration: "45 Menit",
    questions: "30 Soal",
    desc: "Analisis kritis wacana sains, opini publik, teks narasi sastra, dan sintesis perbandingan teks.",
  },
  {
    id: "lbe",
    title: "Literasi dalam Bahasa Inggris",
    category: "Tes Literasi",
    duration: "30 Menit",
    questions: "20 Soal",
    desc: "Critical reading comprehension: main idea, tone & attitude, author purpose, dan inferensi saintifik.",
  },
  {
    id: "pm",
    title: "Penalaran Matematika (PM)",
    category: "Tes Penalaran",
    duration: "45 Menit",
    questions: "20 Soal",
    desc: "Pemodelan matematika terapan kontekstual, optimasi aljabar, statistika inferensial, dan kalkulasi logis.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col bg-white">
      {/* FTUI STYLE HERO SECTION */}
      <section className="relative bg-[#002b49] text-white overflow-hidden py-16 lg:py-24 border-b-4 border-[#f4b41a]">
        {/* Subtle Architectural Texture Overlay */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 border border-[#f4b41a]/40 bg-[#001f35] px-3.5 py-1.5 rounded text-xs font-bold tracking-wider text-[#f4b41a]">
                <ShieldCheck className="h-4 w-4" />
                <span>STANDAR EVALUASI AKADEMIK BPPP SNPMB 2026</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Pusat Pembelajaran & Evaluasi Mandiri{" "}
                <span className="text-[#f4b41a] block sm:inline">
                  SNBT UTBK Indonesia
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl font-normal">
                Sistem terintegrasi untuk menguasai <strong>7 Subtes Resmi</strong> dengan kurasi materi akademik, bank soal HOTS berstandar nasional dengan notasi matematis KaTeX, simulasi ruang ujian CBT berwaktu ketat, serta pembimbing nalar sokratik.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded bg-[#f4b41a] px-6 py-3.5 text-sm font-bold text-[#002b49] shadow hover:bg-[#e5a408] transition-colors"
                >
                  <span>Buka Dashboard Akademik</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/tryout"
                  className="inline-flex items-center gap-2 rounded border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors backdrop-blur-xs"
                >
                  <Trophy className="h-4 w-4 text-[#f4b41a]" />
                  <span>Simulasi Ujian CBT</span>
                </Link>

                <Link
                  href="/materi"
                  className="inline-flex items-center gap-2 rounded border border-slate-400/30 px-5 py-3.5 text-sm font-semibold text-slate-200 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Kurikulum 7 Subtes</span>
                </Link>
              </div>

              {/* Institutional Metric Strip */}
              <div className="pt-6 border-t border-slate-700/80 grid grid-cols-2 sm:grid-cols-4 gap-6 text-slate-300 text-xs">
                <div>
                  <span className="text-2xl font-black text-white font-mono block">7</span>
                  <span className="text-slate-400">Subtes Resmi Standar BPPP</span>
                </div>
                <div>
                  <span className="text-2xl font-black text-[#f4b41a] font-mono block">200–1000</span>
                  <span className="text-slate-400">Skala Penilaian Model IRT</span>
                </div>
                <div>
                  <span className="text-2xl font-black text-white font-mono block">10 PTN</span>
                  <span className="text-slate-400">Database Passing Grade</span>
                </div>
                <div>
                  <span className="text-2xl font-black text-[#f4b41a] font-mono block">100%</span>
                  <span className="text-slate-400">Notasi Matematis KaTeX</span>
                </div>
              </div>
            </div>

            {/* Right Hero Card: Institutional Bulletin */}
            <div className="lg:col-span-4">
              <div className="academic-card rounded-lg p-6 text-slate-800 shadow-xl border-t-4 border-[#f4b41a]">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <span className="text-xs font-bold text-[#002b49] uppercase tracking-wider">
                    Informasi Seleksi PTN
                  </span>
                  <span className="rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                    Aktif
                  </span>
                </div>

                <div className="mt-4 space-y-3.5 text-xs">
                  <div className="p-3 bg-slate-50 rounded border border-slate-200">
                    <p className="font-bold text-[#002b49] text-sm">
                      Target Passing Grade Tertinggi
                    </p>
                    <p className="text-slate-600 mt-1">
                      Pendidikan Dokter UI: <strong>755</strong> • STEI ITB: <strong>748</strong>
                    </p>
                  </div>

                  <div className="space-y-2 text-slate-600">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#002b49] shrink-0 mt-0.5" />
                      <span>Pelaksanaan ujian memakai pembagian waktu ketat per subtes.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#002b49] shrink-0 mt-0.5" />
                      <span>Penilaian menggunakan pembobotan tingkat kesulitan soal (IRT).</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-200">
                    <Link
                      href="/bank-soal"
                      className="w-full flex items-center justify-center gap-2 rounded bg-[#002b49] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#001f35] transition-colors"
                    >
                      <span>Uji Kompetensi Soal HOTS</span>
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TOP PTN SHOWCASE SECTION (FTUI DIRECTORY STYLE) */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-4 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#002b49] bg-slate-200/80 px-2.5 py-1 rounded">
                  DIREKTORI UNIVERSITAS UNGGULAN
                </span>
              </div>
              <h2 className="mt-2 text-2xl sm:text-3xl font-serif font-black text-slate-900 tracking-tight">
                Standar Ambang Batas Masuk PTN Favorit
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Data passing grade skor IRT dan rasio ketatnya persaingan program studi pilihan di Indonesia.
              </p>
            </div>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#002b49] hover:text-[#f4b41a] transition-colors uppercase tracking-wider"
            >
              <span>Simulasi Lengkap di Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Grid of University Directory Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOP_PTN.map((ptn) => (
              <div
                key={ptn.abbr}
                className="academic-card rounded-lg overflow-hidden flex flex-col justify-between"
              >
                {/* Real Campus Photography */}
                <div className="relative h-48 w-full overflow-hidden bg-[#001728]">
                  <img
                    src={ptn.imageUrl}
                    alt={ptn.name}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001728] via-[#001728]/40 to-transparent" />

                  {/* Badges on Photo */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="rounded bg-[#002b49]/90 border border-white/20 px-2.5 py-0.5 text-[10px] font-bold text-[#f4b41a]">
                      {ptn.ranking}
                    </span>
                    <span className="rounded bg-white/90 px-2 py-0.5 text-[10px] font-bold text-slate-800">
                      Akreditasi Unggul
                    </span>
                  </div>

                  {/* University Name Header Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-end gap-2.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#002b49] border-2 border-[#f4b41a] text-white font-serif font-black text-sm">
                      {ptn.abbr}
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-white text-base leading-tight">
                        {ptn.name}
                      </h3>
                      <p className="text-[11px] text-slate-300 font-medium">📍 {ptn.location}</p>
                    </div>
                  </div>
                </div>

                {/* Directory Content */}
                <div className="p-5 flex-1 flex flex-col justify-between text-xs space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between p-2 rounded bg-slate-50 border border-slate-200">
                      <span className="text-slate-600 font-medium">Passing Grade Aman (IRT):</span>
                      <span className="font-mono font-black text-[#002b49] text-sm bg-white px-2 py-0.5 rounded border border-slate-300">
                        {ptn.targetScore}
                      </span>
                    </div>

                    <div className="flex items-center justify-between px-1">
                      <span className="text-slate-500">Keketatan Seleksi:</span>
                      <span className="font-bold text-slate-800">{ptn.competitiveness}</span>
                    </div>

                    <div className="pt-1">
                      <span className="text-slate-500 block mb-1">Program Studi Favorit:</span>
                      <p className="font-semibold text-slate-800 bg-slate-100/60 p-2 rounded border border-slate-200 leading-relaxed">
                        {ptn.popularMajor}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-200">
                    <Link
                      href={`/dashboard?ptn=${ptn.abbr}`}
                      className="w-full flex items-center justify-center gap-1.5 py-2 text-xs font-bold text-[#002b49] hover:bg-[#002b49] hover:text-white rounded border border-[#002b49] transition-colors"
                    >
                      <span>Tetapkan Sebagai Target Belajar</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7 SUBTESTS SECTION (ACADEMIC CURRICULUM STYLE) */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 pb-4 border-b border-slate-200">
            <span className="text-xs font-bold uppercase tracking-wider text-[#002b49] bg-slate-100 px-2.5 py-1 rounded">
              KURIKULUM RESMI
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-serif font-black text-slate-900 tracking-tight">
              Struktur 7 Subtes Ujian Tulis Berbasis Komputer
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Pelajari rincian alokasi waktu, jumlah soal, dan kompetensi penalaran yang diujikan dalam SNBT UTBK.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SUBTESTS.map((subtest) => (
              <div
                key={subtest.id}
                className="academic-card rounded-lg p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      {subtest.category}
                    </span>
                    <span className="text-[11px] font-mono font-bold text-[#002b49] bg-slate-100 px-2 py-0.5 rounded">
                      {subtest.duration} • {subtest.questions}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-serif font-bold text-[#002b49]">
                    {subtest.title}
                  </h3>

                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    {subtest.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <Link
                    href={`/materi/${subtest.id}`}
                    className="font-bold text-[#002b49] hover:text-[#f4b41a] transition-colors"
                  >
                    Buka Modul Materi &rarr;
                  </Link>
                  <Link
                    href={`/bank-soal?subtest=${subtest.id.toUpperCase()}`}
                    className="text-slate-500 hover:text-slate-800 font-medium"
                  >
                    Latihan Soal
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACADEMIC CONSULTATION / ASSISTANT SECTION */}
      <section className="py-14 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-slate-300 bg-white p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-l-4 border-l-[#f4b41a]">
            <div className="lg:col-span-8 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#002b49] bg-slate-100 px-2.5 py-1 rounded">
                BIMBINGAN NALAR PEDAGOGIS
              </span>
              <h2 className="text-2xl font-serif font-bold text-slate-900">
                Pusat Asistensi Akademik & Penalaran Sokratik
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Menghadapi soal HOTS membutuhkan logika konseptual, bukan sekadar hafalan. Gunakan Asistensi Penalaran untuk membedah petunjuk berpikir bertahap, formula kilat matematika KaTeX, dan struktur wacana teks kritis tanpa langsung membocorkan huruf jawaban.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link
                href="/ai-instinct"
                className="inline-flex items-center justify-center gap-2 rounded bg-[#002b49] px-5 py-3 text-sm font-bold text-white hover:bg-[#001f35] transition-colors"
              >
                <Brain className="h-4 w-4 text-[#f4b41a]" />
                <span>Konsultasi Soal Sulit</span>
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 rounded border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <span>Evaluasi Skor Saya</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
