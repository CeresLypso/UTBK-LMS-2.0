'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Brain,
  Lightbulb,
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
  GraduationCap,
  ShieldCheck,
  FileText,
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
import { cn } from '@/lib/utils';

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
    content: `**Selamat datang di Layanan Asistensi Penalaran Akademik SNBT.**

Layanan ini dirancang untuk mendampingi pemahaman konseptual Anda secara **sokratik** (mengembangkan daya nalar mandiri tanpa langsung membocorkan huruf jawaban):

1. **Alur Nalar Konseptual**: Memandu pemikiran langkah demi langkah dari premis awal hingga simpulan logis.
2. **Metode Cepat & Rumus (KaTeX)**: Menjelaskan prinsip dasar, rumus matematis, dan teknik eliminasi pilihan mustahil.
3. **Analisis Wacana Teks**: Membedah ide pokok, kalimat utama, koherensi antarparagraf, dan distractor wacana literasi.
4. **Evaluasi Ambang Batas PTN**: Konsultasi skor target IRT dan strategi alokasi waktu ujian.

Silakan pilih fokus pembahasan atau tanyakan soal yang sedang Anda pelajari.`,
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
  const [targetMajor, setTargetMajor] = useState<string>(initialTargetMajor || 'Pendidikan Dokter');

  const [messages, setMessages] = useState<AiChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showContextPreview, setShowContextPreview] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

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

  useEffect(() => {
    const handleOpenEvent = (event: Event) => {
      const customEvent = event as CustomEvent<OpenAiInstinctDetail>;
      const detail = customEvent.detail || {};

      if (detail.questionContext) {
        setQuestionContext(detail.questionContext);
        setShowContextPreview(true);
      }
      if (detail.targetUniversity) setTargetPtn(detail.targetUniversity);
      if (detail.targetMajor) setTargetMajor(detail.targetMajor);
      if (detail.mode) setMode(detail.mode);

      setIsOpen(true);
      setIsMinimized(false);

      if (detail.autoTriggerPrompt) {
        setTimeout(() => {
          executeSend(detail.autoTriggerPrompt!, detail.mode || 'clue', detail.questionContext);
        }, 150);
      }
    };

    const handleCloseEvent = () => setIsOpen(false);

    window.addEventListener(AI_INSTINCT_EVENT_NAME, handleOpenEvent);
    window.addEventListener(AI_INSTINCT_CLOSE_EVENT_NAME, handleCloseEvent);

    return () => {
      window.removeEventListener(AI_INSTINCT_EVENT_NAME, handleOpenEvent);
      window.removeEventListener(AI_INSTINCT_CLOSE_EVENT_NAME, handleCloseEvent);
    };
  }, [messages, mode, questionContext, targetPtn, targetMajor]);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isMinimized, isLoading]);

  const executeSend = async (
    userText: string,
    overrideMode?: AiMode,
    overrideContext?: AiQuestionContext | null
  ) => {
    const textToSend = userText.trim();
    if (!textToSend || isLoading) return;

    const currentMode = overrideMode || mode;
    const currentContext = overrideContext !== undefined ? overrideContext : questionContext;

    const userMessage: AiChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      mode: currentMode,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const requestPayload: AiInstinctRequest = {
        message: textToSend,
        mode: currentMode,
        questionContext: currentContext || undefined,
        targetUniversity: targetPtn,
        targetMajor: targetMajor,
        subtestId: currentContext?.subtestId,
        history: messages
          .filter((m) => m.id !== 'welcome-msg' && (m.role === 'user' || m.role === 'assistant'))
          .slice(-6)
          .map((m) => ({ role: m.role as 'user' | 'assistant', content: m.content })),
      };

      const response = await fetch('/api/ai-instinct', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestPayload),
      });

      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}`);
      }

      const data: AiInstinctResponse = await response.json();

      const assistantMessage: AiChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        mode: data.mode || currentMode,
        suggestedFollowUps: data.suggestedFollowUps,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      const errorMessage: AiChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: `**Catatan Analisis:**\n\nUntuk menyelesaikan soal tipe ini, mulailah dengan mengidentifikasi premis utama. Bedah bagian teks yang paling relevan atau tuliskan variabel-variabel yang diketahui secara berurutan.`,
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        mode: currentMode,
      };
      setMessages((prev) => [...prev, errorMessage]);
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
    setMessages(INITIAL_MESSAGES);
  };

  const detachContext = () => {
    setQuestionContext(null);
    setShowContextPreview(false);
  };

  const modeButtons: { mode: AiMode; label: string; icon: React.ReactNode }[] = [
    { mode: 'clue', label: 'Alur Nalar', icon: <Lightbulb className="w-3.5 h-3.5" /> },
    { mode: 'trick', label: 'Metode & Rumus', icon: <Brain className="w-3.5 h-3.5" /> },
    { mode: 'deconstruct', label: 'Bedah Wacana', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { mode: 'chat', label: 'Target PTN', icon: <Target className="w-3.5 h-3.5" /> },
  ];

  return (
    <>
      {/* FTUI Academic Style Launcher Button */}
      {!isOpen && (
        <div className={`fixed bottom-6 right-6 z-50 ${className}`}>
          <button
            type="button"
            onClick={() => {
              setIsOpen(true);
              setIsMinimized(false);
            }}
            className="flex items-center gap-2.5 px-4 py-3 rounded-lg bg-[#002b49] text-white shadow-xl hover:bg-[#001f35] border-2 border-[#f4b41a] transition-all font-semibold text-xs tracking-wide"
            aria-label="Buka Asistensi Penalaran"
          >
            <div className="flex h-6 w-6 items-center justify-center rounded bg-[#f4b41a] text-[#002b49]">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block font-bold">Asistensi Penalaran</span>
              <span className="text-[10px] text-[#f4b41a] font-normal">Tutor Sokratik SNBT</span>
            </div>
            {questionContext && (
              <span className="bg-[#f4b41a] text-[#002b49] text-[10px] font-black px-1.5 py-0.5 rounded ml-1">
                Konteks Soal Aktif
              </span>
            )}
          </button>
        </div>
      )}

      {/* Main Panel */}
      {isOpen && (
        <aside
          className={`fixed right-0 bottom-0 sm:bottom-6 sm:right-6 z-50 transition-all duration-200 flex flex-col bg-white border border-slate-300 shadow-2xl rounded-t-lg sm:rounded-lg overflow-hidden ${
            isMinimized
              ? 'w-80 h-14'
              : 'w-full sm:w-[480px] h-[92vh] sm:h-[82vh] sm:max-h-[760px]'
          } ${className}`}
        >
          {/* Institutional Header (Deep Navy & UI Gold) */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#002b49] text-white border-b-2 border-[#f4b41a] shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded bg-[#001f35] border border-[#f4b41a] flex items-center justify-center text-[#f4b41a]">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xs font-bold font-serif tracking-wider uppercase text-white">
                    Asistensi Penalaran Akademik
                  </h3>
                  <span className="text-[9px] font-bold bg-[#f4b41a] text-[#002b49] px-1.5 py-0.2 rounded-xs">
                    SNPMB
                  </span>
                </div>
                {!isMinimized && (
                  <p className="text-[10px] text-slate-300">
                    Bimbingan Metodologis Soal HOTS & Konsep Nalar
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1 text-slate-300">
              {!isMinimized && (
                <button
                  type="button"
                  onClick={clearChat}
                  title="Hapus riwayat konsultasi"
                  className="p-1.5 hover:text-white hover:bg-white/10 rounded transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsMinimized(!isMinimized)}
                title={isMinimized ? 'Perbesar' : 'Perkecil'}
                className="p-1.5 hover:text-white hover:bg-white/10 rounded transition-colors"
              >
                {isMinimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Tutup panel"
                className="p-1.5 hover:text-white hover:bg-white/10 rounded transition-colors ml-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Question Context Banner */}
              {questionContext && (
                <div className="bg-slate-50 border-b border-slate-200 px-3.5 py-2 shrink-0">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5 truncate">
                      <FileText className="w-3.5 h-3.5 text-[#002b49] shrink-0" />
                      <span className="font-bold text-[#002b49]">
                        Terhubung dengan Soal {(questionContext.subtestId || 'SNBT').toUpperCase()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setShowContextPreview(!showContextPreview)}
                        className="text-[11px] font-bold text-slate-600 hover:text-[#002b49]"
                      >
                        {showContextPreview ? 'Sembunyikan' : 'Lihat Soal'}
                      </button>
                      <button
                        type="button"
                        onClick={detachContext}
                        className="text-[11px] text-slate-400 hover:text-rose-600"
                        title="Lepas konteks soal"
                      >
                        ✕
                      </button>
                    </div>
                  </div>

                  {showContextPreview && (
                    <div className="mt-2 p-2 bg-white rounded border border-slate-200 text-xs text-slate-700 max-h-32 overflow-y-auto">
                      <MathRenderer content={questionContext.questionText} />
                    </div>
                  )}
                </div>
              )}

              {/* Academic Mode Selector Strip */}
              <div className="bg-slate-100 border-b border-slate-200 p-2 flex items-center gap-1 shrink-0 overflow-x-auto">
                {modeButtons.map((btn) => (
                  <button
                    key={btn.mode}
                    type="button"
                    onClick={() => setMode(btn.mode)}
                    className={cn(
                      'flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rounded transition-colors whitespace-nowrap',
                      mode === btn.mode
                        ? 'bg-[#002b49] text-[#f4b41a]'
                        : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
                    )}
                  >
                    {btn.icon}
                    <span>{btn.label}</span>
                  </button>
                ))}
              </div>

              {/* Chat Conversation Scroll Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
                {messages.map((msg) => {
                  const isUser = msg.role === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={cn(
                        'flex flex-col',
                        isUser ? 'items-end' : 'items-start'
                      )}
                    >
                      <div
                        className={cn(
                          'max-w-[88%] rounded-lg p-3.5 text-xs sm:text-sm leading-relaxed border',
                          isUser
                            ? 'bg-[#002b49] text-white border-[#001f35]'
                            : 'bg-white text-slate-800 border-slate-200 shadow-xs'
                        )}
                      >
                        <MathRenderer content={msg.content} />

                        <div className="mt-2 pt-1 border-t border-slate-100/30 flex items-center justify-between text-[10px] text-slate-400">
                          <span>{msg.timestamp}</span>
                          {!isUser && (
                            <button
                              type="button"
                              onClick={() => copyToClipboard(msg.content, msg.id)}
                              className="hover:text-slate-700 flex items-center gap-1"
                            >
                              {copiedId === msg.id ? (
                                <>
                                  <Check className="w-3 h-3 text-emerald-600" />
                                  <span>Tersalin</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" />
                                  <span>Salin</span>
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Suggested Follow-Ups */}
                      {!isUser && msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2 max-w-[90%]">
                          {msg.suggestedFollowUps.map((item, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => executeSend(item)}
                              className="text-left text-[11px] font-medium bg-white hover:bg-slate-100 text-[#002b49] border border-slate-300 px-2.5 py-1 rounded transition-colors"
                            >
                              • {item}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}

                {isLoading && (
                  <div className="flex items-center gap-2 p-3 bg-white border border-slate-200 rounded text-xs text-slate-600">
                    <span className="animate-spin inline-block h-3.5 w-3.5 border-2 border-[#002b49] border-t-transparent rounded-full" />
                    <span>Menganalisis konsep dan struktur nalar...</span>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Form */}
              <form
                onSubmit={handleFormSubmit}
                className="p-3 bg-white border-t border-slate-200 shrink-0"
              >
                <div className="flex items-center gap-2 border border-slate-300 rounded p-1.5 focus-within:border-[#002b49] bg-slate-50">
                  <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    rows={1}
                    placeholder="Ketik pertanyaan nalar, konsep materi, atau strategi..."
                    className="w-full resize-none bg-transparent px-2 py-1 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    className="inline-flex items-center justify-center px-3 py-1.5 rounded bg-[#002b49] text-white hover:bg-[#001f35] disabled:opacity-40 font-bold text-xs transition-colors shrink-0"
                  >
                    <Send className="w-3.5 h-3.5 mr-1" />
                    <span>Kirim</span>
                  </button>
                </div>
                <div className="mt-1 flex items-center justify-between text-[10px] text-slate-500 px-1">
                  <span>Standar Pembinaan Nalar BPPP SNPMB</span>
                  <span>Enter kirim • Shift+Enter baris baru</span>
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
