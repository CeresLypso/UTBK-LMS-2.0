"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Clock,
  BookOpen,
  Users,
  Award,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  TrendingUp,
  Sparkles,
  ShieldAlert,
  Play,
  RotateCcw,
  BarChart3,
  Search,
  School,
  ChevronRight,
  FileText,
  SlidersHorizontal,
} from "lucide-react";
import { TRYOUT_PACKAGES, getSavedResults, PTN_BENCHMARKS } from "@/data/tryoutData";
import { TryOutPackage, ExamSubmissionResult } from "@/types/tryout";

export default function TryOutHubPage() {
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState<"all" | "full" | "tps" | "literasi">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [pastResults, setPastResults] = useState<ExamSubmissionResult[]>([]);
  const [briefingPackage, setBriefingPackage] = useState<TryOutPackage | null>(null);
  const [selectedPtnIndex, setSelectedPtnIndex] = useState(0);

  useEffect(() => {
    // Load past results from localStorage or initial mock data
    const results = getSavedResults();
    setPastResults(results);
  }, []);

  const filteredPackages = TRYOUT_PACKAGES.filter((pkg) => {
    const matchesFilter =
      selectedFilter === "all" ||
      (selectedFilter === "full" && pkg.type === "full") ||
      (selectedFilter === "tps" && pkg.type === "tps") ||
      (selectedFilter === "literasi" && pkg.type === "literasi");

    const matchesSearch =
      pkg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.tagline.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const latestResult = pastResults.length > 0 ? pastResults[0] : null;
  const bestScore = pastResults.length > 0
    ? Math.max(...pastResults.map((r) => r.overallIrtScore))
    : 0;
  const averageScore = pastResults.length > 0
    ? Math.round(pastResults.reduce((acc, curr) => acc + curr.overallIrtScore, 0) / pastResults.length)
    : 0;

  const handleStartExam = (pkg: TryOutPackage) => {
    // Save chosen target PTN in session storage for the exam session
    if (typeof window !== "undefined") {
      sessionStorage.setItem("snbt_target_ptn", JSON.stringify(PTN_BENCHMARKS[selectedPtnIndex]));
    }
    router.push(`/tryout/${pkg.id}/room`);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      {/* Hero Header Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900 text-white pt-10 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                Simulasi Ujian Standar Resmi SNPMB 2026/2027
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight mb-4">
                Try Out UTBK SNBT <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-indigo-200 to-amber-300">Berbasis Sistem IRT</span>
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6">
                Latih ketahanan mental dan kecepatan Anda dengan ruang ujian CBT autentik, pembatasan timer per subtes, pembobotan IRT skala 200–1000, serta analisis peluang kelolosan PTN impian.
              </p>
              
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#paket-tryout"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Play className="w-4 h-4 fill-white" />
                  Mulai Simulasi Sekarang
                </a>
                <a
                  href="#riwayat-tryout"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 font-semibold text-white transition-all"
                >
                  <BarChart3 className="w-4 h-4 text-blue-300" />
                  Riwayat Skor & Evaluasi
                </a>
              </div>
            </div>

            {/* Top Quick Stats Card */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full lg:max-w-md">
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between text-blue-200 mb-2">
                  <span className="text-xs font-medium uppercase tracking-wider">Total TO Diikuti</span>
                  <BookOpen className="w-4 h-4 text-blue-300" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white">
                  {pastResults.length} <span className="text-xs font-normal text-slate-300">Paket</span>
                </div>
                <p className="text-[11px] text-blue-200/80 mt-1">Konsistensi latihan mingguan</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between text-amber-200 mb-2">
                  <span className="text-xs font-medium uppercase tracking-wider">Skor IRT Tertinggi</span>
                  <Award className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-amber-300">
                  {bestScore > 0 ? bestScore : "---"}
                </div>
                <p className="text-[11px] text-amber-200/80 mt-1">Skala resmi 200–1000</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between text-emerald-200 mb-2">
                  <span className="text-xs font-medium uppercase tracking-wider">Rata-Rata IRT</span>
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-300">
                  {averageScore > 0 ? averageScore : "---"}
                </div>
                <p className="text-[11px] text-emerald-200/80 mt-1">Top ~5% simulasi nasional</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between text-indigo-200 mb-2">
                  <span className="text-xs font-medium uppercase tracking-wider">Target PTN</span>
                  <School className="w-4 h-4 text-indigo-300" />
                </div>
                <div className="text-base sm:text-lg font-bold text-white truncate" title={PTN_BENCHMARKS[selectedPtnIndex].major}>
                  {PTN_BENCHMARKS[selectedPtnIndex].major}
                </div>
                <p className="text-[11px] text-indigo-200/80 mt-1 truncate">
                  {PTN_BENCHMARKS[selectedPtnIndex].university}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        {/* Features Highlights Bar */}
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-200/80 p-4 sm:p-6 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-slate-100">
            <div className="flex items-start gap-4 pt-4 md:pt-0">
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0 text-blue-600">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Timer Per Subtes Otomatis</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Meniru batasan waktu ketat UTBK asli. Waktu habis akan mengunci dan otomatis berpindah ke subtes berikutnya.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 pt-4 md:pt-0 md:pl-6">
              <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0 text-amber-600">
                <SlidersHorizontal className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Navigasi Grid & Ragu-Ragu</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Tandai soal ragu-ragu kuning atau hijau untuk yakin. Lompat ke nomor berapa pun dengan drawer interaktif.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 pt-4 md:pt-0 md:pl-6">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0 text-emerald-600">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Analisis IRT & Radar Chart</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Pembobotan IRT 200–1000 mendalam, radar 7 subtes, serta perbandingan peluang lolos ke prodi universitas tujuan.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Section: Paket Try Out Tersedia */}
        <section id="paket-tryout" className="mb-16 scroll-mt-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
                <BookOpen className="w-4 h-4" />
                Katalog Simulasi Resmi
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Pilih Paket Try Out UTBK
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Pilih simulasi penuh 7 subtes atau latihan kilat terfokus sesuai kebutuhan persiapan Anda.
              </p>
            </div>

            {/* Filter Tabs & Search */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Cari nama try out..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-56"
                />
              </div>

              <div className="flex items-center bg-slate-200/80 p-1 rounded-xl">
                <button
                  onClick={() => setSelectedFilter("all")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    selectedFilter === "all"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Semua
                </button>
                <button
                  onClick={() => setSelectedFilter("full")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    selectedFilter === "full"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Full 7 Subtes
                </button>
                <button
                  onClick={() => setSelectedFilter("tps")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    selectedFilter === "tps"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  TPS
                </button>
                <button
                  onClick={() => setSelectedFilter("literasi")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    selectedFilter === "literasi"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Literasi & PM
                </button>
              </div>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {filteredPackages.map((pkg) => {
              const isFull = pkg.type === "full";
              return (
                <div
                  key={pkg.id}
                  className={`relative flex flex-col justify-between rounded-2xl bg-white border transition-all duration-200 hover:shadow-xl hover:-translate-y-1 ${
                    pkg.isPopular
                      ? "border-blue-300 ring-2 ring-blue-500/20 shadow-md"
                      : "border-slate-200 shadow-sm"
                  }`}
                >
                  {/* Card Header & Badges */}
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
                          {pkg.badge}
                        </span>
                        {pkg.isPopular && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
                            <Sparkles className="w-3 h-3 text-amber-500" />
                            Paling Populer
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
                        {pkg.difficulty}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {pkg.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {pkg.tagline}
                    </p>

                    {/* Meta Info Bar */}
                    <div className="grid grid-cols-3 gap-2 mt-5 py-3 px-4 rounded-xl bg-slate-50 border border-slate-100 text-center">
                      <div>
                        <div className="flex items-center justify-center gap-1 text-slate-400 text-xs mb-0.5">
                          <BookOpen className="w-3.5 h-3.5 text-blue-500" />
                          <span>Soal</span>
                        </div>
                        <span className="font-extrabold text-slate-800 text-sm">
                          {pkg.totalQuestions} Soal
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center justify-center gap-1 text-slate-400 text-xs mb-0.5">
                          <Clock className="w-3.5 h-3.5 text-amber-500" />
                          <span>Durasi</span>
                        </div>
                        <span className="font-extrabold text-slate-800 text-sm">
                          {pkg.totalDurationMinutes} Menit
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center justify-center gap-1 text-slate-400 text-xs mb-0.5">
                          <Users className="w-3.5 h-3.5 text-emerald-500" />
                          <span>Peserta</span>
                        </div>
                        <span className="font-extrabold text-slate-800 text-sm">
                          {pkg.participantsCount.toLocaleString("id-ID")}
                        </span>
                      </div>
                    </div>

                    {/* Subtests Pills */}
                    <div className="mt-5">
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">
                        Subtes yang Diujikan ({pkg.subtests.length} Subtes):
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {pkg.subtests.map((st) => (
                          <span
                            key={st.meta.id}
                            className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200/60"
                          >
                            {st.meta.name.split(" - ")[1] || st.meta.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Action */}
                  <div className="p-6 pt-0 border-t border-slate-100 flex items-center justify-between gap-4 mt-2">
                    <div className="text-xs text-slate-500 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span>Pembahasan Lengkap KaTeX</span>
                    </div>

                    <button
                      onClick={() => setBriefingPackage(pkg)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-md shadow-blue-500/20 transition-all hover:scale-105 active:scale-95"
                    >
                      <span>Mulai Try Out</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section: Riwayat Pengerjaan Try Out */}
        <section id="riwayat-tryout" className="scroll-mt-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">
                <BarChart3 className="w-4 h-4" />
                Catatan Prestasi Anda
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Riwayat Try Out & Rapor Skor IRT
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Pantau perkembangan capaian skor tryout dan periksa pembahasan detail untuk setiap butir soal.
              </p>
            </div>

            {pastResults.length > 0 && (
              <span className="text-xs font-medium text-slate-500 bg-white border border-slate-200 px-3 py-1.5 rounded-xl self-start sm:self-auto">
                Tersimpan {pastResults.length} Riwayat Sesi
              </span>
            )}
          </div>

          {pastResults.length === 0 ? (
            <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
              <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">Belum Ada Riwayat Try Out</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto mt-2 mb-6">
                Anda belum pernah menyelesaikan simulasi try out. Mulai sekarang untuk mengukur kemampuan awal Anda!
              </p>
              <a
                href="#paket-tryout"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all"
              >
                Pilih Paket Try Out
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              {pastResults.map((result) => {
                const dateFormatted = new Date(result.submittedAt).toLocaleDateString("id-ID", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                });
                const isPassing = result.overallIrtScore >= result.targetEvaluation.targetScore;

                return (
                  <div
                    key={result.id}
                    className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                  >
                    <div className="space-y-3 flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                          {dateFormatted}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                            isPassing
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-amber-50 text-amber-700 border-amber-200"
                          }`}
                        >
                          {isPassing ? "Peluang Lolos Tinggi" : "Perlu Peningkatan"}
                        </span>
                        <span className="text-xs text-slate-400">
                          Durasi: {Math.round(result.totalDurationSeconds / 60)} menit
                        </span>
                      </div>

                      <div>
                        <h4 className="text-lg font-bold text-slate-900">
                          {result.packageTitle}
                        </h4>
                        <p className="text-xs text-slate-600 mt-1">
                          Target: <span className="font-semibold text-slate-800">{result.targetEvaluation.major}</span> - {result.targetEvaluation.university} (Ambang Skor: {result.targetEvaluation.targetScore})
                        </p>
                      </div>

                      {/* Mini Preview of Subtest Scores */}
                      <div className="flex flex-wrap gap-2 pt-1">
                        {result.subtestScores.map((st) => (
                          <div
                            key={st.subtestId}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-[11px]"
                          >
                            <span className="text-slate-500 uppercase font-medium">
                              {st.subtestId}:
                            </span>
                            <span className="font-bold text-slate-800">
                              {st.irtScore}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Score summary and action */}
                    <div className="flex sm:items-center justify-between lg:flex-col lg:items-end gap-4 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                      <div className="text-left lg:text-right">
                        <div className="text-xs text-slate-400 font-medium">Skor IRT Rata-Rata</div>
                        <div className="text-3xl font-black text-blue-600">
                          {result.overallIrtScore}
                          <span className="text-xs font-semibold text-slate-400 ml-1">/ 1000</span>
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          Benar {result.totalCorrect} dari {result.totalQuestions} soal ({Math.round((result.totalCorrect / result.totalQuestions) * 100)}%)
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Link
                          href={`/tryout/${result.packageId}/result?resId=${result.id}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs transition-colors border border-blue-200"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          Rapor & Pembahasan
                        </Link>
                        <button
                          onClick={() => {
                            const pkg = TRYOUT_PACKAGES.find((p) => p.id === result.packageId) || TRYOUT_PACKAGES[0];
                            setBriefingPackage(pkg);
                          }}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
                          title="Kerjakan Ulang"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Ulangi
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Briefing / Confirmation Modal Before Entering CBT Room */}
      {briefingPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="p-6 bg-gradient-to-r from-blue-900 to-indigo-900 text-white">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-300">
                  Konfirmasi Memulai Simulasi CBT
                </span>
                <button
                  onClick={() => setBriefingPackage(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                >
                  ✕
                </button>
              </div>
              <h3 className="text-2xl font-black text-white mt-1">
                {briefingPackage.title}
              </h3>
              <p className="text-xs text-blue-200 mt-1">
                {briefingPackage.tagline}
              </p>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              {/* Target PTN Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Pilih Target Universitas & Jurusan Anda:
                </label>
                <select
                  value={selectedPtnIndex}
                  onChange={(e) => setSelectedPtnIndex(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {PTN_BENCHMARKS.map((ptn, idx) => (
                    <option key={idx} value={idx}>
                      {ptn.university} - {ptn.major} (Passing Grade: {ptn.minimumScore})
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-slate-500 mt-1">
                  Hasil akhir tryout akan langsung dikomparasikan dengan passing grade jurusan ini.
                </p>
              </div>

              {/* Exam Rules & Instructions */}
              <div className="bg-blue-50/70 rounded-2xl p-4 border border-blue-100 space-y-3">
                <h4 className="text-xs font-bold text-blue-900 uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-blue-600" />
                  Aturan Resmi Ujian CBT UTBK SNBT:
                </h4>
                <ul className="text-xs text-slate-700 space-y-2 list-disc pl-5 leading-relaxed">
                  <li>
                    <strong>Sistem Timer Subtes Mandiri:</strong> Setiap subtes memiliki alokasi waktu tersendiri. Ketika waktu subtes berakhir, sistem akan otomatis mengunci dan melanjutkan ke subtes berikutnya.
                  </li>
                  <li>
                    <strong>Tombol Ragu-Ragu:</strong> Anda dapat menandai soal dengan tombol Ragu-Ragu (berwarna kuning pada nomor soal) dan meninjaunya kembali sebelum subtes selesai.
                  </li>
                  <li>
                    <strong>Sistem Penilaian IRT (Item Response Theory):</strong> Tidak ada nilai minus untuk jawaban salah. Disarankan menjawab seluruh butir soal.
                  </li>
                  <li>
                    <strong>Penyimpanan Progres Otomatis:</strong> Jawaban tersimpan secara lokal. Jika peramban tidak sengaja tertutup atau terefresh, Anda dapat melanjutkan sesi dengan aman.
                  </li>
                </ul>
              </div>

              {/* Overview Details */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[11px] text-slate-500">Jumlah Soal</div>
                  <div className="text-base font-extrabold text-slate-800">
                    {briefingPackage.totalQuestions} Soal
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[11px] text-slate-500">Estimasi Durasi</div>
                  <div className="text-base font-extrabold text-slate-800">
                    {briefingPackage.totalDurationMinutes} Menit
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[11px] text-slate-500">Jumlah Subtes</div>
                  <div className="text-base font-extrabold text-slate-800">
                    {briefingPackage.subtests.length} Subtes
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                onClick={() => setBriefingPackage(null)}
                className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-100 transition-colors"
              >
                Batal
              </button>
              <button
                onClick={() => handleStartExam(briefingPackage)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-500/25 transition-all hover:scale-105 active:scale-95"
              >
                <Play className="w-4 h-4 fill-white" />
                Mulai Masuk Ujian CBT
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
