"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sparkles,
  BookOpen,
  GraduationCap,
  FileQuestion,
  Trophy,
  Flame,
  Menu,
  X,
  Compass,
  Bot,
  User,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  isAi?: boolean;
}

const navLinks: NavItem[] = [
  { name: "Dashboard", href: "/dashboard", icon: Compass },
  { name: "Materi 7 Subtes", href: "/materi", icon: BookOpen },
  { name: "Bank Soal", href: "/bank-soal", icon: FileQuestion },
  { name: "Try Out", href: "/tryout", icon: Trophy, badge: "Live" },
  { name: "AI Instinct", href: "/ai-instinct", icon: Bot, isAi: true },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md transition-all">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-600 shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-blue-700 via-indigo-600 to-violet-700 bg-clip-text text-transparent">
                  SNBT Juara
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-blue-100 text-blue-700">
                  2025
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium">
                Kuasai 7 Subtes PTN Impian
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "relative flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors",
                    isActive
                      ? "text-blue-600 bg-blue-50/80 font-semibold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70",
                    item.isAi &&
                      !isActive &&
                      "text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50/60"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4",
                      isActive
                        ? "text-blue-600"
                        : item.isAi
                        ? "text-indigo-600"
                        : "text-slate-500"
                    )}
                  />
                  <span>{item.name}</span>
                  {item.badge && (
                    <span className="ml-1 rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-700">
                      {item.badge}
                    </span>
                  )}
                  {item.isAi && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow-xs">
                      <Sparkles className="h-2.5 w-2.5" />
                      PRO
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Section: Streak & Profile */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Daily Streak Indicator */}
          <div
            className="flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700 border border-orange-200/80 shadow-xs cursor-pointer hover:bg-orange-100 transition-colors"
            title="7 Hari Belajar Berturut-turut! Pertahankan streak Anda."
          >
            <Flame className="h-4 w-4 fill-orange-500 text-orange-500 animate-pulse" />
            <span>7 Hari Streak</span>
          </div>

          {/* Target PTN Pill */}
          <div className="hidden md:flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 border border-slate-200">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            <span>Target: <strong>UI Kedokteran (760+)</strong></span>
          </div>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="flex items-center gap-2 rounded-full p-1 pl-2 text-sm border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition"
              aria-expanded={profileDropdownOpen}
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                R
              </div>
              <span className="hidden lg:inline text-xs font-medium text-slate-800">
                Rahman
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400 mr-1" />
            </button>

            {profileDropdownOpen && (
              <div
                className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-lg z-50 text-slate-700"
                onClick={() => setProfileDropdownOpen(false)}
              >
                <div className="px-3 py-2 border-b border-slate-100 mb-1">
                  <p className="text-sm font-semibold text-slate-900">
                    Rahman Maulana
                  </p>
                  <p className="text-xs text-slate-500">
                    calon.juara@snbt.ac.id
                  </p>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-slate-600 bg-slate-50 p-1.5 rounded-md">
                    <span>Skor Prediksi:</span>
                    <span className="font-bold text-blue-600">685 / 800</span>
                  </div>
                </div>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium hover:bg-slate-100"
                >
                  <Compass className="h-4 w-4 text-slate-500" />
                  Statistik & Dashboard
                </Link>
                <Link
                  href="/tryout"
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium hover:bg-slate-100"
                >
                  <Trophy className="h-4 w-4 text-slate-500" />
                  Riwayat Try Out
                </Link>
                <Link
                  href="/ai-instinct"
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium hover:bg-slate-100"
                >
                  <Bot className="h-4 w-4 text-violet-600" />
                  Tanya Mentor AI Instinct
                </Link>
                <div className="border-t border-slate-100 my-1" />
                <button
                  type="button"
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50"
                  onClick={() => alert("Simulasi logout berhasil.")}
                >
                  <User className="h-4 w-4" />
                  Keluar Akun
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/ai-instinct"
            className="flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-semibold text-white shadow-xs"
          >
            <Sparkles className="h-3 w-3" />
            AI
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pt-3 pb-6 shadow-xl lg:hidden">
          <div className="flex items-center justify-between py-2 border-b border-slate-100 mb-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                R
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-900">Rahman M.</p>
                <p className="text-[11px] text-slate-500">Target UI Kedokteran</p>
              </div>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-orange-100 px-2 py-0.5 text-[11px] font-bold text-orange-700">
              <Flame className="h-3 w-3 fill-orange-500" />
              7 Hari Streak
            </div>
          </div>

          <div className="flex flex-col gap-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-blue-50 text-blue-700 font-semibold"
                      : "text-slate-700 hover:bg-slate-100"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={cn(
                        "h-5 w-5",
                        isActive
                          ? "text-blue-600"
                          : item.isAi
                          ? "text-indigo-600"
                          : "text-slate-500"
                      )}
                    />
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-700">
                      {item.badge}
                    </span>
                  )}
                  {item.isAi && (
                    <span className="rounded-full bg-violet-600 px-2 py-0.5 text-[10px] font-bold text-white">
                      AI Powered
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
