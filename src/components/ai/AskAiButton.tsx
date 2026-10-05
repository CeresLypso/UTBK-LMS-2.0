'use client';

import React, { useState } from 'react';
import { Brain, Lightbulb, BookOpen, ChevronDown, GraduationCap, Target } from 'lucide-react';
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
  variant = 'outline',
  size = 'sm',
  className = '',
  label,
  showModeMenu = false,
  autoSend = false,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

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
      questionContext: context,
      mode: selectedMode,
      autoTriggerPrompt: autoSend
        ? selectedMode === 'clue'
          ? 'Berikan petunjuk nalar langkah pertama untuk soal ini.'
          : selectedMode === 'trick'
          ? 'Jelaskan konsep dasar dan eliminasi pilihan untuk soal ini.'
          : selectedMode === 'deconstruct'
          ? 'Bedah struktur wacana dan premis soal ini.'
          : 'Bagaimana cara menganalisis soal ini?'
        : undefined,
    });
  };

  const getIcon = (m: AiMode) => {
    switch (m) {
      case 'clue':
        return <Lightbulb className="w-3.5 h-3.5" />;
      case 'trick':
        return <Brain className="w-3.5 h-3.5" />;
      case 'deconstruct':
        return <BookOpen className="w-3.5 h-3.5" />;
      default:
        return <GraduationCap className="w-3.5 h-3.5" />;
    }
  };

  const defaultLabel =
    label ||
    (mode === 'clue'
      ? 'Petunjuk Nalar'
      : mode === 'trick'
      ? 'Metode Cepat'
      : mode === 'deconstruct'
      ? 'Bedah Wacana'
      : 'Asistensi Soal');

  const sizeClasses = {
    xs: 'px-2 py-1 text-[11px] font-semibold gap-1',
    sm: 'px-3 py-1.5 text-xs font-semibold gap-1.5',
    md: 'px-4 py-2 text-sm font-semibold gap-2',
  };

  const variantClasses = {
    primary:
      'bg-[#002b49] text-white hover:bg-[#001f35] border border-[#001728] shadow-xs active:scale-95',
    secondary:
      'bg-slate-100 text-[#002b49] hover:bg-slate-200 border border-slate-300 active:scale-95',
    outline:
      'border border-slate-300 bg-white text-[#002b49] hover:bg-slate-50 hover:border-[#002b49] active:scale-95',
    subtle:
      'bg-slate-50 text-slate-800 hover:bg-slate-100 border border-slate-200 active:scale-95',
    compact:
      'p-1.5 rounded text-slate-700 hover:text-[#002b49] hover:bg-slate-100 border border-slate-200',
    pill:
      'rounded-full bg-white text-[#002b49] border border-slate-300 hover:border-[#002b49] px-3.5 py-1 text-xs font-semibold shadow-2xs',
  };

  if (variant === 'compact') {
    return (
      <button
        type="button"
        onClick={() => handleOpen()}
        className={`inline-flex items-center justify-center transition-colors ${variantClasses.compact} ${className}`}
        title="Buka asistensi penalaran untuk soal ini"
      >
        <GraduationCap className="w-4 h-4 text-[#002b49]" />
      </button>
    );
  }

  return (
    <div className="relative inline-flex items-center">
      <div className="inline-flex rounded shadow-2xs">
        <button
          type="button"
          onClick={() => handleOpen()}
          className={`inline-flex items-center transition-colors rounded-l ${
            showModeMenu ? 'rounded-r-none' : 'rounded-r'
          } ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
        >
          <span className="text-[#002b49]">
            {getIcon(mode)}
          </span>
          <span>{defaultLabel}</span>
        </button>

        {showModeMenu && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen(!menuOpen);
            }}
            className={`border-l border-slate-300 px-1.5 rounded-r hover:bg-black/5 transition-colors ${variantClasses[variant]}`}
            title="Pilih fokus asistensi"
          >
            <ChevronDown className="w-3.5 h-3.5 text-slate-600" />
          </button>
        )}
      </div>

      {menuOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute left-0 top-full mt-1.5 w-48 rounded bg-white shadow-lg border border-slate-300 p-1.5 z-50">
            <div className="px-2 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Pilih Fokus Asistensi
            </div>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                handleOpen('clue');
              }}
              className="w-full text-left px-2 py-1.5 rounded text-xs text-slate-700 hover:bg-slate-100 flex items-center gap-2"
            >
              <Lightbulb className="w-3.5 h-3.5 text-[#002b49]" />
              <span>Petunjuk Nalar Sokratik</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                handleOpen('trick');
              }}
              className="w-full text-left px-2 py-1.5 rounded text-xs text-slate-700 hover:bg-slate-100 flex items-center gap-2"
            >
              <Brain className="w-3.5 h-3.5 text-[#002b49]" />
              <span>Metode & Formula KaTeX</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                handleOpen('deconstruct');
              }}
              className="w-full text-left px-2 py-1.5 rounded text-xs text-slate-700 hover:bg-slate-100 flex items-center gap-2"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#002b49]" />
              <span>Bedah Wacana Kritis</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default AskAiButton;
