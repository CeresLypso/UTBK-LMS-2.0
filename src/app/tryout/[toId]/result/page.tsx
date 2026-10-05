"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import confetti from "canvas-confetti";
import {
  Award,
  CheckCircle2,
  XCircle,
  HelpCircle,
  TrendingUp,
  RotateCcw,
  ArrowLeft,
  Share2,
  Printer,
  ChevronDown,
  Filter,
  Sparkles,
  School,
  Check,
  BookOpen,
  Target,
  BarChart2,
  Brain,
  Bot,
} from "lucide-react";
import MathRenderer from "@/components/MathRenderer";
import AskAiButton from "@/components/ai/AskAiButton";
import {
  TRYOUT_PACKAGES,
  getSavedResults,
  PTN_BENCHMARKS,
} from "@/data/tryoutData";
import {
  ExamSubmissionResult,
  TryOutPackage,
  Question,
  PTNPassingGrade,
  SubtestId,
} from "@/types/tryout";

export default function ExamResultPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();

  const toId = (params?.toId as string) || "to-akbar-2026";
  const resId = searchParams.get("resId");

  const [result, setResult] = useState<ExamSubmissionResult | null>(null);
  const [selectedPtn, setSelectedPtn] = useState<PTNPassingGrade>(PTN_BENCHMARKS[0]);
  const [activeTabSubtest, setActiveTabSubtest] = useState<string>("all");
  const [activeFilterStatus, setActiveFilterStatus] = useState<"all" | "correct" | "incorrect" | "unanswered">("all");
  const [copiedShare, setCopiedShare] = useState(false);

  // Load package
  const examPackage: TryOutPackage =
    TRYOUT_PACKAGES.find((p) => p.id === toId) || TRYOUT_PACKAGES[0];

  // Load result from storage
  useEffect(() => {
    const allResults = getSavedResults();
    let currentRes: ExamSubmissionResult | undefined;

    if (resId) {
      currentRes = allResults.find((r) => r.id === resId);
    }
    if (!currentRes) {
      currentRes = allResults.find((r) => r.packageId === toId) || allResults[0];
    }

    if (currentRes) {
      setResult(currentRes);
      // If result has target evaluation, align selected PTN
      const matchedPtn = PTN_BENCHMARKS.find(
        (p) => p.university === currentRes?.targetEvaluation?.university
      );
      if (matchedPtn) setSelectedPtn(matchedPtn);

      // Trigger celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {}
    }
  }, [resId, toId]);

  // Dynamic recalculation of target acceptance when user changes PTN in dropdown
  const dynamicTargetEval = useMemo(() => {
    if (!result) return null;
    const diff = result.overallIrtScore - selectedPtn.minimumScore;
    let status: "Sangat Aman" | "Peluang Tinggi" | "Kompetitif" | "Berisiko" = "Kompetitif";
    let prob = 50;

    if (diff >= 25) {
      status = "Sangat Aman";
      prob = Math.min(98, 85 + Math.round(diff * 0.4));
    } else if (diff >= 0) {
      status = "Peluang Tinggi";
      prob = 75 + Math.round(diff * 0.4);
    } else if (diff >= -30) {
      status = "Kompetitif";
      prob = Math.max(35, 60 + Math.round(diff * 0.6));
    } else {
      status = "Berisiko";
      prob = Math.max(10, 40 + Math.round(diff * 0.5));
    }

    const rec =
      diff >= 0
        ? `Skor rata-rata IRT Anda (${result.overallIrtScore}) berada di atas passing grade ${selectedPtn.major} di ${selectedPtn.university} (${selectedPtn.minimumScore}). Peluang kelolosan Anda sangat menjanjikan!`
        : `Skor rata-rata IRT Anda (${result.overallIrtScore}) masih berjarak ${Math.abs(diff)} poin dari estimasi aman ${selectedPtn.major} (${selectedPtn.minimumScore}). Tingkatkan skor di subtes prioritas untuk menutup defisit poin.`;

    return {
      status,
      probability: prob,
      diff,
      recommendation: rec,
    };
  }, [result, selectedPtn]);

  // Aggregate all questions across subtests for review
  const allQuestions = useMemo(() => {
    const list: Question[] = [];
    examPackage.subtests.forEach((s) => {
      s.questions.forEach((q) => {
        list.push(q);
      });
    });
    return list;
  }, [examPackage]);

  // Filtered review questions
  const filteredQuestions = useMemo(() => {
    if (!result) return [];

    return allQuestions.filter((q) => {
      // Subtest filter
      if (activeTabSubtest !== "all" && q.subtestId !== activeTabSubtest) {
        return false;
      }

      // Status filter
      const ans = result.answers[q.id];
      const isCorrect = ans === q.correctKey;
      const isUnanswered = ans == null;
      const isIncorrect = ans != null && !isCorrect;

      if (activeFilterStatus === "correct" && !isCorrect) return false;
      if (activeFilterStatus === "incorrect" && !isIncorrect) return false;
      if (activeFilterStatus === "unanswered" && !isUnanswered) return false;

      return true;
    });
  }, [allQuestions, result, activeTabSubtest, activeFilterStatus]);

  // Share result function
  const handleShareResult = () => {
    if (!result) return;
    const shareText = `🎯 Hasil Try Out UTBK SNBT - ${result.packageTitle}\n⭐ Skor IRT: ${result.overallIrtScore}/1000 (Top ${result.percentileRank}% Nasional)\n🎓 Target: ${selectedPtn.major} (${selectedPtn.university}) - Peluang ${dynamicTargetEval?.probability}%\n\nLatihan simulasi UTBK resmi di SNBT Juara!`;
    navigator.clipboard?.writeText(shareText);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2500);
  };

  if (!result) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 max-w-md w-full text-center">
          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-3 animate-spin">
            <TrendingUp className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-800">Memuat Rapor Try Out...</h2>
          <p className="text-xs text-slate-500 mt-1">Menghitung pembobotan IRT skala 200–1000.</p>
        </div>
      </div>
    );
  }

  // Calculate radar chart coordinates
  // 7 axes for 7 subtests
  const subtestRadarData = result.subtestScores;
  const numAxes = subtestRadarData.length;
  const radarRadius = 120;
  const center = { x: 160, y: 160 };

  // Calculate point along axis
  const getCoordinates = (value: number, maxVal: number, index: number) => {
    const angle = (Math.PI * 2 / numAxes) * index - Math.PI / 2;
    const r = (value / maxVal) * radarRadius;
    const x = center.x + r * Math.cos(angle);
    const y = center.y + r * Math.sin(angle);
    return { x, y };
  };

  // User polygon points
  const userPolygonPoints = subtestRadarData
    .map((s, idx) => {
      const pt = getCoordinates(s.irtScore, 1000, idx);
      return `${pt.x},${pt.y}`;
    })
    .join(" ");

  // National average polygon points
  const natPolygonPoints = subtestRadarData
    .map((s, idx) => {
      const pt = getCoordinates(s.nationalAverageIrt, 1000, idx);
      return `${pt.x},${pt.y}`;
    })
    .join(" ");

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            href="/tryout"
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 font-semibold text-xs sm:text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Katalog Try Out</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShareResult}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs transition-colors"
            >
              {copiedShare ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Tersalin!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Bagikan Rapor</span>
                </>
              )}
            </button>

            <button
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak / PDF</span>
            </button>

            <Link
              href={`/tryout/${examPackage.id}/room`}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-sm shadow-blue-500/20 transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Kerjakan Ulang</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* 1. Hero Score Report Banner */}
        <section className="bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl border border-white/10 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5 text-amber-300" />
                Sertifikat Evaluasi CBT UTBK
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight">
                Rapor Skor Try Out SNBT
              </h1>
              <p className="text-slate-300 text-sm leading-relaxed">
                {result.packageTitle} • Diselesaikan pada{" "}
                {new Date(result.submittedAt).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>

              {/* Accuracy Pills */}
              <div className="flex flex-wrap gap-3 pt-2">
                <div className="px-3.5 py-1.5 rounded-xl bg-white/10 border border-white/10 text-xs">
                  <span className="text-slate-400 mr-1.5">Total Soal:</span>
                  <span className="font-bold text-white">{result.totalQuestions}</span>
                </div>
                <div className="px-3.5 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs">
                  <span className="mr-1.5">Benar:</span>
                  <span className="font-bold">{result.totalCorrect}</span>
                </div>
                <div className="px-3.5 py-1.5 rounded-xl bg-red-500/20 border border-red-400/30 text-red-300 text-xs">
                  <span className="mr-1.5">Salah:</span>
                  <span className="font-bold">{result.totalIncorrect}</span>
                </div>
                <div className="px-3.5 py-1.5 rounded-xl bg-white/10 border border-white/10 text-slate-300 text-xs">
                  <span className="mr-1.5">Kosong:</span>
                  <span className="font-bold">{result.totalUnanswered}</span>
                </div>
              </div>
            </div>

            {/* Score Big Display Card */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center text-center shrink-0 min-w-[280px]">
              <span className="text-xs uppercase tracking-widest text-blue-200 font-bold mb-1">
                Estimasi Skor IRT Total
              </span>
              <div className="text-5xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-amber-300 my-1">
                {result.overallIrtScore}
              </div>
              <span className="text-xs text-slate-300 font-medium">
                Skala Resmi 200 – 1000
              </span>

              <div className="mt-4 pt-3 border-t border-white/15 w-full flex items-center justify-between text-xs">
                <span className="text-slate-300">Peringkat Nasional:</span>
                <span className="font-extrabold text-amber-300">
                  Top {result.percentileRank}%
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Target PTN Passing Grade Comparison Card */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
                <Target className="w-4 h-4" />
                Analisis Kelolosan PTN
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Komparasi dengan Passing Grade Universitas Tujuan
              </h2>
            </div>

            {/* University Selector */}
            <div className="w-full md:w-auto">
              <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                Ganti Pilihan Prodi Tujuan:
              </label>
              <select
                value={PTN_BENCHMARKS.findIndex(
                  (p) => p.university === selectedPtn.university && p.major === selectedPtn.major
                )}
                onChange={(e) => setSelectedPtn(PTN_BENCHMARKS[Number(e.target.value)])}
                className="w-full md:w-72 px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {PTN_BENCHMARKS.map((ptn, idx) => (
                  <option key={idx} value={idx}>
                    {ptn.university} - {ptn.major}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* PTN Comparison Body */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-6">
            {/* Left: PTN Details */}
            <div className="space-y-4">
              <div>
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">
                  Target Universitas & Jurusan
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-1">
                  {selectedPtn.major}
                </h3>
                <p className="text-xs text-slate-600">
                  {selectedPtn.faculty} • {selectedPtn.university}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Ambang Batas IRT</div>
                  <div className="text-lg font-black text-slate-800">{selectedPtn.minimumScore}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Daya Tampung SNBT</div>
                  <div className="text-lg font-black text-slate-800">{selectedPtn.quota} Kursi</div>
                </div>
              </div>
            </div>

            {/* Center: Acceptance Probability Meter */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-50 to-blue-50/40 border border-blue-100 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-700">Peluang Lolos Estimasi:</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                      dynamicTargetEval?.status === "Sangat Aman"
                        ? "bg-emerald-100 text-emerald-800"
                        : dynamicTargetEval?.status === "Peluang Tinggi"
                        ? "bg-blue-100 text-blue-800"
                        : dynamicTargetEval?.status === "Kompetitif"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {dynamicTargetEval?.status}
                  </span>
                </div>
                <div className="text-3xl sm:text-4xl font-black text-slate-900">
                  {dynamicTargetEval?.probability}%
                </div>
              </div>

              {/* Progress bar */}
              <div className="mt-4">
                <div className="h-3 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      dynamicTargetEval?.probability && dynamicTargetEval.probability >= 75
                        ? "bg-emerald-500"
                        : dynamicTargetEval?.probability && dynamicTargetEval.probability >= 50
                        ? "bg-blue-500"
                        : "bg-amber-500"
                    }`}
                    style={{ width: `${dynamicTargetEval?.probability}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-slate-500 mt-1.5 font-medium">
                  <span>Skor Anda: {result.overallIrtScore}</span>
                  <span>Ambang Target: {selectedPtn.minimumScore}</span>
                </div>
              </div>
            </div>

            {/* Right: Recommendation & Advice */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>Rekomendasi Strategis UTBK:</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {dynamicTargetEval?.recommendation}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200/80 text-[11px] text-slate-500 flex items-center gap-1.5">
                <Brain className="w-3.5 h-3.5 text-indigo-500" />
                <span>Simulasi pemeringkatan disesuaikan dengan kuota resmi SNPMB.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Subtests Performance & Visual Radar Chart */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Radar Chart Visual (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col items-center justify-between">
            <div className="w-full mb-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">
                <BarChart2 className="w-4 h-4" />
                Profil Kemampuan 7 Subtes
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Peta Radar Keseimbangan Subtes
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Membandingkan capaian IRT Anda vs Rata-rata Nasional
              </p>
            </div>

            {/* SVG Radar Chart */}
            <div className="relative w-80 h-80 my-2">
              <svg viewBox="0 0 320 320" className="w-full h-full overflow-visible">
                {/* Background concentric circles/webs */}
                {[0.25, 0.5, 0.75, 1.0].map((level, i) => (
                  <circle
                    key={i}
                    cx={center.x}
                    cy={center.y}
                    r={radarRadius * level}
                    fill="none"
                    stroke="#e2e8f0"
                    strokeDasharray="3 3"
                  />
                ))}

                {/* Axes lines */}
                {subtestRadarData.map((_, idx) => {
                  const end = getCoordinates(1000, 1000, idx);
                  return (
                    <line
                      key={idx}
                      x1={center.x}
                      y1={center.y}
                      x2={end.x}
                      y2={end.y}
                      stroke="#cbd5e1"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* National Average Polygon */}
                <polygon
                  points={natPolygonPoints}
                  fill="rgba(148, 163, 184, 0.2)"
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                  strokeDasharray="4 2"
                />

                {/* User Score Polygon */}
                <polygon
                  points={userPolygonPoints}
                  fill="rgba(37, 99, 235, 0.35)"
                  stroke="#2563eb"
                  strokeWidth="2.5"
                />

                {/* Data Points & Labels */}
                {subtestRadarData.map((s, idx) => {
                  const pt = getCoordinates(s.irtScore, 1000, idx);
                  const labelPt = getCoordinates(1180, 1000, idx);
                  const subShortName = s.subtestId.toUpperCase();

                  return (
                    <g key={s.subtestId}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="4"
                        fill="#2563eb"
                        stroke="#ffffff"
                        strokeWidth="2"
                      />
                      <text
                        x={labelPt.x}
                        y={labelPt.y}
                        fontSize="10"
                        fontWeight="bold"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="#334155"
                      >
                        {subShortName}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Radar Legend */}
            <div className="flex items-center justify-center gap-6 text-xs pt-4 border-t border-slate-100 w-full">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-600 inline-block" />
                <span className="font-semibold text-slate-700">Skor IRT Anda</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-slate-400 inline-block" />
                <span className="font-semibold text-slate-500">Rata-Rata Nasional</span>
              </div>
            </div>
          </div>

          {/* Subtest Breakdown Table (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
                <TrendingUp className="w-4 h-4" />
                Daftar Rincian Nilai
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                Analisis Capaian Setiap Subtes
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                      <th className="pb-3">Subtes</th>
                      <th className="pb-3 text-center">Soal</th>
                      <th className="pb-3 text-center">Akurasi</th>
                      <th className="pb-3 text-right">Skor IRT</th>
                      <th className="pb-3 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {subtestRadarData.map((s) => (
                      <tr key={s.subtestId} className="hover:bg-slate-50/60 transition-colors">
                        <td className="py-3 font-semibold text-slate-800">
                          {s.subtestName}
                        </td>
                        <td className="py-3 text-center text-slate-600">
                          {s.correctAnswers}/{s.totalQuestions}
                        </td>
                        <td className="py-3 text-center">
                          <span className="font-bold text-slate-800">
                            {s.accuracy}%
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          <span className="font-mono font-black text-sm text-blue-600">
                            {s.irtScore}
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          <span
                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                              s.strengthCategory === "Sangat Unggul"
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : s.strengthCategory === "Kuat"
                                ? "bg-blue-50 text-blue-700 border border-blue-200"
                                : s.strengthCategory === "Rata-rata"
                                ? "bg-slate-100 text-slate-700"
                                : "bg-amber-50 text-amber-700 border border-amber-200"
                            }`}
                          >
                            {s.strengthCategory}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Strengths Summary */}
            <div className="mt-6 p-4 rounded-2xl bg-blue-50/60 border border-blue-100 text-xs text-blue-900 flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Analisis Keunggulan:</span> Subtes terkuat Anda adalah{" "}
                <span className="font-bold underline">
                  {[...subtestRadarData].sort((a, b) => b.irtScore - a.irtScore)[0]?.subtestName}
                </span>
                . Pertahankan performa ini dan fokus perkuat subtes dengan akurasi terendah untuk memperbesar peluang lolos PTN.
              </div>
            </div>
          </div>
        </section>

        {/* 4. Full Question Review & Explanations (Pembahasan Soal) */}
        <section id="pembahasan" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-md">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">
                <BookOpen className="w-4 h-4" />
                Review & Pembahasan Mendalam
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Kunci Jawaban & Pembahasan Lengkap
              </h2>
              <p className="text-xs text-slate-600 mt-1">
                Pelajari solusi langkah demi langkah dengan rendering rumus KaTeX untuk setiap butir soal.
              </p>
            </div>

            {/* Status Filter buttons */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs">
              <button
                onClick={() => setActiveFilterStatus("all")}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  activeFilterStatus === "all" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"
                }`}
              >
                Semua ({allQuestions.length})
              </button>
              <button
                onClick={() => setActiveFilterStatus("correct")}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  activeFilterStatus === "correct" ? "bg-white text-emerald-700 shadow-xs" : "text-slate-600"
                }`}
              >
                Benar ({result.totalCorrect})
              </button>
              <button
                onClick={() => setActiveFilterStatus("incorrect")}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  activeFilterStatus === "incorrect" ? "bg-white text-red-700 shadow-xs" : "text-slate-600"
                }`}
              >
                Salah ({result.totalIncorrect})
              </button>
              <button
                onClick={() => setActiveFilterStatus("unanswered")}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  activeFilterStatus === "unanswered" ? "bg-white text-slate-700 shadow-xs" : "text-slate-600"
                }`}
              >
                Kosong ({result.totalUnanswered})
              </button>
            </div>
          </div>

          {/* Subtest filter tabs */}
          <div className="flex items-center gap-2 overflow-x-auto py-4 border-b border-slate-100 scrollbar-none">
            <button
              onClick={() => setActiveTabSubtest("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                activeTabSubtest === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-700"
              }`}
            >
              Semua Subtes
            </button>
            {examPackage.subtests.map((st) => (
              <button
                key={st.meta.id}
                onClick={() => setActiveTabSubtest(st.meta.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                  activeTabSubtest === st.meta.id
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                }`}
              >
                {st.meta.name.split(" - ")[1] || st.meta.name}
              </button>
            ))}
          </div>

          {/* Questions Review List */}
          <div className="space-y-6 pt-6">
            {filteredQuestions.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-sm">
                Tidak ada soal yang sesuai dengan filter yang dipilih.
              </div>
            ) : (
              filteredQuestions.map((q, idx) => {
                const userAns = result.answers[q.id];
                const isCorrect = userAns === q.correctKey;
                const isUnanswered = userAns == null;

                return (
                  <div
                    key={q.id}
                    className={`rounded-2xl border-2 p-5 sm:p-7 transition-all ${
                      isCorrect
                        ? "border-emerald-200 bg-white"
                        : isUnanswered
                        ? "border-slate-200 bg-white"
                        : "border-red-200 bg-white"
                    }`}
                  >
                    {/* Header: Soal Info & Status Badge */}
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                      <div className="flex items-center gap-2.5">
                        <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-bold">
                          Soal #{q.number}
                        </span>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                          {q.topic}
                        </span>
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                          {q.difficulty}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {isCorrect ? (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Jawaban Benar
                          </span>
                        ) : isUnanswered ? (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200">
                            <HelpCircle className="w-3.5 h-3.5" />
                            Tidak Dijawab
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-red-50 text-red-700 border border-red-200">
                            <XCircle className="w-3.5 h-3.5" />
                            Jawaban Salah
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Stimulus Context if any */}
                    {q.stimulus && (
                      <div className="mb-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm leading-relaxed border-l-4 border-l-blue-600">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-blue-700 mb-1.5 flex items-center gap-1">
                          <BookOpen className="w-3 h-3" />
                          Konteks Stimulus:
                        </div>
                        <MathRenderer content={q.stimulus} />
                      </div>
                    )}

                    {/* Question Prompt */}
                    <div className="text-sm sm:text-base font-semibold text-slate-900 mb-5">
                      <MathRenderer content={q.questionText} />
                    </div>

                    {/* Options list showing user selection & correct key */}
                    <div className="grid grid-cols-1 gap-2 mb-6">
                      {q.options.map((opt) => {
                        const isChosen = userAns === opt.key;
                        const isTargetKey = q.correctKey === opt.key;

                        let optionStyle = "border-slate-200 bg-slate-50/50 text-slate-700";
                        if (isTargetKey) {
                          optionStyle = "border-emerald-400 bg-emerald-50/80 text-emerald-950 font-medium ring-1 ring-emerald-400";
                        } else if (isChosen && !isTargetKey) {
                          optionStyle = "border-red-300 bg-red-50/80 text-red-950 font-medium";
                        }

                        return (
                          <div
                            key={opt.key}
                            className={`p-3 rounded-xl border text-xs sm:text-sm flex items-start gap-3 ${optionStyle}`}
                          >
                            <span
                              className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                                isTargetKey
                                  ? "bg-emerald-600 text-white"
                                  : isChosen
                                  ? "bg-red-600 text-white"
                                  : "bg-slate-200 text-slate-600"
                              }`}
                            >
                              {opt.key}
                            </span>
                            <div className="flex-1 pt-0.5">
                              <MathRenderer content={opt.text} />
                            </div>
                            <div className="shrink-0 flex items-center gap-1 text-[11px] font-bold">
                              {isChosen && !isTargetKey && (
                                <span className="text-red-600">Pilihan Anda</span>
                              )}
                              {isTargetKey && (
                                <span className="text-emerald-700 flex items-center gap-1">
                                  <Check className="w-3.5 h-3.5" /> Kunci Jawaban
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Detailed Explanation Block */}
                    <div className="p-4 sm:p-5 rounded-xl bg-blue-50/60 border border-blue-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-blue-900 flex items-center gap-1.5 uppercase tracking-wider">
                          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                          Pembahasan Lengkap & Trik Cepat:
                        </span>
                        <AskAiButton
                          question={{
                            id: q.id,
                            subtestId: q.subtestId,
                            topic: q.topic,
                            questionText: q.questionText,
                            options: q.options,
                            correctAnswer: q.correctKey,
                            userAnswer: userAns || undefined,
                            explanation: q.explanation,
                            passage: q.stimulus,
                            difficulty: q.difficulty,
                          }}
                          mode="trick"
                          variant="pill"
                          size="sm"
                          showModeMenu={true}
                        />
                      </div>
                      <div className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                        <MathRenderer content={q.explanation} />
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
