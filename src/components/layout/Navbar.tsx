"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  GraduationCap,
  FileQuestion,
  Trophy,
  Menu,
  X,
  Compass,
  User,
  ChevronDown,
  Globe,
  Search,
  ExternalLink,
  Brain,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  name: string;
  href: string;
  badge?: string;
  isAi?: boolean;
}

const navLinks: NavItem[] = [
  { name: "Beranda", href: "/" },
  { name: "Dashboard Akademik", href: "/dashboard" },
  { name: "Modul 7 Subtes", href: "/materi" },
  { name: "Bank Soal HOTS", href: "/bank-soal" },
  { name: "Simulasi Try Out", href: "/tryout", badge: "CBT" },
  { name: "Asistensi Penalaran", href: "/ai-instinct" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-xs border-b border-slate-200">
      {/* FTUI Style Top Institutional Bar */}
      <div className="bg-[#00223b] text-slate-300 text-[11px] py-1.5 px-4 border-b border-[#001728]">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 tracking-wide font-medium">
            <span className="text-[#f4b41a] font-bold">PORTAL AKADEMIK RESMI</span>
            <span className="text-slate-600 hidden sm:inline">|</span>
            <span className="hidden sm:inline text-slate-300">
              Standar Seleksi Masuk PTN Berdasarkan Tes (BPPP SNPMB)
            </span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <div className="flex items-center gap-1.5">
              <Globe className="h-3 w-3 text-[#f4b41a]" />
              <span className="text-slate-200 font-semibold">ID</span>
              <span className="text-slate-600">/</span>
              <span className="hover:text-slate-200 cursor-pointer">EN</span>
            </div>
            <span className="text-slate-600">•</span>
            <Link
              href="https://snpmb.bppp.kemdikbud.go.id"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f4b41a] transition-colors flex items-center gap-1"
            >
              <span>Portal SNPMB</span>
              <ExternalLink className="h-2.5 w-2.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* University Style Brand Logo */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-3.5 group">
            {/* UI Makara Gold & Navy Shield Logo */}
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#002b49] border-2 border-[#f4b41a] shadow-sm group-hover:bg-[#001f35] transition-colors">
              <GraduationCap className="h-6 w-6 text-[#f4b41a]" />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-serif font-black text-xl tracking-tight text-[#002b49]">
                  PORTAL SNBT
                </span>
                <span className="text-xs font-bold text-[#f4b41a] bg-[#002b49] px-1.5 py-0.5 rounded-sm">
                  2026/2027
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium tracking-wide">
                Pusat Persiapan & Evaluasi Seleksi PTN
              </p>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "relative px-3.5 py-2 text-xs uppercase font-bold tracking-wider transition-colors",
                  isActive
                    ? "text-[#002b49] border-b-2 border-[#f4b41a]"
                    : "text-slate-600 hover:text-[#002b49] hover:bg-slate-50"
                )}
              >
                <span>{item.name}</span>
                {item.badge && (
                  <span className="ml-1.5 rounded-xs bg-[#f4b41a] px-1.5 py-0.2 text-[9px] font-black text-[#002b49]">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Action & Profile Area */}
        <div className="hidden sm:flex items-center gap-4">
          <div className="hidden xl:flex items-center gap-2 border border-slate-200 bg-slate-50 px-3 py-1.5 rounded text-xs text-slate-600">
            <span className="text-[10px] uppercase font-bold text-slate-400">Target:</span>
            <span className="font-bold text-[#002b49]">Universitas Indonesia</span>
          </div>

          <div className="relative">
            <button
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="flex items-center gap-2.5 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
            >
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#002b49] text-white text-[10px] font-bold">
                R
              </div>
              <span className="hidden md:inline">Rahman</span>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </button>

            {profileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-52 rounded border border-slate-200 bg-white py-1 shadow-lg z-50">
                <div className="px-3 py-2 border-b border-slate-100">
                  <p className="text-xs font-bold text-slate-900">Rahman (Siswa)</p>
                  <p className="text-[11px] text-slate-500">ID: 26-0391-0812</p>
                </div>
                <Link
                  href="/dashboard"
                  onClick={() => setProfileDropdownOpen(false)}
                  className="block px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#002b49]"
                >
                  Dashboard Nilai
                </Link>
                <Link
                  href="/tryout"
                  onClick={() => setProfileDropdownOpen(false)}
                  className="block px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#002b49]"
                >
                  Riwayat Ujian CBT
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded p-2 text-slate-700 hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2">
          {navLinks.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "flex items-center justify-between px-3 py-2.5 rounded text-sm font-bold tracking-wide",
                  isActive
                    ? "text-[#002b49] bg-slate-100 border-l-4 border-[#f4b41a]"
                    : "text-slate-700 hover:bg-slate-50"
                )}
              >
                <span>{item.name}</span>
                {item.badge && (
                  <span className="rounded bg-[#f4b41a] px-1.5 py-0.5 text-[10px] font-bold text-[#002b49]">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
