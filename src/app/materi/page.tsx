"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  BookOpen,
  Brain,
  PenTool,
  Calculator,
  FileText,
  Globe,
  Sigma,
  Search,
  Clock,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Award,
  Filter,
  BarChart3,
  HelpCircle,
} from "lucide-react";
import { SUBTESTS } from "@/data/subtests";
import { MATERIALS_DATA } from "@/data/materi";
import { SubtestCategory } from "@/types";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Brain,
  PenTool,
  BookOpen,
  Calculator,
  FileText,
  Globe,
  Sigma,
};

export default function MateriOverviewPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [completedSubtests, setCompletedSubtests] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem("snbt_completed_materi");
      if (stored) {
        setCompletedSubtests(JSON.parse(stored));
      }
    } catch (e) {
      console.warn("Could not read local storage:", e);
    }
  }, []);

  const toggleSubtestComplete = (subtestId: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const updated = completedSubtests.includes(subtestId)
      ? completedSubtests.filter((id) => id !== subtestId)
      : [...completedSubtests, subtestId];

    setCompletedSubtests(updated);
    try {
      localStorage.setItem("snbt_completed_materi", JSON.stringify(updated));
    } catch (err) {
      console.warn("Could not save to local storage:", err);
    }
  };

  const categories: string[] = ["Semua", "TPS", "Literasi", "Penalaran Matematika"];

  // Total stats calculation
  const totalReadingTime = useMemo(() => {
    return MATERIALS_DATA.reduce((acc, m) => acc + m.estimatedReadTimeMinutes, 0);
  }, []);

  const totalTopicsCount = useMemo(() => {
    return MATERIALS_DATA.reduce((acc, m) => acc + m.sections.length, 0);
  }, []);

  const overallProgressPercent = useMemo(() => {
    if (!MATERIALS_DATA.length) return 0;
    return Math.round((completedSubtests.length / SUBTESTS.length) * 100);
  }, [completedSubtests]);

  // Filtered subtests
  const filteredSubtests = useMemo(() => {
    return SUBTESTS.filter((subtest) => {
      const material = MATERIALS_DATA.find((m) => m.subtestId === subtest.id);
      const matchesCategory =
        selectedCategory === "Semua" || subtest.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCategory;

      const matchesQuery =
        subtest.name.toLowerCase().includes(q) ||
        subtest.fullName.toLowerCase().includes(q) ||
        subtest.description.toLowerCase().includes(q) ||
        material?.tags.some((t) => t.toLowerCase().includes(q)) ||
        material?.title.toLowerCase().includes(q);

      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50/60 pb-16 pt-8">
      {/* Header Banner */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-violet-800 p-8 sm:p-10 text-white shadow-xl shadow-indigo-900/10 mb-8">
          {/* Decorative background glow */}
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl pointer-events-none" />
          <div className="absolute -left-10 -bottom-10 h-64 w-64 rounded-full bg-blue-400/20 blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md px-3.5 py-1 text-xs font-semibold text-blue-100 border border-white/20 mb-3">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                <span>Kurikulum Resmi SNBT Balai Pengelolaan Pengujian Pendidikan (BPPP)</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Materi Lengkap 7 Subtes UTBK
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-blue-100 leading-relaxed">
                Pelajari konsep fundamental, rumus praktis, pola jebakan soal HOTS, dan trik kilat logika
                untuk mendongkrak skor UTBK hingga 750+ di PTN impian.
              </p>
            </div>

            {/* Quick Progress Summary Card */}
            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-5 min-w-[280px]">
              <div className="flex items-center justify-between text-xs font-semibold text-blue-100 mb-2">
                <span>Progress Belajar Kamu</span>
                <span>{mounted ? `${completedSubtests.length} / ${SUBTESTS.length} Selesai` : "Memuat..."}</span>
              </div>
              <div className="h-3 w-full rounded-full bg-black/20 overflow-hidden p-0.5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 transition-all duration-500 ease-out"
                  style={{ width: `${mounted ? overallProgressPercent : 0}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-blue-200">
                <span className="flex items-center gap-1 font-medium">
                  <Award className="h-3.5 w-3.5 text-amber-300" />
                  {mounted && overallProgressPercent === 100
                    ? "Target materi tuntas!"
                    : "Pertahankan konsistensi"}
                </span>
                <span className="font-bold text-white text-sm">
                  {mounted ? `${overallProgressPercent}%` : "0%"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Aggregate Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Total Subtes</p>
              <p className="text-lg font-bold text-slate-900">7 Subtes Resmi</p>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Topik Materi</p>
              <p className="text-lg font-bold text-slate-900">{totalTopicsCount} Bagian Inti</p>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Estimasi Baca</p>
              <p className="text-lg font-bold text-slate-900">{totalReadingTime} Menit</p>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Target Rata-rata</p>
              <p className="text-lg font-bold text-slate-900">690+ Skor IRT</p>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="mb-8 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            <Filter className="h-4 w-4 text-slate-400 mr-1 hidden sm:block shrink-0" />
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap",
                  selectedCategory === category
                    ? "bg-blue-600 text-white shadow-xs"
                    : "bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200/70"
                )}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative min-w-[260px] md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari materi, rumus, silogisme, EYD..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* 7 Subtests Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSubtests.map((subtest) => {
            const material = MATERIALS_DATA.find((m) => m.subtestId === subtest.id);
            const Icon = ICON_MAP[subtest.icon] || BookOpen;
            const isCompleted = completedSubtests.includes(subtest.id);

            return (
              <div
                key={subtest.id}
                className={cn(
                  "group relative flex flex-col justify-between rounded-2xl bg-white border transition-all duration-200 hover:shadow-lg hover:-translate-y-1 overflow-hidden",
                  isCompleted
                    ? "border-emerald-200/90 shadow-emerald-500/5"
                    : "border-slate-200/90 hover:border-blue-300"
                )}
              >
                {/* Top colored accent bar */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${subtest.color}`} />

                <div className="p-6">
                  {/* Header Row: Category Badge & Complete Toggle */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={cn(
                        "inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border",
                        subtest.badgeBg
                      )}
                    >
                      {subtest.category}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => toggleSubtestComplete(subtest.id, e)}
                      title={isCompleted ? "Tandai belum selesai" : "Tandai sudah dipelajari"}
                      className={cn(
                        "flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg transition-colors",
                        isCompleted
                          ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                          : "text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                      )}
                    >
                      <CheckCircle2
                        className={cn("h-4 w-4", isCompleted ? "text-emerald-600 fill-emerald-100" : "")}
                      />
                      <span className="hidden sm:inline">
                        {isCompleted ? "Selesai" : "Tandai"}
                      </span>
                    </button>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-start gap-3.5 mb-3">
                    <div
                      className={cn(
                        "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr text-white shadow-md transition-transform group-hover:scale-105",
                        subtest.color
                      )}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold tracking-wider text-slate-600 uppercase">
                        SUBTES {subtest.id}
                      </span>
                      <h2 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-blue-600 transition-colors">
                        {subtest.name}
                      </h2>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                    {subtest.description}
                  </p>

                  {/* Tags Pill */}
                  {material && (
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {material.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600"
                        >
                          #{tag}
                        </span>
                      ))}
                      {material.tags.length > 3 && (
                        <span className="rounded-md bg-slate-50 px-1.5 py-0.5 text-[10px] text-slate-600 font-medium">
                          +{material.tags.length - 3}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Subtest Exam Stats */}
                  <div className="grid grid-cols-3 gap-2 py-3 px-3.5 rounded-xl bg-slate-50/80 border border-slate-100 text-center mb-6">
                    <div>
                      <p className="text-[10px] text-slate-600 font-medium">Durasi Ujian</p>
                      <p className="text-xs font-bold text-slate-800">
                        {subtest.durationMinutes} Menit
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-600 font-medium">Total Soal</p>
                      <p className="text-xs font-bold text-slate-800">
                        {subtest.totalQuestions} Butir
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-600 font-medium">Estimasi Baca</p>
                      <p className="text-xs font-bold text-blue-600">
                        {material ? `${material.estimatedReadTimeMinutes} mnt` : "15 mnt"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer Action Links */}
                <div className="px-6 pb-6 pt-0 flex items-center gap-2">
                  <Link
                    href={`/materi/${subtest.id.toLowerCase()}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-blue-700 active:scale-[0.98] transition-all"
                  >
                    <span>Pelajari Teori</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/bank-soal?subtest=${subtest.id}`}
                    title="Latihan Soal Subtes Ini"
                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition"
                  >
                    <HelpCircle className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredSubtests.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
            <BookOpen className="h-12 w-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800">Materi Tidak Ditemukan</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              Tidak ada materi yang sesuai dengan kata kunci &quot;{searchQuery}&quot;. Coba ganti kata kunci
              atau pilih kategori lain.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("Semua");
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-blue-600 bg-blue-50 rounded-xl hover:bg-blue-100 transition"
            >
              Reset Semua Filter
            </button>
          </div>
        )}

        {/* Pro Tip Recommendation Box */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/80 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white shadow-xs">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-amber-950">
                Strategi Bobot Item Response Theory (IRT)
              </h4>
              <p className="text-xs text-amber-800 mt-0.5 leading-relaxed">
                Di UTBK resmi, soal HOTS Penalaran Matematika (PM) dan Pengetahuan Kuantitatif (PK) yang
                jarang dijawab benar oleh peserta lain memiliki poin IRT tertinggi. Pelajari bab aljabar &amp;
                geometri terlebih dahulu!
              </p>
            </div>
          </div>
          <Link
            href="/bank-soal?difficulty=HOTS"
            className="shrink-0 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition shadow-xs"
          >
            Latihan Soal HOTS
          </Link>
        </div>
      </div>
    </div>
  );
}
