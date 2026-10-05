import React from "react";
import Link from "next/link";
import {
  GraduationCap,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Trophy,
  BrainCircuit,
  Timer,
  BarChart3,
  BookOpen,
  Award,
  Zap,
  Target,
  ChevronRight,
  ShieldCheck,
  Compass,
} from "lucide-react";

const TOP_PTN = [
  {
    name: "Universitas Indonesia",
    abbr: "UI",
    location: "Depok, Jawa Barat",
    color: "from-amber-400 to-yellow-500",
    badgeBg: "bg-amber-100 text-amber-900 border-amber-300",
    targetScore: "725+",
    popularMajor: "Kedokteran, Ilmu Komputer, Hukum",
    competitiveness: "Sangat Ketat (1:45)",
    logoInitials: "UI",
  },
  {
    name: "Institut Teknologi Bandung",
    abbr: "ITB",
    location: "Bandung, Jawa Barat",
    color: "from-blue-600 to-indigo-700",
    badgeBg: "bg-blue-100 text-blue-900 border-blue-300",
    targetScore: "740+",
    popularMajor: "STEI, FTI, SBM, FTTM",
    competitiveness: "Sangat Ketat (1:48)",
    logoInitials: "ITB",
  },
  {
    name: "Universitas Gadjah Mada",
    abbr: "UGM",
    location: "Sleman, D.I. Yogyakarta",
    color: "from-emerald-600 to-teal-700",
    badgeBg: "bg-emerald-100 text-emerald-900 border-emerald-300",
    targetScore: "715+",
    popularMajor: "Kedokteran, Psikologi, Teknik Sipil",
    competitiveness: "Sangat Ketat (1:42)",
    logoInitials: "UGM",
  },
  {
    name: "Universitas Airlangga",
    abbr: "UNAIR",
    location: "Surabaya, Jawa Timur",
    color: "from-yellow-500 to-amber-600",
    badgeBg: "bg-amber-100 text-amber-900 border-amber-300",
    targetScore: "695+",
    popularMajor: "Kedokteran, Farmasi, Manajemen",
    competitiveness: "Ketat (1:35)",
    logoInitials: "UNAIR",
  },
  {
    name: "Institut Teknologi Sepuluh Nopember",
    abbr: "ITS",
    location: "Surabaya, Jawa Timur",
    color: "from-cyan-600 to-blue-700",
    badgeBg: "bg-cyan-100 text-cyan-900 border-cyan-300",
    targetScore: "690+",
    popularMajor: "Teknik Informatika, Sistem Informasi",
    competitiveness: "Ketat (1:32)",
    logoInitials: "ITS",
  },
  {
    name: "Universitas Padjadjaran",
    abbr: "UNPAD",
    location: "Jatinangor, Jawa Barat",
    color: "from-purple-600 to-indigo-700",
    badgeBg: "bg-purple-100 text-purple-900 border-purple-300",
    targetScore: "680+",
    popularMajor: "Hubungan Internasional, Kedokteran Gigi",
    competitiveness: "Ketat (1:30)",
    logoInitials: "UNPAD",
  },
];

const SUBTESTS = [
  {
    id: "pu",
    title: "Penalaran Umum (PU)",
    category: "Tes Potensi Skolastik",
    duration: "30 Menit",
    questions: "30 Soal",
    desc: "Penalaran induktif, deduktif, dan kuantitatif untuk menguji kemampuan berpikir logis dan pemecahan masalah.",
    badgeColor: "bg-blue-100 text-blue-700 border-blue-200",
    accentBorder: "border-blue-500",
  },
  {
    id: "pbm",
    title: "Pemahaman Bacaan & Menulis (PBM)",
    category: "Tes Potensi Skolastik",
    duration: "25 Menit",
    questions: "20 Soal",
    desc: "Pemahaman teks, ide pokok, kalimat efektif, konjungsi, ejaan baku (PUEBI), dan kelogisan wacana.",
    badgeColor: "bg-indigo-100 text-indigo-700 border-indigo-200",
    accentBorder: "border-indigo-500",
  },
  {
    id: "ppu",
    title: "Pengetahuan & Pemahaman Umum (PPU)",
    category: "Tes Potensi Skolastik",
    duration: "15 Menit",
    questions: "20 Soal",
    desc: "Makna kata kontekstual, sinonim-antonim, hubungan antar paragraf, dan fungsi ungkapan bahasa.",
    badgeColor: "bg-violet-100 text-violet-700 border-violet-200",
    accentBorder: "border-violet-500",
  },
  {
    id: "pk",
    title: "Pengetahuan Kuantitatif (PK)",
    category: "Tes Potensi Skolastik",
    duration: "20 Menit",
    questions: "15 Soal",
    desc: "Aritmatika, aljabar, geometri, fungsi, serta interpretasi hubungan kecukupan data (P vs Q dan 1 & 2).",
    badgeColor: "bg-amber-100 text-amber-700 border-amber-200",
    accentBorder: "border-amber-500",
  },
  {
    id: "lit-indo",
    title: "Literasi Bhs Indonesia",
    category: "Tes Literasi",
    duration: "45 Menit",
    questions: "30 Soal",
    desc: "Analisis teks saintifik, opini, naratif, inferensi makna tersirat, dan evaluasi argumen berbasis bukti.",
    badgeColor: "bg-emerald-100 text-emerald-700 border-emerald-200",
    accentBorder: "border-emerald-500",
  },
  {
    id: "lit-ing",
    title: "Literasi Bhs Inggris",
    category: "Tes Literasi",
    duration: "30 Menit",
    questions: "20 Soal",
    desc: "Reading comprehension level tinggi: author's attitude, main purpose, contextual vocabulary, and synthesizing ideas.",
    badgeColor: "bg-teal-100 text-teal-700 border-teal-200",
    accentBorder: "border-teal-500",
  },
  {
    id: "pm",
    title: "Penalaran Matematika (PM)",
    category: "Tes Penalaran",
    duration: "45 Menit",
    questions: "20 Soal",
    desc: "Pemodelan matematis kasus nyata kontekstual, optimasi, statistika terapan, dan kalkulasi logis multi-langkah.",
    badgeColor: "bg-rose-100 text-rose-700 border-rose-200",
    accentBorder: "border-rose-500",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col gap-16 md:gap-24 pb-20">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-8 pb-16 lg:pt-16 lg:pb-24">
        {/* Ambient background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-blue-400/20 via-indigo-300/20 to-violet-400/20 blur-3xl -z-10 pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/80 px-3.5 py-1.5 text-xs font-semibold text-blue-700 shadow-xs mb-6 backdrop-blur-xs">
                <Sparkles className="h-4 w-4 text-blue-600" />
                <span>Format Baru SNBT 2025 • Berbasis IRT & HOTS</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
                Tembus PTN Impian dengan Persiapan{" "}
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  UTBK Terakurat
                </span>
              </h1>

              <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-2xl">
                Kuasai materi lengkap <strong>7 Subtes Resmi</strong>, ribuan bank soal dengan pembahasan mendalam dan KaTeX, simulasi tryout berwaktu real-time, serta asistensi pintar <strong>AI Instinct</strong> untuk membedah soal sulit dalam hitungan detik.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-500/25 hover:bg-blue-700 hover:shadow-blue-500/35 hover:-translate-y-0.5 transition-all"
                >
                  <span>Mulai Belajar di Dashboard</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/tryout"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-base font-semibold text-slate-700 shadow-xs hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300 transition-all"
                >
                  <Trophy className="h-4 w-4 text-amber-500" />
                  <span>Simulasi Try Out</span>
                </Link>

                <Link
                  href="/ai-instinct"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-50 to-indigo-50 border border-violet-200 px-5 py-3.5 text-base font-semibold text-violet-700 hover:bg-violet-100/60 transition-all"
                >
                  <BrainCircuit className="h-4 w-4 text-violet-600" />
                  <span>Tanya AI Instinct</span>
                </Link>
              </div>

              {/* Trust metric highlights */}
              <div className="mt-10 pt-8 border-t border-slate-200/80 grid grid-cols-3 gap-6 w-full max-w-xl">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    25.000+
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">
                    Siswa Lolos PTN
                  </p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-blue-600">
                    +145 Poin
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">
                    Rata-rata Kenaikan Skor
                  </p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-emerald-600">
                    99.4%
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">
                    Akurasi Standar IRT
                  </p>
                </div>
              </div>
            </div>

            {/* Right Hero Visual: Student Achievement Preview Widget */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xl shadow-blue-500/10">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-bold text-base shadow-sm">
                      RM
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-slate-900">
                        Rahman Maulana
                      </h2>
                      <p className="text-xs text-slate-500">
                        Target: FK Universitas Indonesia
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
                    Peluang: 87%
                  </span>
                </div>

                {/* Score Benchmark */}
                <div className="mt-5 space-y-4">
                  <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                    <div className="flex justify-between text-xs font-medium text-slate-500 mb-1">
                      <span>Skor Prediksi Sekarang</span>
                      <span className="font-bold text-blue-600 text-sm">685 / 800</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full transition-all duration-1000"
                        style={{ width: "85.6%" }}
                      />
                    </div>
                    <div className="mt-2 flex justify-between text-[11px] text-slate-400">
                      <span>Baseline: 450</span>
                      <span className="font-semibold text-slate-700">Target UI: 730</span>
                    </div>
                  </div>

                  {/* Subtest Snapshot List */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Performa 3 Subtes Terakhir
                    </p>
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-blue-50/50 text-xs">
                      <span className="font-medium text-slate-700">Penalaran Umum (PU)</span>
                      <span className="font-bold text-blue-700">720 • Sangat Siap</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-emerald-50/50 text-xs">
                      <span className="font-medium text-slate-700">Pengetahuan Kuantitatif (PK)</span>
                      <span className="font-bold text-emerald-700">745 • Sempurna</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-amber-50/50 text-xs">
                      <span className="font-medium text-slate-700">Literasi Bhs Inggris</span>
                      <span className="font-bold text-amber-700">620 • Perlu Latihan</span>
                    </div>
                  </div>

                  {/* AI Suggestion Bubble */}
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-gradient-to-r from-violet-50 to-indigo-50 border border-violet-200/70 text-xs text-violet-900">
                    <Sparkles className="h-4 w-4 text-violet-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">Rekomendasi AI Instinct:</span>{" "}
                      Tingkatkan 15 soal sinonim & author attitude pada Literasi Inggris untuk mengamankan skor aman FK UI.
                    </div>
                  </div>

                  <Link
                    href="/dashboard"
                    className="block w-full py-2.5 text-center text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                  >
                    Buka Dashboard Lengkap &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TOP PTN SHOWCASE SECTION */}
      <section className="bg-slate-100/70 py-16 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
              Pilihan Kampus Unggulan
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Kuasai Passing Grade PTN Paling Favorit
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Pelajari estimasi skor IRT aman dan tingkat persaingan untuk mengunci kursi impianmu di seleksi nasional.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOP_PTN.map((ptn) => (
              <div
                key={ptn.abbr}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${ptn.color} text-white font-extrabold text-base shadow-sm`}
                      >
                        {ptn.logoInitials}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                          {ptn.name}
                        </h3>
                        <p className="text-xs text-slate-500">{ptn.location}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Target Skor Aman IRT:</span>
                      <span className="font-extrabold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                        {ptn.targetScore}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Tingkat Persaingan:</span>
                      <span className="font-semibold text-slate-700">
                        {ptn.competitiveness}
                      </span>
                    </div>
                    <div className="pt-1">
                      <span className="text-slate-500 block mb-1">
                        Jurusan Favorit:
                      </span>
                      <span className="text-slate-800 font-medium bg-slate-50 p-2 rounded block border border-slate-100">
                        {ptn.popularMajor}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <Link
                    href={`/dashboard?ptn=${ptn.abbr}`}
                    className="flex items-center justify-between text-xs font-bold text-blue-600 group-hover:text-blue-700"
                  >
                    <span>Simulasikan Peluang Lolos</span>
                    <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7 SUBTES BREAKDOWN SECTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
            Kurikulum BPPP Kemdikbud
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Bedah Tuntas 7 Subtes Resmi UTBK SNBT
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Materi terstruktur dari konsep dasar hingga soal HOTS berbobot tinggi. Tiap subtes dirancang khusus dengan waktu pengerjaan autentik.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SUBTESTS.map((sub, index) => (
            <div
              key={sub.id}
              className={`flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-sm hover:shadow-lg transition-all duration-200 border-l-4 ${sub.accentBorder}`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${sub.badgeColor}`}
                  >
                    {sub.category}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    Subtes 0{index + 1}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900">{sub.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {sub.desc}
                </p>

                <div className="mt-4 flex items-center gap-4 text-xs font-medium text-slate-500 pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <Timer className="h-4 w-4 text-slate-400" />
                    <span>{sub.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4 text-slate-400" />
                    <span>{sub.questions}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-3 flex items-center justify-between">
                <Link
                  href={`/materi?subtest=${sub.id}`}
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                  <span>Pelajari Materi</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/bank-soal?subtest=${sub.id}`}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                >
                  Latihan Soal &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE SNBT JUARA */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-950 text-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-900/50 border border-blue-700/60 px-3 py-1 rounded-full">
              Keunggulan Platform
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Kenapa Belajar Bersama SNBT Juara?
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Dibangun dengan metodologi pemeringkatan mutakhir dan kecerdasan buatan untuk memaksimalkan peluang lolos seleksi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="rounded-2xl bg-slate-800/80 p-6 border border-slate-700">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20 text-blue-400 mb-5 border border-blue-500/30">
                <BarChart3 className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                Simulasi IRT Asli
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Skor tidak dihitung dari jumlah benar saja, melainkan tingkat kesulitan butir soal seperti algoritma BPPP asli.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-800/80 p-6 border border-slate-700">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/20 text-violet-400 mb-5 border border-violet-500/30">
                <BrainCircuit className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                AI Instinct 24/7
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Mentor AI personal yang siap menjelaskan konsep penalaran matematika, trik eliminasi, dan rumus cepat kapan pun kamu butuh.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-800/80 p-6 border border-slate-700">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 mb-5 border border-amber-500/30">
                <Timer className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                Try Out Autentik
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Sistem timer per subtes ketat, navigasi soal resmi, dan pencegah distraksi untuk melatih mental ujian sesungguhnya.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-800/80 p-6 border border-slate-700">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 mb-5 border border-emerald-500/30">
                <Trophy className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                Kalkulator Peluang PTN
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Bandingkan nilaimu secara langsung dengan passing grade historis ribuan program studi di seluruh Indonesia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-600 to-violet-700 p-8 sm:p-12 lg:p-16 text-white text-center shadow-2xl">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 rounded-full bg-white/10 blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 rounded-full bg-indigo-500/20 blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-md px-3.5 py-1 text-xs font-semibold text-white mb-6 border border-white/20">
              <Zap className="h-4 w-4 text-amber-300" />
              Persiapan Cepat, Hasil Maksimal
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              Siap Memulai Perjalanan Menuju Kampus Impian?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-blue-100">
              Bergabung bersama ribuan calon mahasiswa lainnya. Coba simulasi tryout gratis dan ketahui estimasi skormu sekarang.
            </p>

            <div className="mt-8 flex flex-wrap justify-center items-center gap-4">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-base font-bold text-blue-700 shadow-xl hover:bg-slate-50 transition-all hover:scale-105"
              >
                <span>Buka Dashboard Siswa</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tryout"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/30 px-6 py-4 text-base font-semibold text-white hover:bg-white/20 transition-all"
              >
                <Trophy className="h-4 w-4 text-amber-300" />
                <span>Uji Coba Gratis</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
