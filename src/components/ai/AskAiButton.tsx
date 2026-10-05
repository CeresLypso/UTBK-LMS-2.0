'use client';

import React, { useState } from 'react';
import { Sparkles, Brain, Lightbulb, Zap, BookOpen, ChevronDown } from 'lucide-react';
import { AiMode, AiQuestionContext } from '@/types/ai';
import { openAiInstinct } from '@/lib/ai/ai-events';

export interface AskAiButtonQuestionInput {
  id?: string;
  subtestId?: string;
  subtestName?: string;
  question?: string;
  questionText?: string;
  passageTitle?: string;
  passage?: string;
  options?: any[];
  userChoice?: string;
  userAnswer?: string;
  correctAnswer?: string;
  correctKey?: string;
  explanation?: string;
  difficulty?: string;
  topic?: string;
  hints?: string[];
}

export interface AskAiButtonProps {
  question: AskAiButtonQuestionInput;
  mode?: AiMode;
  variant?: 'primary' | 'secondary' | 'outline' | 'subtle' | 'compact' | 'pill';
  size?: 'xs' | 'sm' | 'md';
  className?: string;
  label?: string;
  showModeMenu?: boolean;
  autoSend?: boolean;
}

export const AskAiButton: React.FC<AskAiButtonProps> = ({
  question,
  mode = 'clue',
  variant = 'subtle',
  size = 'sm',
  className = '',
  label,
  showModeMenu = false,
  autoSend = false,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  // Normalize question context
  const getContext = (): AiQuestionContext => {
    const rawText = question.question || question.questionText || '';
    const rawOptions = (question.options || []).map((opt) => {
      if (typeof opt === 'string') return opt;
      return {
        id: opt.id || opt.label || '',
        text: opt.text || opt.content || String(opt),
      };
    });

    return {
      id: question.id,
      subtestId: question.subtestId,
      subtestName: question.subtestName,
      questionText: rawText,
      passageTitle: question.passageTitle,
      passage: question.passage,
      options: rawOptions,
      userChoice: question.userChoice || question.userAnswer,
      correctAnswer: question.correctAnswer || question.correctKey,
      explanation: question.explanation,
      difficulty: question.difficulty,
      topic: question.topic,
      hints: question.hints,
    };
  };

  const handleOpen = (selectedMode: AiMode = mode) => {
    const context = getContext();
    openAiInstinct({
      question: context,
      mode: selectedMode,
      autoSend,
    });
    setMenuOpen(false);
  };

  const isLiteracy =
    question.subtestId === 'PBM' ||
    question.subtestId === 'PPU' ||
    question.subtestId === 'LBI' ||
    question.subtestId === 'LBE';

  // Base icon based on default mode
  const getIcon = (m: AiMode) => {
    switch (m) {
      case 'trick':
        return <Zap className={size === 'xs' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />;
      case 'deconstruct':
        return <BookOpen className={size === 'xs' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />;
      case 'clue':
      default:
        return <Lightbulb className={size === 'xs' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />;
    }
  };

  const defaultLabel =
    label ||
    (mode === 'clue'
      ? 'Clue Nalar AI'
      : mode === 'trick'
      ? 'Trik Cepat'
      : mode === 'deconstruct'
      ? 'Bedah Teks'
      : 'Tanya AI Instinct');

  // Styling maps
  const sizeClasses = {
    xs: 'px-2 py-1 text-xs gap-1.5',
    sm: 'px-3 py-1.5 text-xs font-medium gap-1.5',
    md: 'px-4 py-2 text-sm font-semibold gap-2',
  };

  const variantClasses = {
    primary:
      'bg-gradient-to-r from-brand-600 to-indigo-600 text-white hover:from-brand-700 hover:to-indigo-700 shadow-sm shadow-brand-500/20 active:scale-95',
    secondary:
      'bg-brand-50 text-brand-700 hover:bg-brand-100 border border-brand-200/80 active:scale-95',
    outline:
      'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 hover:border-brand-400 hover:text-brand-600 active:scale-95',
    subtle:
      'bg-indigo-50/70 text-indigo-700 hover:bg-indigo-100/80 border border-indigo-100 active:scale-95',
    compact:
      'p-1.5 rounded-lg text-slate-600 hover:text-brand-600 hover:bg-brand-50 border border-transparent hover:border-brand-200',
    pill:
      'rounded-full bg-gradient-to-r from-brand-50 to-indigo-50 text-brand-700 border border-brand-200/60 hover:border-brand-300 hover:shadow-sm px-3.5 py-1 text-xs font-medium',
  };

  if (variant === 'compact') {
    return (
      <button
        type="button"
        onClick={() => handleOpen()}
        className={`inline-flex items-center justify-center transition-all duration-200 ${variantClasses.compact} ${className}`}
        title="Buka AI Instinct untuk soal ini"
      >
        <Sparkles className="w-4 h-4 text-brand-600 animate-pulse" />
      </button>
    );
  }

  return (
    <div className="relative inline-flex items-center">
      <div className="inline-flex rounded-lg shadow-sm">
        <button
          type="button"
          onClick={() => handleOpen()}
          className={`inline-flex items-center transition-all duration-200 rounded-l-lg ${
            showModeMenu ? 'rounded-r-none' : 'rounded-r-lg'
          } ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
        >
          <span className="text-amber-500 group-hover:scale-110 transition-transform">
            {getIcon(mode)}
          </span>
          <span>{defaultLabel}</span>
          <Sparkles className="w-3 h-3 text-brand-500 opacity-70" />
        </button>

        {showModeMenu && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen(!menuOpen);
            }}
            className={`border-l border-slate-200/60 px-1.5 rounded-r-lg hover:bg-black/5 transition-colors ${variantClasses[variant]}`}
            title="Pilih mode bantuan AI"
          >
            <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
          </button>
        )}
      </div>

      {menuOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute left-0 top-full mt-1.5 w-48 rounded-xl bg-white shadow-xl border border-slate-200 p-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1">
              Mode Bantuan
            </div>
            <button
              type="button"
              onClick={() => handleOpen('clue')}
              className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700 flex items-center gap-2"
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              <span>💡 Clue Nalar (Socratic)</span>
            </button>
            <button
              type="button"
              onClick={() => handleOpen('trick')}
              className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700 flex items-center gap-2"
            >
              <Zap className="w-3.5 h-3.5 text-indigo-500" />
              <span>⚡ Trik Cepat & Rumus</span>
            </button>
            {isLiteracy && (
              <button
                type="button"
                onClick={() => handleOpen('deconstruct')}
                className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700 flex items-center gap-2"
              >
                <BookOpen className="w-3.5 h-3.5 text-emerald-500" />
                <span>📖 Bedah Struktur Teks</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => handleOpen('chat')}
              className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700 flex items-center gap-2"
            >
              <Brain className="w-3.5 h-3.5 text-purple-500" />
              <span>🧠 Diskusi Bebas</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default AskAiButton;
