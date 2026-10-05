'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Brain,
  Lightbulb,
  Zap,
  BookOpen,
  Send,
  X,
  Minimize2,
  Maximize2,
  Trash2,
  Copy,
  Check,
  ChevronDown,
  Target,
  ExternalLink,
  RotateCcw,
  Bot,
  User,
} from 'lucide-react';
import {
  AiChatMessage,
  AiMode,
  AiQuestionContext,
  AiInstinctRequest,
  AiInstinctResponse,
} from '@/types/ai';
import {
  AI_INSTINCT_EVENT_NAME,
  AI_INSTINCT_CLOSE_EVENT_NAME,
  OpenAiInstinctDetail,
} from '@/lib/ai/ai-events';
import MathRenderer from './MathRenderer';

interface AiInstinctDrawerProps {
  initialQuestionContext?: AiQuestionContext;
  initialTargetUniversity?: string;
  initialTargetMajor?: string;
  className?: string;
}

const INITIAL_MESSAGES: AiChatMessage[] = [
  {
    id: 'welcome-msg',
    role: 'assistant',
    content: `Halo Pejuang UTBK! 👋 Aku **AI Instinct**, tutor nalar Socratic pribadimu.

Aku siap mendampingi belajarmu:
- 💡 **Clue Nalar**: Membimbing pola pikirmu langkah demi langkah tanpa membocorkan huruf jawaban.
- ⚡ **Trik Cepat**: Rumus kilat, eliminasi cerdas, dan cara pengerjaan < 60 detik.
- 📖 **Bedah Bacaan**: Membedah ide pokok, kalimat utama, dan jebakan teks.
- 🎯 **Konsultasi PTN**: Target skor IRT dan strategi lolos kampus impian.

Pilih topik atau tanyakan soal apa pun yang sedang kamu pelajari!`,
    timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    mode: 'chat',
  },
];

export const AiInstinctDrawer: React.FC<AiInstinctDrawerProps> = ({
  initialQuestionContext,
  initialTargetUniversity,
  initialTargetMajor,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [mode, setMode] = useState<AiMode>('clue');
  const [questionContext, setQuestionContext] = useState<AiQuestionContext | null>(
    initialQuestionContext || null
  );
  const [targetPtn, setTargetPtn] = useState<string>(initialTargetUniversity || 'Universitas Indonesia');
  const [targetMajor, setTargetMajor] = useState<string>(initialTargetMajor || 'Teknik Informatika');

  const [messages, setMessages] = useState<AiChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showContextPreview, setShowContextPreview] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Load target PTN from localStorage if available
  useEffect(() => {
    try {
      const savedTarget = localStorage.getItem('snbt_user_target');
      if (savedTarget) {
        const parsed = JSON.parse(savedTarget);
        if (parsed.universityName) setTargetPtn(parsed.universityName);
        if (parsed.majorName) setTargetMajor(parsed.majorName);
      }
    } catch {
      // Ignore parse errors
    }
  }, []);

  // Listen for global open/close events
  useEffect(() => {
    const handleOpen = (e: CustomEvent<OpenAiInstinctDetail>) => {
      setIsOpen(true);
      setIsMinimized(false);

      const detail = e.detail || {};
      if (detail.mode) {
        setMode(detail.mode);
      }
      if (detail.question) {
        setQuestionContext(detail.question);
      }
      if (detail.prompt) {
        if (detail.autoSend) {
          executeSend(detail.prompt, detail.mode || mode, detail.question || questionContext);
        } else {
          setInput(detail.prompt);
          setTimeout(() => textareaRef.current?.focus(), 100);
        }
      }
    };

    const handleClose = () => {
      setIsOpen(false);
    };

    window.addEventListener(AI_INSTINCT_EVENT_NAME, handleOpen as EventListener);
    window.addEventListener(AI_INSTINCT_CLOSE_EVENT_NAME, handleClose as EventListener);

    return () => {
      window.removeEventListener(AI_INSTINCT_EVENT_NAME, handleOpen as EventListener);
      window.removeEventListener(AI_INSTINCT_CLOSE_EVENT_NAME, handleClose as EventListener);
    };
  }, [mode, questionContext]);

  // Auto-scroll messages
  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isMinimized, isLoading]);

  const executeSend = async (
    textToSend: string,
    currentMode: AiMode = mode,
    currentContext: AiQuestionContext | null = questionContext
  ) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsgId = `user-${Date.now()}`;
    const userMsg: AiChatMessage = {
      id: userMsgId,
      role: 'user',
      content: textToSend.trim(),
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      mode: currentMode,
      questionRef: currentContext
        ? {
            id: currentContext.id,
            subtestId: currentContext.subtestId,
            snippet: currentContext.questionText.slice(0, 80),
          }
        : undefined,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const historyPayload = messages
        .filter((m) => m.role === 'user' || m.role === 'assistant')
        .slice(-6)
        .map((m) => ({
          role: m.role as 'user' | 'assistant',
          content: m.content,
        }));

      const payload: AiInstinctRequest = {
        message: textToSend.trim(),
        mode: currentMode,
        questionContext: currentContext || undefined,
        targetUniversity: targetPtn,
        targetMajor: targetMajor,
        subtestId: currentContext?.subtestId,
        history: historyPayload,
      };

      const res = await fetch('/api/ai-instinct', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data: AiInstinctResponse = await res.json();

      const assistantMsg: AiChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        mode: currentMode,
        suggestedFollowUps: data.suggestedFollowUps,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error('Failed to communicate with AI Instinct:', err);
      // Fallback message
      const errorMsg: AiChatMessage = {
        id: `ai-err-${Date.now()}`,
        role: 'assistant',
        content: `Maaf, koneksi sementara terputus. Namun tenang, kamu tetap bisa melatih nalarmu dengan menguji prinsip dasar dan mengeliminasi pilihan yang bertentangan dengan premis soal. Silakan coba kembali sesaat lagi!`,
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        mode: currentMode,
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeSend(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      executeSend(input);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const clearChat = () => {
    if (window.confirm('Hapus seluruh riwayat percakapan dengan AI Instinct?')) {
      setMessages(INITIAL_MESSAGES);
    }
  };

  // Suggested prompt chips based on state
  const getSuggestedPrompts = () => {
    if (questionContext) {
      return [
        { label: '💡 Clue Nalar Pertama', prompt: 'Berikan clue nalar langkah pertama untuk membedah soal ini.', m: 'clue' as AiMode },
        { label: '⚡ Trik Cepat & Rumus', prompt: 'Ada trik cepat atau shortcut rumus untuk soal ini?', m: 'trick' as AiMode },
        { label: '🔍 Coret Pilihan Mustahil', prompt: 'Bagaimana cara mengeliminasi pilihan jawaban yang salah?', m: 'clue' as AiMode },
        { label: '📖 Bedah Inti Bacaan', prompt: 'Tolong bedah ide pokok dan fokus kalimat pada wacana ini.', m: 'deconstruct' as AiMode },
      ];
    }
    return [
      { label: '🎯 Tips Tembus PTN Impian', prompt: `Berapa target skor IRT dan tips lolos untuk ${targetPtn} - ${targetMajor}?`, m: 'chat' as AiMode },
      { label: '⚡ Trik Cepat < 60 Detik', prompt: 'Bagikan trik cepat dan shortcut esensial untuk UTBK SNBT.', m: 'trick' as AiMode },
      { label: '💡 Cara Melatih Nalar Logis', prompt: 'Bagaimana langkah berpikir sistematis untuk soal silogisme & analitis PU?', m: 'clue' as AiMode },
      { label: '⏱️ Manajemen Waktu 195 Menit', prompt: 'Bagaimana strategi alokasi waktu 195 menit saat ujian UTBK asli?', m: 'chat' as AiMode },
    ];
  };

  return (
    <>
      {/* Floating Launcher Button */}
      {!isOpen && (
        <div className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 ${className}`}>
          <button
            type="button"
            onClick={() => {
              setIsOpen(true);
              setIsMinimized(false);
            }}
            className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-brand-600 via-indigo-600 to-purple-600 text-white shadow-xl shadow-brand-500/30 hover:shadow-2xl hover:shadow-brand-500/40 hover:scale-105 active:scale-95 transition-all duration-300 font-medium text-sm border border-white/20"
            aria-label="Buka AI Instinct"
          >
            <div className="relative flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-amber-300 animate-spin-slow group-hover:rotate-12 transition-transform" />
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
              </span>
            </div>
            <span className="font-semibold tracking-wide">AI Instinct</span>
            <span className="hidden sm:inline-block text-xs bg-white/20 px-2 py-0.5 rounded-full backdrop-blur-sm text-indigo-100">
              Tutor Nalar
            </span>

            {/* Context attached badge indicator */}
            {questionContext && (
              <span className="absolute -top-1.5 -left-1.5 bg-amber-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow border border-white">
                1 Soal
              </span>
            )}
          </button>
        </div>
      )}

      {/* Mobile Backdrop */}
      {isOpen && !isMinimized && (
        <div
          className="sm:hidden fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Main Drawer Panel */}
      {isOpen && (
        <aside
          className={`fixed right-0 bottom-0 sm:bottom-4 sm:right-4 z-50 transition-all duration-300 ease-out flex flex-col bg-white border border-slate-200/90 shadow-2xl ${
            isMinimized
              ? 'w-72 h-14 rounded-2xl overflow-hidden'
              : 'w-full sm:w-[460px] md:w-[500px] h-[94vh] sm:h-[86vh] sm:max-h-[800px] rounded-t-2xl sm:rounded-2xl'
          } ${className}`}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-slate-900 via-indigo-950 to-brand-950 text-white select-none shrink-0 border-b border-indigo-900/50">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-indigo-500 flex items-center justify-center shadow-md shadow-brand-500/30">
                <Sparkles className="w-4 h-4 text-amber-300" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold tracking-tight">AI Instinct</h3>
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.2 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Socratic AI
                  </span>
                </div>
                {!isMinimized && (
                  <p className="text-[11px] text-slate-300">
                    Tutor Nalar & Strategi UTBK SNBT
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1">
              {!isMinimized && (
                <button
                  type="button"
                  onClick={clearChat}
                  title="Hapus riwayat chat"
                  className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsMinimized(!isMinimized)}
                title={isMinimized ? 'Perbesar' : 'Perkecil'}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                {isMinimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Tutup AI Instinct"
                className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Mode Selector Tabs */}
              <div className="px-3 py-2 bg-slate-50 border-b border-slate-200/80 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
                <button
                  type="button"
                  onClick={() => setMode('clue')}
                  className={`flex items-center gap-1.5 px-2.5 py-1.2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                    mode === 'clue'
                      ? 'bg-amber-500 text-white shadow-sm shadow-amber-500/30'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/60'
                  }`}
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Clue Nalar</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode('trick')}
                  className={`flex items-center gap-1.5 px-2.5 py-1.2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                    mode === 'trick'
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/60'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Trik Cepat</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode('deconstruct')}
                  className={`flex items-center gap-1.5 px-2.5 py-1.2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                    mode === 'deconstruct'
                      ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/30'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/60'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Bedah Teks</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode('chat')}
                  className={`flex items-center gap-1.5 px-2.5 py-1.2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                    mode === 'chat'
                      ? 'bg-purple-600 text-white shadow-sm shadow-purple-600/30'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/60'
                  }`}
                >
                  <Target className="w-3.5 h-3.5" />
                  <span>Target PTN</span>
                </button>
              </div>

              {/* Connected Question Context Banner */}
              {questionContext && (
                <div className="bg-amber-50/90 border-b border-amber-200/80 px-3 py-2 text-xs text-amber-900 shrink-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-medium truncate">
                      <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shrink-0" />
                      <span className="font-semibold text-amber-950">
                        Soal Terhubung: [{questionContext.subtestId || 'SNBT'}]
                      </span>
                      <span className="truncate text-amber-800 opacity-90">
                        {questionContext.questionText.slice(0, 45)}...
                      </span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0 ml-2">
                      <button
                        type="button"
                        onClick={() => setShowContextPreview(!showContextPreview)}
                        className="px-2 py-0.5 rounded bg-amber-200/70 hover:bg-amber-200 text-amber-950 text-[10px] font-semibold"
                      >
                        {showContextPreview ? 'Tutup' : 'Lihat'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setQuestionContext(null);
                          setShowContextPreview(false);
                        }}
                        className="p-1 text-amber-700 hover:text-amber-950 hover:bg-amber-200/60 rounded"
                        title="Lepas konteks soal"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {showContextPreview && (
                    <div className="mt-2 p-2.5 bg-white rounded-lg border border-amber-200 text-slate-800 shadow-sm space-y-1.5 max-h-48 overflow-y-auto">
                      {questionContext.passageTitle && (
                        <div className="font-bold text-xs text-brand-900">
                          {questionContext.passageTitle}
                        </div>
                      )}
                      {questionContext.passage && (
                        <div className="text-[11px] text-slate-600 italic bg-slate-50 p-2 rounded border border-slate-100">
                          {questionContext.passage.slice(0, 300)}...
                        </div>
                      )}
                      <div className="font-medium text-xs text-slate-900">
                        {questionContext.questionText}
                      </div>
                      {questionContext.options && questionContext.options.length > 0 && (
                        <div className="grid grid-cols-1 gap-1 text-[11px] pt-1">
                          {questionContext.options.map((opt, i) => {
                            const optText = typeof opt === 'string' ? opt : opt.text;
                            const optLabel = typeof opt === 'string' ? String.fromCharCode(65 + i) : (opt.id || opt.label || String.fromCharCode(65 + i));
                            return (
                              <div key={i} className="flex items-start gap-1 text-slate-700">
                                <span className="font-bold text-slate-900">{optLabel}.</span>
                                <span>{optText}</span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Chat Message Stream */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-white to-slate-50/50">
                {messages.map((msg) => {
                  const isUser = msg.role === 'user';

                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-1`}
                    >
                      <div className="flex items-center gap-1.5 px-1 text-[11px] text-slate-400">
                        {isUser ? (
                          <>
                            <span>Kamu</span>
                            <User className="w-3 h-3" />
                          </>
                        ) : (
                          <>
                            <div className="w-4 h-4 rounded-full bg-brand-600 text-white flex items-center justify-center text-[10px]">
                              <Bot className="w-2.5 h-2.5" />
                            </div>
                            <span className="font-medium text-slate-600">AI Instinct</span>
                            <span className="text-[10px] text-slate-400">• {msg.timestamp}</span>
                          </>
                        )}
                      </div>

                      <div
                        className={`group relative max-w-[92%] sm:max-w-[88%] rounded-2xl p-3.5 text-sm transition-all shadow-sm ${
                          isUser
                            ? 'bg-gradient-to-r from-brand-600 to-indigo-600 text-white rounded-tr-none'
                            : 'bg-white border border-slate-200/90 text-slate-800 rounded-tl-none shadow-slate-200/40'
                        }`}
                      >
                        {isUser ? (
                          <div className="whitespace-pre-wrap leading-relaxed text-[13px] font-normal">
                            {msg.content}
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <MathRenderer content={msg.content} />

                            {/* Copy button */}
                            <div className="flex items-center justify-end pt-2 border-t border-slate-100 mt-2">
                              <button
                                type="button"
                                onClick={() => copyToClipboard(msg.content, msg.id)}
                                className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-600 transition-colors p-1 rounded"
                                title="Salin jawaban"
                              >
                                {copiedId === msg.id ? (
                                  <>
                                    <Check className="w-3 h-3 text-emerald-500" />
                                    <span className="text-emerald-600 font-medium">Tersalin!</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>Salin</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Follow-up suggestion pills for Assistant message */}
                      {!isUser && msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1 pl-1 max-w-[90%]">
                          {msg.suggestedFollowUps.map((item, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => executeSend(item)}
                              className="text-left text-[11px] font-medium bg-white hover:bg-brand-50 text-brand-700 border border-brand-200/80 px-2.5 py-1 rounded-full transition-all hover:border-brand-300 active:scale-95 shadow-2xs"
                            >
                              💬 {item}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Loading state skeleton */}
                {isLoading && (
                  <div className="flex flex-col items-start space-y-1">
                    <div className="flex items-center gap-1.5 px-1 text-[11px] text-slate-400">
                      <div className="w-4 h-4 rounded-full bg-brand-600 text-white flex items-center justify-center">
                        <Bot className="w-2.5 h-2.5" />
                      </div>
                      <span className="font-medium text-slate-600">AI Instinct</span>
                    </div>
                    <div className="bg-white border border-slate-200/90 rounded-2xl rounded-tl-none p-3.5 shadow-sm max-w-[85%] flex items-center gap-3">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 rounded-full bg-brand-600 animate-bounce" />
                        <span className="w-2 h-2 rounded-full bg-brand-600 animate-bounce [animation-delay:0.2s]" />
                        <span className="w-2 h-2 rounded-full bg-brand-600 animate-bounce [animation-delay:0.4s]" />
                      </div>
                      <span className="text-xs text-slate-500 font-medium">
                        {mode === 'clue'
                          ? 'Menganalisis logika nalar...'
                          : mode === 'trick'
                          ? 'Menghitung jalan pintas & rumus...'
                          : mode === 'deconstruct'
                          ? 'Membedah struktur wacana...'
                          : 'Menyiapkan strategi...'}
                      </span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Suggested Prompts Shelf */}
              <div className="px-3 py-1.5 bg-slate-50 border-t border-slate-200/60 overflow-x-auto no-scrollbar shrink-0 flex items-center gap-1.5">
                {getSuggestedPrompts().map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setMode(item.m);
                      executeSend(item.prompt, item.m);
                    }}
                    className="shrink-0 text-xs font-medium bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 px-2.5 py-1 rounded-full transition-colors active:scale-95"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Chat Input Box */}
              <form
                onSubmit={handleFormSubmit}
                className="p-3 bg-white border-t border-slate-200 shrink-0"
              >
                <div className="relative flex items-end rounded-xl border border-slate-300 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-500/20 bg-slate-50/50 transition-all p-1.5">
                  <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    rows={2}
                    placeholder={
                      mode === 'clue'
                        ? 'Tanyakan petunjuk nalar (tanpa bocor jawaban)...'
                        : mode === 'trick'
                        ? 'Tanyakan trik cepat atau shortcut rumus...'
                        : mode === 'deconstruct'
                        ? 'Tanyakan bedah paragraf atau maksud penulis...'
                        : 'Tanyakan strategi SNBT atau materi...'
                    }
                    className="w-full resize-none bg-transparent px-2.5 py-1 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none max-h-28"
                  />
                  <div className="flex items-center gap-1 ml-1 pb-0.5">
                    <button
                      type="submit"
                      disabled={!input.trim() || isLoading}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-40 disabled:hover:bg-brand-600 transition-colors shadow-sm"
                      title="Kirim (Enter)"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-2 px-1 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Mode: <strong className="text-slate-600 capitalize">{mode}</strong>
                  </span>
                  <span>Enter untuk kirim • Shift+Enter baris baru</span>
                </div>
              </form>
            </>
          )}
        </aside>
      )}
    </>
  );
};

export default AiInstinctDrawer;
