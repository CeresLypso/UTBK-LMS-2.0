"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Flame,
  Clock,
  Target,
  Trophy,
  TrendingUp,
  Sparkles,
  BookOpen,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  BarChart,
  Calendar,
  Compass,
  GraduationCap,
  ChevronRight,
  BrainCircuit,
  Award,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface PTNTarget {
  id: string;
  name: string;
  abbr: string;
  major: string;
  passingScore: number;
  competitiveness: string;
  color: string;
  imageUrl: string;
  location: string;
  ranking: string;
  tag: string;
}

const PTN_OPTIONS: PTNTarget[] = [
  {
    id: "ui-fk",
    name: "Universitas Indonesia",
    abbr: "UI",
    major: "Pendidikan Dokter",
    passingScore: 755,
    competitiveness: "1 : 52 (Sangat Ketat)",
    color: "from-amber-500 to-yellow-600",
    imageUrl: "/images/universities/ui.jpg",
    location: "Depok, Jawa Barat",
    ranking: "#1 Nasional • Top 200 QS WUR",
    tag: "Jaket Kuning",
  },
  {
    id: "itb-stei",
    name: "Institut Teknologi Bandung",
    abbr: "ITB",
    major: "STEI - Komputasi (Informatika)",
    passingScore: 748,
    competitiveness: "1 : 48 (Sangat Ketat)",
    color: "from-blue-600 to-indigo-700",
    imageUrl: "/images/universities/itb.jpg",
    location: "Bandung, Jawa Barat",
    ranking: "#2 Nasional • Top Engineering",
    tag: "Kampus Ganesha",
  },
  {
    id: "ugm-fk",
    name: "Universitas Gadjah Mada",
    abbr: "UGM",
    major: "Kedokteran Umum",
    passingScore: 740,
    competitiveness: "1 : 45 (Sangat Ketat)",
    color: "from-emerald-600 to-teal-700",
    imageUrl: "/images/universities/ugm.jpg",
    location: "Sleman, D.I. Yogyakarta",
    ranking: "#3 Nasional • Kampus Kerakyatan",
    tag: "Bulaksumur",
  },
  {
    id: "unair-fk",
    name: "Universitas Airlangga",
    abbr: "UNAIR",
    major: "Kedokteran",
    passingScore: 720,
    competitiveness: "1 : 38 (Ketat)",
    color: "from-yellow-500 to-amber-600",
    imageUrl: "/images/universities/unair.jpg",
    location: "Surabaya, Jawa Timur",
    ranking: "#4 Nasional • Excellence with Morality",
    tag: "Ksatria Airlangga",
  },
  {
    id: "its-if",
    name: "Institut Teknologi Sepuluh Nopember",
    abbr: "ITS",
    major: "Teknik Informatika",
    passingScore: 710,
    competitiveness: "1 : 35 (Ketat)",
    color: "from-cyan-600 to-blue-700",
    imageUrl: "/images/universities/its.jpg",
    location: "Surabaya, Jawa Timur",
    ranking: "#6 Nasional • Robotika & Teknologi Terapan",
    tag: "Sepuluh Nopember",
  },
  {
    id: "ipb-ilkom",
    name: "IPB University",
    abbr: "IPB",
    major: "Ilmu Komputer",
    passingScore: 705,
    competitiveness: "1 : 34 (Ketat)",
    color: "from-emerald-600 to-green-700",
    imageUrl: "/images/universities/ipb.jpg",
    location: "Bogor, Jawa Barat",
    ranking: "#5 Nasional • Kampus Inovasi Unggul",
    tag: "Dramaga Campus",
  },
  {
    id: "undip-fh",
    name: "Universitas Diponegoro",
    abbr: "UNDIP",
    major: "Ilmu Hukum",
    passingScore: 680,
    competitiveness: "1 : 28 (Sedang)",
    color: "from-sky-600 to-indigo-600",
    imageUrl: "/images/universities/undip.jpg",
    location: "Semarang, Jawa Tengah",
    ranking: "#7 Nasional • Riset Unggul",
    tag: "Pangeran Diponegoro",
  },
  {
    id: "unpad-hi",
    name: "Universitas Padjadjaran",
    abbr: "UNPAD",
    major: "Hubungan Internasional",
    passingScore: 685,
    competitiveness: "1 : 30 (Ketat)",
    color: "from-purple-600 to-pink-600",
    imageUrl: "/images/universities/unpad.jpg",
    location: "Sumedang / Bandung, Jawa Barat",
    ranking: "#8 Nasional • Favorit Saintek & Soshum",
    tag: "Jatinangor",
  },
  {
    id: "ub-kedokteran",
    name: "Universitas Brawijaya",
    abbr: "UB",
    major: "Pendidikan Dokter",
    passingScore: 715,
    competitiveness: "1 : 36 (Ketat)",
    color: "from-blue-700 to-amber-600",
    imageUrl: "/images/universities/ub.jpg",
    location: "Malang, Jawa Timur",
    ranking: "#9 Nasional • Kampus Terbanyak Pendaftar",
    tag: "Ksatria Brawijaya",
  },
];

const SUBTEST_PROGRESS = [
  {
    id: "pu",
    title: "Penalaran Umum (PU)",
    currentScore: 720,
    completedModules: 16,
    totalModules: 20,
    status: "Sangat Siap",
    statusColor: "text-emerald-700 bg-emerald-50 border-emerald-200",
    barColor: "bg-emerald-500",
  },
  {
    id: "pk",
    title: "Pengetahuan Kuantitatif (PK)",
    currentScore: 745,
    completedModules: 18,
    totalModules: 20,
    status: "Mastered",
    statusColor: "text-blue-700 bg-blue-50 border-blue-200",
    barColor: "bg-blue-600",
  },
  {
    id: "pbm",
    title: "Pemahaman Bacaan & Menulis (PBM)",
    currentScore: 660,
    completedModules: 13,
    totalModules: 20,
    status: "Cukup Siap",
    statusColor: "text-indigo-700 bg-indigo-50 border-indigo-200",
    barColor: "bg-indigo-500",
  },
  {
    id: "ppu",
    title: "Pengetahuan & Pemahaman Umum (PPU)",
    currentScore: 675,
    completedModules: 14,
    totalModules: 20,
    status: "Siap",
    statusColor: "text-violet-700 bg-violet-50 border-violet-200",
    barColor: "bg-violet-500",
  },
  {
    id: "lit-indo",
    title: "Literasi Bahasa Indonesia",
    currentScore: 650,
    completedModules: 12,
    totalModules: 20,
    status: "Perlu Latihan",
    statusColor: "text-amber-700 bg-amber-50 border-amber-200",
    barColor: "bg-amber-500",
  },
  {
    id: "lit-ing",
    title: "Literasi Bahasa Inggris",
    currentScore: 620,
    completedModules: 10,
    totalModules: 20,
    status: "Fokus Utama",
    statusColor: "text-rose-700 bg-rose-50 border-rose-200",
    barColor: "bg-rose-500",
  },
  {
    id: "pm",
    title: "Penalaran Matematika (PM)",
    currentScore: 635,
    completedModules: 11,
    totalModules: 20,
    status: "Fokus Utama",
    statusColor: "text-rose-700 bg-rose-50 border-rose-200",
    barColor: "bg-rose-500",
  },
];

const RECENT_TRYOUTS = [
  {
    id: "to-3",
    title: "Try Out Nasional SNBT #3",
    date: "Kemarin, 14:00 WIB",
    score: 685,
    rank: 420,
    totalParticipants: 12800,
    percentile: "Top 3.2%",
    highestSubtest: "Pengetahuan Kuantitatif (745)",
    weakestSubtest: "Literasi Bhs Inggris (620)",
  },
  {
    id: "to-2",
    title: "Try Out Akbar BPPP Standar #2",
    date: "28 Sep 2025",
    score: 645,
    rank: 890,
    totalParticipants: 15200,
    percentile: "Top 5.8%",
    highestSubtest: "Penalaran Umum (710)",
    weakestSubtest: "Penalaran Matematika (590)",
  },
  {
    id: "to-1",
    title: "Diagnostic Test Awal",
    date: "15 Sep 2025",
    score: 590,
    rank: 2400,
    totalParticipants: 10500,
    percentile: "Top 22.8%",
    highestSubtest: "Penalaran Umum (630)",
    weakestSubtest: "Literasi Bhs Inggris (530)",
  },
];

export default function DashboardPage() {
  const [selectedPtnId, setSelectedPtnId] = useState<string>("ui-fk");
  const selectedPtn =
    PTN_OPTIONS.find((p) => p.id === selectedPtnId) || PTN_OPTIONS[0];

  // Current Estimated Student Score (Average across 7 subtests)
  const currentScore = 685;
  const scoreDiff = currentScore - selectedPtn.passingScore;
  const percentageToGoal = Math.min(
    100,
    Math.round((currentScore / selectedPtn.passingScore) * 100)
  );

  // UTBK Countdown State
  const [timeLeft, setTimeLeft] = useState({
    days: 42,
    hours: 14,
    minutes: 25,
    seconds: 10,
  });

  useEffect(() => {
    // Dynamic countdown ticker
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* HEADER SECTION: Welcome & UTBK Countdown */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full">
              Pusat Kendali Siswa
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="text-xs text-slate-500">
              Update Terakhir: Hari ini, 09:30 WIB
            </span>
          </div>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Semangat Pagi, Rahman! 👋
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Targetmu tinggal sedikit lagi. Mari selesaikan modul harian untuk mendongkrak skor IRT-mu!
          </p>
        </div>

        {/* UTBK Countdown Card */}
        <div className="flex items-center gap-3 bg-gradient-to-r from-slate-900 to-indigo-950 text-white px-5 py-3.5 rounded-2xl shadow-lg border border-slate-800">
          <Clock className="h-6 w-6 text-amber-400 shrink-0 animate-pulse" />
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              <span>Menuju UTBK SNBT Gelombang 1</span>
            </div>
            <div className="flex items-baseline gap-2 font-mono font-bold text-lg text-white">
              <span>{timeLeft.days}<span className="text-xs text-slate-400 font-sans">h</span></span>
              <span>:</span>
              <span>{String(timeLeft.hours).padStart(2, "0")}<span className="text-xs text-slate-400 font-sans">j</span></span>
              <span>:</span>
              <span>{String(timeLeft.minutes).padStart(2, "0")}<span className="text-xs text-slate-400 font-sans">m</span></span>
              <span>:</span>
              <span className="text-amber-400">{String(timeLeft.seconds).padStart(2, "0")}<span className="text-xs text-slate-400 font-sans">d</span></span>
            </div>
          </div>
        </div>
      </div>

      {/* QUICK HIGHLIGHT STRIP: Streak + Estimated Score + Target PTN */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Daily Streak Card */}
        <div className="rounded-2xl border border-orange-200 bg-gradient-to-br from-orange-50/70 via-white to-amber-50/50 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-700">
              Belajar Konsisten
            </span>
            <div className="flex items-center gap-1 text-xs font-bold text-orange-600 bg-orange-100 px-2 py-0.5 rounded-full">
              <Flame className="h-3.5 w-3.5 fill-orange-500 text-orange-500" />
              <span>7 Hari</span>
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">7</span>
            <span className="text-sm font-semibold text-slate-600">Hari Berturut-turut</span>
          </div>
          {/* Day of Week Tracker */}
          <div className="mt-4 flex items-center justify-between gap-1">
            {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((day, idx) => (
              <div key={day} className="flex flex-col items-center gap-1">
                <div
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold shadow-xs",
                    idx < 7
                      ? "bg-orange-500 text-white"
                      : "bg-slate-100 text-slate-400"
                  )}
                >
                  ✓
                </div>
                <span className="text-[10px] text-slate-500 font-medium">{day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Estimated Score Summary */}
        <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50/70 via-white to-indigo-50/50 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Skor Prediksi Saat Ini
            </span>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full">
              +40 Poin (TO Terakhir)
            </span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black text-blue-700">{currentScore}</span>
            <span className="text-sm font-semibold text-slate-500">/ 800 IRT Skala</span>
          </div>
          <p className="mt-2 text-xs text-slate-600 leading-relaxed">
            Berdasarkan komposit 7 subtes terkini. Peringkat kamu berada di <strong>Top 3.2%</strong> nasional.
          </p>
        </div>

        {/* Selected PTN Status Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Peluang Lolos
              </span>
              <span
                className={cn(
                  "text-xs font-bold px-2 py-0.5 rounded-full",
                  scoreDiff >= 0
                    ? "bg-emerald-100 text-emerald-700"
                    : scoreDiff >= -50
                    ? "bg-amber-100 text-amber-700"
                    : "bg-rose-100 text-rose-700"
                )}
              >
                {scoreDiff >= 0
                  ? "Sangat Tinggi (92%)"
                  : scoreDiff >= -70
                  ? "Peluang Terbuka (74%)"
                  : "Perlu Peningkatan"}
              </span>
            </div>
            <div className="mt-3">
              <h3 className="text-lg font-bold text-slate-900 truncate">
                {selectedPtn.abbr} - {selectedPtn.major}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Passing Grade Aman: <strong>{selectedPtn.passingScore}</strong>
              </p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">Keketatan: {selectedPtn.competitiveness}</span>
            <span className="font-bold text-blue-600">
              Gap: {scoreDiff >= 0 ? `+${scoreDiff}` : `${scoreDiff}`}
            </span>
          </div>
        </div>
      </div>

      {/* TOP PTN INTERACTIVE SHOWCASE GALLERY */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
                Universitas Top di Indonesia
              </span>
            </div>
            <h2 className="mt-2 text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Galeri Kampus & Target Impianmu
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Pilih universitas target di bawah untuk mensimulasikan ambang batas lolos dan kesiapan skormu.
            </p>
          </div>
          <div className="text-xs text-slate-600 bg-slate-100 px-3.5 py-2 rounded-xl font-medium border border-slate-200 self-start sm:self-auto">
            🎯 Target Aktif: <strong className="text-blue-700 font-bold">{selectedPtn.name} ({selectedPtn.abbr})</strong>
          </div>
        </div>

        {/* Responsive Grid of University Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PTN_OPTIONS.map((ptn) => {
            const isSelected = ptn.id === selectedPtnId;
            return (
              <div
                key={ptn.id}
                onClick={() => setSelectedPtnId(ptn.id)}
                className={cn(
                  "group relative cursor-pointer overflow-hidden rounded-2xl border bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
                  isSelected
                    ? "border-blue-600 ring-4 ring-blue-500/20 shadow-md"
                    : "border-slate-200/90 hover:border-blue-300"
                )}
              >
                {/* Real Campus Photo Container */}
                <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                  <img
                    src={ptn.imageUrl}
                    alt={ptn.name}
                    className="h-full w-full object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-110 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                  
                  {/* Top Badges */}
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                    <span className="rounded-full bg-slate-900/80 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-bold text-amber-300 border border-amber-400/30 shadow-xs">
                      ★ {ptn.ranking}
                    </span>
                    {isSelected && (
                      <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-[10px] font-black text-white shadow-md">
                        ✓ Target Aktif
                      </span>
                    )}
                  </div>

                  {/* Campus Name Overlay */}
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-end justify-between">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={cn(
                          "flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br text-white font-black text-xs shadow-md ring-2 ring-white/90",
                          ptn.color
                        )}
                      >
                        {ptn.abbr}
                      </div>
                      <div>
                        <h3 className="font-extrabold text-white text-sm leading-tight drop-shadow-md">
                          {ptn.name}
                        </h3>
                        <p className="text-[10px] text-slate-200 font-medium mt-0.5">📍 {ptn.location}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Jurusan Favorit:</span>
                    <span className="font-bold text-slate-800 text-right truncate max-w-[170px]">
                      {ptn.major}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                    <span className="text-slate-500 font-medium">Passing Grade Aman:</span>
                    <span className="font-black text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200">
                      {ptn.passingScore}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] pt-1">
                    <span className="text-slate-400">Keketatan: {ptn.competitiveness}</span>
                    <span className={cn("font-bold", isSelected ? "text-blue-600" : "text-slate-500 group-hover:text-blue-600")}>
                      {isSelected ? "Sedang Dipilih" : "Pilih Kampus Ini &rarr;"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* TARGET PTN SELECTOR & DETAILED PROGRESS BAR */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm space-y-6">
        {/* Selected Campus Hero Banner */}
        <div className="relative h-40 w-full rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-slate-900">
          <img
            src={selectedPtn.imageUrl}
            alt={selectedPtn.name}
            className="h-full w-full object-cover opacity-90 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/70 to-transparent" />
          <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-between text-white">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-xs font-bold text-amber-300 border border-white/20">
                ★ {selectedPtn.ranking}
              </span>
              <span className="text-xs text-slate-200 font-semibold bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full">
                📍 {selectedPtn.location}
              </span>
            </div>
            <div>
              <span className="text-xs font-semibold text-blue-300 uppercase tracking-wider">
                Target Kampus Utama Kamu:
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white drop-shadow-md">
                {selectedPtn.name} ({selectedPtn.abbr})
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 font-medium mt-0.5">
                Program Studi: <strong>{selectedPtn.major}</strong> • Passing Grade Target: <strong className="text-amber-300">{selectedPtn.passingScore}</strong>
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-blue-600" />
              <h2 className="text-lg font-bold text-slate-900">
                Simulator Ambang Batas Kelolosan
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Bandingkan skor prediksimu dengan passing grade resmi jurusan pilihan.
            </p>
          </div>

          {/* PTN Dropdown Selector */}
          <div className="flex items-center gap-2">
            <label htmlFor="ptn-select" className="text-xs font-semibold text-slate-600 whitespace-nowrap">
              Ganti Cepat:
            </label>
            <select
              id="ptn-select"
              value={selectedPtnId}
              onChange={(e) => setSelectedPtnId(e.target.value)}
              className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
            >
              {PTN_OPTIONS.map((ptn) => (
                <option key={ptn.id} value={ptn.id}>
                  {ptn.abbr} - {ptn.major} (Min. {ptn.passingScore})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Progress Bar Visualization */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-2">
            <div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Perbandingan Skor
              </span>
              <div className="flex items-baseline gap-3 mt-1">
                <span className="text-3xl font-extrabold text-blue-600">
                  {currentScore}
                </span>
                <span className="text-slate-400 font-medium text-lg">/</span>
                <span className="text-2xl font-bold text-slate-700">
                  {selectedPtn.passingScore}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  (Target {selectedPtn.abbr})
                </span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs font-medium text-slate-500">
                Kesiapan:{" "}
                <strong className="text-slate-800">{percentageToGoal}%</strong>
              </span>
              <p className="text-xs font-bold text-indigo-600">
                {scoreDiff >= 0
                  ? "Sudah Melampaui Batas Aman! Pertahankan!"
                  : `Kurang ${Math.abs(scoreDiff)} poin lagi untuk posisi aman.`}
              </p>
            </div>
          </div>

          {/* Dual Bar Graphic */}
          <div className="relative pt-2">
            <div className="h-5 w-full bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 transition-all duration-700"
                style={{ width: `${Math.min(100, (currentScore / 800) * 100)}%` }}
              />
            </div>

            {/* Target line indicator */}
            <div
              className="absolute top-0 flex flex-col items-center -translate-x-1/2 transition-all duration-700"
              style={{ left: `${Math.min(98, (selectedPtn.passingScore / 800) * 100)}%` }}
            >
              <span className="h-7 w-0.5 bg-rose-500 shadow-sm" />
              <span className="mt-1 rounded bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold text-white shadow-xs whitespace-nowrap">
                Batas {selectedPtn.abbr}: {selectedPtn.passingScore}
              </span>
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-100">
            <div className="flex items-center gap-2 text-slate-700">
              <Sparkles className="h-4 w-4 text-violet-600 shrink-0" />
              <span>
                <strong>Saran AI:</strong> Naikkan rata-rata nilai subtes <strong>Literasi Bhs Inggris (+30)</strong> dan <strong>Penalaran Matematika (+40)</strong> untuk mengunci kelolosan.
              </span>
            </div>
            <Link
              href="/ai-instinct"
              className="font-bold text-violet-600 hover:text-violet-700 hover:underline shrink-0"
            >
              Konsultasi AI Instinct &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* 7 SUBTESTS PROGRESS & QUICK RESUME CARDS */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Progres Belajar 7 Subtes UTBK
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Lanjutkan materi dan latihan soal dari bab terakhir yang kamu pelajari.
            </p>
          </div>
          <Link
            href="/materi"
            className="text-xs sm:text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            <span>Semua Materi</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SUBTEST_PROGRESS.map((item) => {
            const completionPercent = Math.round(
              (item.completedModules / item.totalModules) * 100
            );

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={cn(
                        "text-[10px] font-bold px-2 py-0.5 rounded-full border",
                        item.statusColor
                      )}
                    >
                      {item.status}
                    </span>
                    <span className="text-xs font-bold text-slate-800">
                      Skor IRT: {item.currentScore}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-sm">{item.title}</h3>

                  <div className="mt-4 space-y-1.5">
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>Progres Modul:</span>
                      <span className="font-semibold text-slate-700">
                        {item.completedModules} / {item.totalModules} Bab ({completionPercent}%)
                      </span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={cn("h-full rounded-full", item.barColor)}
                        style={{ width: `${completionPercent}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={`/materi?subtest=${item.id}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700"
                  >
                    <span>Lanjutkan Belajar</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/bank-soal?subtest=${item.id}`}
                    className="text-xs font-semibold text-slate-400 hover:text-slate-600"
                  >
                    Latihan Soal
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RECENT TRY OUT PERFORMANCE PREVIEW */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber-500" />
              <h2 className="text-lg font-bold text-slate-900">
                Riwayat & Analisis Try Out Real-time
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Hasil simulasi ujian dengan algoritma pemeringkatan IRT nasional.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/tryout"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition"
            >
              <Trophy className="h-4 w-4" />
              <span>Ikuti Try Out Baru</span>
            </Link>
          </div>
        </div>

        {/* Try Out Cards / Table */}
        <div className="space-y-4">
          {RECENT_TRYOUTS.map((to) => (
            <div
              key={to.id}
              className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 hover:bg-white hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-5"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 text-sm sm:text-base">
                    {to.title}
                  </span>
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                    Selesai
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{to.date}</span>
                  <span>•</span>
                  <span>{to.totalParticipants.toLocaleString()} Peserta Nasional</span>
                </div>

                <div className="mt-2 flex flex-wrap gap-2 text-xs">
                  <span className="rounded-md bg-emerald-50 px-2 py-1 text-emerald-700 font-medium border border-emerald-200">
                    Kekuatan: {to.highestSubtest}
                  </span>
                  <span className="rounded-md bg-rose-50 px-2 py-1 text-rose-700 font-medium border border-rose-200">
                    Kelemahan: {to.weakestSubtest}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between md:justify-end gap-6 pt-3 md:pt-0 border-t md:border-t-0 border-slate-200">
                <div className="text-right">
                  <span className="text-[11px] text-slate-400 font-medium block">
                    Peringkat Nasional
                  </span>
                  <span className="font-bold text-slate-800 text-sm">
                    #{to.rank} <span className="text-xs text-slate-500 font-normal">({to.percentile})</span>
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-[11px] text-slate-400 font-medium block">
                    Skor IRT
                  </span>
                  <span className="text-2xl font-black text-blue-600">
                    {to.score}
                  </span>
                </div>

                <Link
                  href="/tryout"
                  className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
                >
                  Lihat Rapor
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
