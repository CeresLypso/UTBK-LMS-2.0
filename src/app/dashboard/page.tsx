"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  GraduationCap,
  Target,
  Trophy,
  BookOpen,
  ArrowRight,
  Clock,
  ChevronRight,
  ShieldCheck,
  Award,
  CheckCircle2,
  FileQuestion,
  Brain,
  Compass,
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
    tag: "Kampus Depok & Salemba",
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
    ranking: "#4 Nasional • Keunggulan Medis",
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
    ranking: "#6 Nasional • Robotika & Sains Data",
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
    tag: "Widya Puraya",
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
    ranking: "#8 Nasional • Favorit Multidisiplin",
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
    statusBadge: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  {
    id: "pk",
    title: "Pengetahuan Kuantitatif (PK)",
    currentScore: 745,
    completedModules: 18,
    totalModules: 20,
    status: "Unggul",
    statusBadge: "bg-[#002b49] text-[#f4b41a] border-[#002b49]",
  },
  {
    id: "pbm",
    title: "Pemahaman Bacaan & Menulis (PBM)",
    currentScore: 660,
    completedModules: 13,
    totalModules: 20,
    status: "Cukup Siap",
    statusBadge: "bg-blue-50 text-blue-800 border-blue-200",
  },
  {
    id: "ppu",
    title: "Pengetahuan & Pemahaman Umum (PPU)",
    currentScore: 675,
    completedModules: 14,
    totalModules: 20,
    status: "Siap",
    statusBadge: "bg-blue-50 text-blue-800 border-blue-200",
  },
  {
    id: "lbi",
    title: "Literasi dalam Bahasa Indonesia",
    currentScore: 710,
    completedModules: 15,
    totalModules: 20,
    status: "Sangat Siap",
    statusBadge: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  {
    id: "lbe",
    title: "Literasi dalam Bahasa Inggris",
    currentScore: 620,
    completedModules: 10,
    totalModules: 20,
    status: "Perlu Latihan",
    statusBadge: "bg-amber-50 text-amber-800 border-amber-200",
  },
  {
    id: "pm",
    title: "Penalaran Matematika (PM)",
    currentScore: 685,
    completedModules: 14,
    totalModules: 20,
    status: "Siap",
    statusBadge: "bg-blue-50 text-blue-800 border-blue-200",
  },
];

export default function DashboardPage() {
  const [selectedPtnId, setSelectedPtnId] = useState("ui-fk");
  const [currentScore] = useState(725); // Composite IRT score
  const [timeLeft, setTimeLeft] = useState({
    days: 42,
    hours: 8,
    minutes: 15,
    seconds: 40,
  });

  const selectedPtn =
    PTN_OPTIONS.find((ptn) => ptn.id === selectedPtnId) || PTN_OPTIONS[0];

  const scoreDiff = currentScore - selectedPtn.passingScore;
  const percentageToGoal = Math.min(
    100,
    Math.round((currentScore / selectedPtn.passingScore) * 100)
  );

  // Countdown timer ticker
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8 bg-white">
      {/* INSTITUTIONAL PORTAL HEADER (FTUI STYLE) */}
      <div className="border-b border-slate-200 pb-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#002b49] bg-slate-100 border border-slate-300 px-2.5 py-0.5 rounded">
              Sistem Informasi Akademik Siswa
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="text-xs text-slate-500 font-mono">
              ID Peserta: 26-0391-0812
            </span>
          </div>
          <h1 className="mt-2 text-2xl sm:text-3xl font-serif font-black text-slate-900 tracking-tight">
            Dashboard Pembelajaran & Evaluasi SNBT
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Pemantauan kompetensi 7 subtes, kalkulasi gap skor IRT, dan target penerimaan PTN.
          </p>
        </div>

        {/* UTBK Countdown Card (FTUI Navy & Gold) */}
        <div className="flex items-center gap-4 bg-[#002b49] text-white px-5 py-3.5 rounded-lg border-2 border-[#f4b41a] shadow-sm">
          <Clock className="h-6 w-6 text-[#f4b41a] shrink-0" />
          <div>
            <div className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
              Hitung Mundur UTBK Gelombang 1
            </div>
            <div className="flex items-baseline gap-2 font-mono font-bold text-lg text-white mt-0.5">
              <span>{timeLeft.days}<span className="text-xs text-slate-400 font-sans">h</span></span>
              <span>:</span>
              <span>{String(timeLeft.hours).padStart(2, "0")}<span className="text-xs text-slate-400 font-sans">j</span></span>
              <span>:</span>
              <span>{String(timeLeft.minutes).padStart(2, "0")}<span className="text-xs text-slate-400 font-sans">m</span></span>
              <span>:</span>
              <span className="text-[#f4b41a]">{String(timeLeft.seconds).padStart(2, "0")}<span className="text-xs text-slate-400 font-sans">d</span></span>
            </div>
          </div>
        </div>
      </div>

      {/* THREE KEY METRIC BLOCKS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Metric 1: Presensi & Konsistensi Belajar */}
        <div className="academic-card rounded-lg p-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
              Presensi Belajar
            </span>
            <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-[#002b49]">
              7 Hari Aktif
            </span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black font-mono text-[#002b49]">100%</span>
            <span className="text-xs font-medium text-slate-500">Konsistensi Pekan Ini</span>
          </div>
          <div className="mt-4 grid grid-cols-7 gap-1">
            {["S", "S", "R", "K", "J", "S", "M"].map((day, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1">
                <div className="h-6 w-6 rounded bg-[#002b49] text-[#f4b41a] font-bold text-[10px] flex items-center justify-center">
                  ✓
                </div>
                <span className="text-[10px] text-slate-500 font-medium">{day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Metric 2: Skor Prediksi IRT */}
        <div className="academic-card rounded-lg p-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
              Estimasi Skor IRT
            </span>
            <span className="rounded bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
              Top 3.2% Nasional
            </span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black font-mono text-[#002b49]">{currentScore}</span>
            <span className="text-xs font-medium text-slate-500">/ 800 Skala IRT</span>
          </div>
          <p className="mt-2 text-xs text-slate-600 leading-relaxed">
            Dihitung dari akumulasi pembobotan 7 subtes pada evaluasi berkala terakhir.
          </p>
        </div>

        {/* Metric 3: Peluang Masuk PTN */}
        <div className="academic-card rounded-lg p-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
              Indikator Kelolosan
            </span>
            <span
              className={cn(
                "rounded px-2 py-0.5 text-[11px] font-bold",
                scoreDiff >= 0
                  ? "bg-emerald-100 text-emerald-800"
                  : scoreDiff >= -40
                  ? "bg-amber-100 text-amber-800"
                  : "bg-rose-100 text-rose-800"
              )}
            >
              {scoreDiff >= 0 ? "Zona Sangat Aman" : "Zona Kompetitif"}
            </span>
          </div>
          <div className="mt-3">
            <h3 className="text-base font-serif font-bold text-[#002b49] truncate">
              {selectedPtn.name}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Program Studi: <strong>{selectedPtn.major}</strong>
            </p>
          </div>
          <div className="mt-4 pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
            <span>Passing Grade: <strong>{selectedPtn.passingScore}</strong></span>
            <span className="font-bold text-[#002b49]">
              Gap: {scoreDiff >= 0 ? `+${scoreDiff}` : `${scoreDiff}`} Poin
            </span>
          </div>
        </div>
      </div>

      {/* TOP PTN SHOWCASE DIRECTORY GALLERY */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#002b49] bg-slate-100 px-2.5 py-0.5 rounded">
                DIREKTORI UNIVERSITAS UNGGULAN
              </span>
            </div>
            <h2 className="mt-1 text-xl sm:text-2xl font-serif font-black text-slate-900 tracking-tight">
              Pilih Target Perguruan Tinggi Negeri
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Klik salah satu universitas di bawah untuk mengatur target evaluasi belajar Anda secara real-time.
            </p>
          </div>
          <div className="text-xs text-slate-700 bg-slate-100 px-3.5 py-2 rounded font-medium border border-slate-200 self-start sm:self-auto">
            Target Terpilih: <strong className="text-[#002b49]">{selectedPtn.name} ({selectedPtn.abbr})</strong>
          </div>
        </div>

        {/* Grid of University Directory Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PTN_OPTIONS.map((ptn) => {
            const isSelected = ptn.id === selectedPtnId;
            return (
              <div
                key={ptn.id}
                onClick={() => setSelectedPtnId(ptn.id)}
                className={cn(
                  "academic-card rounded-lg overflow-hidden cursor-pointer transition-all",
                  isSelected
                    ? "border-2 border-[#002b49] ring-2 ring-[#f4b41a] shadow-md"
                    : "hover:border-slate-300"
                )}
              >
                {/* Real Campus Photo Container */}
                <div className="relative h-44 w-full overflow-hidden bg-[#001728]">
                  <img
                    src={ptn.imageUrl}
                    alt={ptn.name}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001728] via-[#001728]/40 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                    <span className="rounded bg-[#002b49]/90 border border-white/20 px-2 py-0.5 text-[10px] font-bold text-[#f4b41a]">
                      ★ {ptn.ranking}
                    </span>
                    {isSelected && (
                      <span className="rounded bg-[#f4b41a] px-2 py-0.5 text-[10px] font-black text-[#002b49]">
                        ✓ Target Aktif
                      </span>
                    )}
                  </div>

                  {/* Campus Name Overlay */}
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-end gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-[#002b49] border-2 border-[#f4b41a] text-white font-serif font-black text-xs">
                      {ptn.abbr}
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-white text-sm leading-tight">
                        {ptn.name}
                      </h3>
                      <p className="text-[10px] text-slate-300 font-medium">📍 {ptn.location}</p>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Program Studi:</span>
                    <span className="font-bold text-slate-800 text-right truncate max-w-[170px]">
                      {ptn.major}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                    <span className="text-slate-500 font-medium">Ambang Batas IRT:</span>
                    <span className="font-mono font-black text-[#002b49] bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                      {ptn.passingScore}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] pt-1">
                    <span className="text-slate-500">Keketatan: {ptn.competitiveness}</span>
                    <span className={cn("font-bold", isSelected ? "text-[#002b49]" : "text-slate-500")}>
                      {isSelected ? "Sedang Digunakan" : "Pilih Sebagai Target"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* TARGET BENCHMARK SIMULATOR */}
      <div className="academic-card rounded-lg p-6 sm:p-8 space-y-6">
        {/* Selected Campus Hero Banner */}
        <div className="relative h-40 w-full rounded overflow-hidden bg-[#001728] border border-slate-300">
          <img
            src={selectedPtn.imageUrl}
            alt={selectedPtn.name}
            className="h-full w-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#001f35]/95 via-[#001f35]/70 to-transparent" />
          <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">
            <div className="flex items-center justify-between">
              <span className="rounded bg-[#002b49] border border-white/20 px-3 py-1 text-xs font-bold text-[#f4b41a]">
                ★ {selectedPtn.ranking}
              </span>
              <span className="text-xs text-slate-300 font-semibold">
                📍 {selectedPtn.location}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-bold text-[#f4b41a] uppercase tracking-wider">
                Target Perguruan Tinggi Utama
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-black text-white">
                {selectedPtn.name} ({selectedPtn.abbr})
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 mt-0.5">
                Program Studi: <strong>{selectedPtn.major}</strong> • Passing Grade Minimal: <strong className="text-[#f4b41a] font-mono">{selectedPtn.passingScore}</strong>
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-[#002b49]" />
              <h2 className="text-lg font-serif font-bold text-slate-900">
                Kalkulator Ambang Batas Kelolosan
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Perbandingan skor IRT Anda dengan batas aman penerimaan resmi.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="ptn-select" className="text-xs font-bold text-slate-700 whitespace-nowrap">
              Ganti Target Cepat:
            </label>
            <select
              id="ptn-select"
              value={selectedPtnId}
              onChange={(e) => setSelectedPtnId(e.target.value)}
              className="rounded border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 focus:border-[#002b49] focus:outline-none"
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
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Komposisi Nilai
              </span>
              <div className="flex items-baseline gap-3 mt-1">
                <span className="text-3xl font-black font-mono text-[#002b49]">
                  {currentScore}
                </span>
                <span className="text-slate-400 font-medium text-lg">/</span>
                <span className="text-2xl font-bold font-mono text-slate-700">
                  {selectedPtn.passingScore}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  (Target {selectedPtn.abbr})
                </span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs font-medium text-slate-500">
                Tingkat Kesiapan: <strong className="text-slate-800">{percentageToGoal}%</strong>
              </span>
              <p className="text-xs font-bold text-[#002b49]">
                {scoreDiff >= 0
                  ? "✓ Skor Anda melampaui batas aman historis."
                  : `Kurang ${Math.abs(scoreDiff)} poin lagi untuk posisi aman.`}
              </p>
            </div>
          </div>

          {/* Metric Bar */}
          <div className="relative pt-2">
            <div className="h-4 w-full bg-slate-100 rounded overflow-hidden p-0.5 border border-slate-200">
              <div
                className="h-full rounded bg-[#002b49] transition-all duration-700"
                style={{ width: `${Math.min(100, (currentScore / 800) * 100)}%` }}
              />
            </div>
            {/* Target line indicator */}
            <div
              className="absolute top-0 flex flex-col items-center -translate-x-1/2 transition-all duration-700"
              style={{ left: `${Math.min(98, (selectedPtn.passingScore / 800) * 100)}%` }}
            >
              <span className="h-6 w-0.5 bg-[#f4b41a]" />
              <span className="mt-1 rounded bg-[#002b49] border border-[#f4b41a] px-1.5 py-0.5 text-[10px] font-mono font-bold text-[#f4b41a] whitespace-nowrap">
                Ambang Batas: {selectedPtn.passingScore}
              </span>
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs bg-slate-50 p-3.5 rounded border border-slate-200">
            <div className="text-slate-700">
              <strong className="text-[#002b49]">Rekomendasi Akademik:</strong> Prioritaskan latihan subtes <strong>Literasi Bahasa Inggris (+30 poin)</strong> dan <strong>Penalaran Matematika (+25 poin)</strong> untuk mengamankan kuota program studi ini.
            </div>
            <Link
              href="/ai-instinct"
              className="font-bold text-[#002b49] hover:text-[#f4b41a] transition-colors whitespace-nowrap"
            >
              Konsultasi Nalar &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* 7 SUBTEST PROGRESS DIRECTORY */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-200">
          <div>
            <h2 className="text-xl font-serif font-bold text-slate-900">
              Status Capaian 7 Subtes UTBK
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Pantau kemajuan materi dan estimasi penguasaan setiap bidang tes.
            </p>
          </div>
          <Link
            href="/materi"
            className="text-xs font-bold text-[#002b49] hover:text-[#f4b41a] flex items-center gap-1 uppercase tracking-wider"
          >
            <span>Semua Materi</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SUBTEST_PROGRESS.map((item) => (
            <div
              key={item.id}
              className="academic-card rounded-lg p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">
                    SUBTES #{item.id.toUpperCase()}
                  </span>
                  <span className={cn("rounded px-2 py-0.5 text-[10px] font-bold border", item.statusBadge)}>
                    {item.status}
                  </span>
                </div>

                <h3 className="mt-3 text-sm font-serif font-bold text-slate-900">
                  {item.title}
                </h3>

                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-slate-500">Estimasi Skor IRT:</span>
                  <span className="font-mono font-bold text-[#002b49] bg-slate-100 px-2 py-0.5 rounded">
                    {item.currentScore}
                  </span>
                </div>

                <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                  <span>Modul Selesai:</span>
                  <span className="font-medium">{item.completedModules} / {item.totalModules} Bab</span>
                </div>

                {/* Progress bar */}
                <div className="mt-2 h-2 w-full bg-slate-100 rounded overflow-hidden">
                  <div
                    className="h-full bg-[#002b49] rounded"
                    style={{
                      width: `${(item.completedModules / item.totalModules) * 100}%`,
                    }}
                  />
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <Link
                  href={`/materi/${item.id}`}
                  className="font-bold text-[#002b49] hover:text-[#f4b41a] transition-colors"
                >
                  Buka Modul &rarr;
                </Link>
                <Link
                  href={`/bank-soal?subtest=${item.id.toUpperCase()}`}
                  className="text-slate-500 hover:text-slate-800 font-medium"
                >
                  Latihan Soal
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
