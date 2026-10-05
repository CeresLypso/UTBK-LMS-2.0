'use client';

import React, { useState } from 'react';
import {
  Brain,
  Lightbulb,
  BookOpen,
  Send,
  Target,
  RefreshCw,
  Copy,
  Check,
  GraduationCap,
  FileText,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { AiMode, AiChatMessage, AiQuestionContext, AiInstinctRequest, AiInstinctResponse } from '@/types/ai';
import MathRenderer from '@/components/ai/MathRenderer';
import { cn } from '@/lib/utils';

// Preset representative HOTS questions for instant academic consultation
const PRESET_QUESTIONS: { label: string; context: AiQuestionContext }[] = [
  {
    label: 'Pengetahuan Kuantitatif: Kombinatorika & Komplemen',
    context: {
      id: 'demo-pk-1',
      subtestId: 'PK',
      subtestName: 'Pengetahuan Kuantitatif',
      topic: 'Kombinatorika & Teori Peluang',
      difficulty: 'HOTS',
      questionText:
        'Sebuah panitia beranggotakan 4 orang akan dipilih dari 7 siswa putra dan 5 siswa putri. Berapa banyak cara pemilihan panitia jika paling sedikit harus ada 2 siswa putri?',
      options: [
        { id: 'A', text: '105 cara' },
        { id: 'B', text: '210 cara' },
        { id: 'C', text: '245 cara' },
        { id: 'D', text: '260 cara' },
        { id: 'E', text: '285 cara' },
      ],
      correctAnswer: 'E',
      hints: [
        'Total kombinasi memilih 4 dari 12 orang adalah $C(12, 4) = \\frac{12 \\times 11 \\times 10 \\times 9}{4 \\times 3 \\times 2 \\times 1} = 495$.',
        'Paling sedikit 2 putri berarti lawan komplemennya adalah: 0 putri (semua putra) atau tepat 1 putri.',
        'Hitung kasus komplemen lalu kurangkan dari total 495.',
      ],
    },
  },
  {
    label: 'Penalaran Matematika: Optimasi Keuntungan Maksimum',
    context: {
      id: 'demo-pm-1',
      subtestId: 'PM',
      subtestName: 'Penalaran Matematika',
      topic: 'Aljabar & Fungsi Kuadrat Terapan',
      difficulty: 'HOTS',
      questionText:
        'Biaya produksi $x$ unit barang per hari dinyatakan oleh fungsi $B(x) = 2x^2 - 80x + 1500$ (dalam ribuan rupiah). Setiap unit barang dijual dengan harga Rp 120.000,00. Agar diperoleh keuntungan maksimum per hari, berapa unit barang yang harus diproduksi?',
      options: [
        { id: 'A', text: '40 unit' },
        { id: 'B', text: '50 unit' },
        { id: 'C', text: '60 unit' },
        { id: 'D', text: '70 unit' },
        { id: 'E', text: '80 unit' },
      ],
      correctAnswer: 'B',
      hints: [
        'Pendapatan total: $R(x) = 120x$ (dalam ribuan rupiah).',
        'Fungsi keuntungan: $U(x) = R(x) - B(x) = 120x - (2x^2 - 80x + 1500) = -2x^2 + 200x - 1500$.',
        'Titik puncak parabola $y = ax^2 + bx + c$ berada pada $x = -\\frac{b}{2a}$. Hitung $x = -\\frac{200}{2(-2)}$.',
      ],
    },
  },
  {
    label: 'Penalaran Umum: Silogisme & Logika Kausalitas',
    context: {
      id: 'demo-pu-1',
      subtestId: 'PU',
      subtestName: 'Penalaran Umum',
      topic: 'Silogisme & Kaidah De Morgan',
      difficulty: 'Sedang',
      questionText:
        'Jika tingkat inflasi naik atau suku bunga acuan dipangkas, maka daya beli masyarakat akan terpengaruh. Diketahui bahwa daya beli masyarakat tidak terpengaruh sama sekali. Simpulan yang paling tepat dan sah adalah ...',
      options: [
        { id: 'A', text: 'Tingkat inflasi turun atau suku bunga acuan dinaikkan.' },
        { id: 'B', text: 'Tingkat inflasi tidak naik dan suku bunga acuan tidak dipangkas.' },
        { id: 'C', text: 'Tingkat inflasi naik, tetapi suku bunga tidak dipangkas.' },
        { id: 'D', text: 'Suku bunga acuan naik sehingga inflasi terkendali.' },
        { id: 'E', text: 'Tidak dapat ditarik simpulan yang logis.' },
      ],
      correctAnswer: 'B',
      hints: [
        'Struktur premis implikasi: $(P \\lor Q) \\implies R$.',
        'Fakta premis kedua: $\\sim R$ (daya beli tidak terpengaruh).',
        'Berdasarkan Modus Tollens: kesimpulannya adalah $\\sim(P \\lor Q)$. Menurut hukum De Morgan, $\\sim(P \\lor Q) \\equiv \\sim P \\land \\sim Q$.',
      ],
    },
  },
];

export default function AiInstinctPage() {
  const [selectedPresetIdx, setSelectedPresetIdx] = useState<number>(0);
  const [mode, setMode] = useState<AiMode>('clue');
  const [questionContext, setQuestionContext] = useState<AiQuestionContext>(PRESET_QUESTIONS[0].context);
  const [targetPtn, setTargetPtn] = useState('Universitas Indonesia');
  const [targetMajor, setTargetMajor] = useState('Pendidikan Dokter');

  const [isCustomMode, setIsCustomMode] = useState(false);
  const [customQuestionText, setCustomQuestionText] = useState('');

  const [messages, setMessages] = useState<AiChatMessage[]>([
    {
      id: 'init-msg',
      role: 'assistant',
      content: `**Selamat datang di Layanan Asistensi Penalaran Akademik SNBT.**

Layanan ini dirancang untuk mendampingi penalaran konseptual Anda secara **sokratik** (mengembangkan daya nalar mandiri tanpa langsung membocorkan huruf jawaban):

1. **Alur Nalar Konseptual**: Memandu pemikiran langkah demi langkah dari premis awal hingga simpulan logis.
2. **Metode Cepat & Rumus (KaTeX)**: Menjelaskan prinsip dasar, rumus matematis, dan teknik eliminasi pilihan mustahil.
3. **Analisis Wacana Teks**: Membedah ide pokok, kalimat utama, koherensi antarparagraf, dan distractor wacana literasi.
4. **Evaluasi Ambang Batas PTN**: Konsultasi skor target IRT dan strategi alokasi waktu ujian.

Silakan pilih salah satu soal studi kasus di panel kiri atau ajukan pertanyaan Anda.`,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      mode: 'chat',
    },
  ]);

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleSelectPreset = (idx: number) => {
    setSelectedPresetIdx(idx);
    setIsCustomMode(false);
    const selected = PRESET_QUESTIONS[idx].context;
    setQuestionContext(selected);

    const infoMsg: AiChatMessage = {
      id: `ctx-${Date.now()}`,
      role: 'assistant',
      content: `**Soal Studi Kasus Dimuat: ${selected.subtestName} (${selected.topic})**\n\n> "${selected.questionText}"\n\nSilakan pilih fokus pembahasan atau tanyakan langkah penalaran awal.`,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      mode,
    };
    setMessages((prev) => [...prev, infoMsg]);
  };

  const handleApplyCustomQuestion = () => {
    if (!customQuestionText.trim()) return;
    const newContext: AiQuestionContext = {
      id: `custom-${Date.now()}`,
      subtestId: 'Kustom',
      subtestName: 'Soal Mandiri',
      questionText: customQuestionText.trim(),
    };
    setQuestionContext(newContext);
    setIsCustomMode(false);

    const infoMsg: AiChatMessage = {
      id: `custom-load-${Date.now()}`,
      role: 'assistant',
      content: `**Soal mandiri berhasil dimuat:**\n\n> "${customQuestionText.trim()}"\n\nBagian mana dari soal ini yang ingin Anda bedah terlebih dahulu?`,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      mode,
    };
    setMessages((prev) => [...prev, infoMsg]);
  };

  const executeSend = async (textToSend: string, activeMode: AiMode = mode) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: AiChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: textToSend.trim(),
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      mode: activeMode,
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
        mode: activeMode,
        questionContext: questionContext,
        targetUniversity: targetPtn,
        targetMajor: targetMajor,
        subtestId: questionContext?.subtestId,
        history: historyPayload,
      };

      const res = await fetch('/api/ai-instinct', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error('API request failed');

      const data: AiInstinctResponse = await res.json();

      const assistantMsg: AiChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        mode: data.mode || activeMode,
        suggestedFollowUps: data.suggestedFollowUps,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      const fallbackMsg: AiChatMessage = {
        id: `fb-${Date.now()}`,
        role: 'assistant',
        content: `**Catatan Analisis:**\n\nUntuk menyelesaikan soal tipe ini, mulailah dengan mengidentifikasi premis utama. Tuliskan formula yang relevan atau bedah bagian kalimat inti dari wacana secara berurutan.`,
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        mode: activeMode,
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6 bg-white min-h-screen">
      {/* FTUI STYLE HEADER BANNER */}
      <div className="bg-[#002b49] text-white rounded-lg p-6 sm:p-8 border-b-4 border-[#f4b41a] shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-[#001f35] border border-white/20 px-3 py-1 rounded text-xs font-bold text-[#f4b41a]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>LAYANAN KONSULTASI AKADEMIK & PENALARAN SNBT</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-black tracking-tight text-white">
              Pusat Asistensi Nalar & Bedah Soal HOTS
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Bimbingan metodologis sokratik untuk membedah alur logika, formula matematis KaTeX, dan struktur wacana teks kritis tanpa jalan pintas instan.
            </p>
          </div>

          {/* Target Student Setting Box */}
          <div className="bg-[#001f35] border border-slate-700 p-4 rounded text-xs space-y-2 self-start lg:self-auto min-w-[260px]">
            <span className="text-[10px] uppercase font-bold text-[#f4b41a] tracking-wider block">
              Parameter Konsultasi
            </span>
            <div className="space-y-1">
              <span className="text-slate-400 block text-[11px]">Universitas Tujuan:</span>
              <span className="font-bold text-white block">{targetPtn}</span>
            </div>
            <div className="space-y-1 pt-1 border-t border-slate-800">
              <span className="text-slate-400 block text-[11px]">Program Studi:</span>
              <span className="font-bold text-white block">{targetMajor}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2-COLUMN ACADEMIC LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Preset Case Studies & Mode Selector (5 Cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Mode Selector Card */}
          <div className="academic-card rounded-lg p-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Pilih Fokus Bimbingan
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setMode('clue')}
                className={cn(
                  'p-2.5 rounded border text-left transition-colors',
                  mode === 'clue'
                    ? 'bg-[#002b49] text-white border-[#001f35]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                )}
              >
                <div className="flex items-center gap-1.5 font-bold mb-0.5">
                  <Lightbulb className="w-3.5 h-3.5 text-[#f4b41a]" />
                  <span>Alur Nalar</span>
                </div>
                <p className="text-[10px] text-slate-400 leading-snug">
                  Petunjuk berpikir bertahap tanpa membocorkan kunci.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setMode('trick')}
                className={cn(
                  'p-2.5 rounded border text-left transition-colors',
                  mode === 'trick'
                    ? 'bg-[#002b49] text-white border-[#001f35]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                )}
              >
                <div className="flex items-center gap-1.5 font-bold mb-0.5">
                  <Brain className="w-3.5 h-3.5 text-[#f4b41a]" />
                  <span>Metode & Rumus</span>
                </div>
                <p className="text-[10px] text-slate-400 leading-snug">
                  Konsep dasar, formula KaTeX, dan eliminasi pilihan.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setMode('deconstruct')}
                className={cn(
                  'p-2.5 rounded border text-left transition-colors',
                  mode === 'deconstruct'
                    ? 'bg-[#002b49] text-white border-[#001f35]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                )}
              >
                <div className="flex items-center gap-1.5 font-bold mb-0.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#f4b41a]" />
                  <span>Bedah Wacana</span>
                </div>
                <p className="text-[10px] text-slate-400 leading-snug">
                  Ide pokok, koherensi paragraf, dan distractor teks.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setMode('chat')}
                className={cn(
                  'p-2.5 rounded border text-left transition-colors',
                  mode === 'chat'
                    ? 'bg-[#002b49] text-white border-[#001f35]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                )}
              >
                <div className="flex items-center gap-1.5 font-bold mb-0.5">
                  <Target className="w-3.5 h-3.5 text-[#f4b41a]" />
                  <span>Target Skor PTN</span>
                </div>
                <p className="text-[10px] text-slate-400 leading-snug">
                  Ambang batas IRT dan strategi alokasi waktu.
                </p>
              </button>
            </div>
          </div>

          {/* Preset Case Studies */}
          <div className="academic-card rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Studi Kasus Soal HOTS
              </h3>
              <button
                type="button"
                onClick={() => setIsCustomMode(!isCustomMode)}
                className="text-xs font-bold text-[#002b49] hover:underline"
              >
                {isCustomMode ? 'Pilih Preset' : '+ Soal Sendiri'}
              </button>
            </div>

            {!isCustomMode ? (
              <div className="space-y-2">
                {PRESET_QUESTIONS.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectPreset(idx)}
                    className={cn(
                      'w-full text-left p-3 rounded border text-xs transition-colors',
                      selectedPresetIdx === idx
                        ? 'border-[#002b49] bg-slate-50 font-bold text-[#002b49]'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-900">{item.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="space-y-2 text-xs">
                <textarea
                  value={customQuestionText}
                  onChange={(e) => setCustomQuestionText(e.target.value)}
                  placeholder="Tempelkan teks soal HOTS yang ingin Anda konsultasikan..."
                  rows={4}
                  className="w-full rounded border border-slate-300 p-2 text-slate-800 text-xs focus:border-[#002b49] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleApplyCustomQuestion}
                  disabled={!customQuestionText.trim()}
                  className="w-full py-2 rounded bg-[#002b49] text-white font-bold disabled:opacity-40"
                >
                  Muat Soal Mandiri
                </button>
              </div>
            )}
          </div>

          {/* Active Question Preview Box */}
          {questionContext && (
            <div className="academic-card rounded-lg p-4 space-y-2 text-xs bg-slate-50">
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-200 text-slate-500 font-semibold">
                <span>Soal Aktif: {questionContext.subtestName || questionContext.subtestId}</span>
                <span className="font-mono text-[#002b49]">Tingkat: {questionContext.difficulty || 'Standar'}</span>
              </div>
              <div className="text-slate-800 leading-relaxed pt-1">
                <MathRenderer content={questionContext.questionText} />
              </div>
              {questionContext.options && questionContext.options.length > 0 && (
                <div className="mt-2 space-y-1 pt-2 border-t border-slate-200">
                  {questionContext.options.map((opt, optIdx) => {
                    const optId = typeof opt === 'string' ? String.fromCharCode(65 + optIdx) : opt.id;
                    const optText = typeof opt === 'string' ? opt : opt.text;
                    return (
                      <div key={optId} className="text-slate-600">
                        <strong>{optId}.</strong> <MathRenderer content={optText} />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Academic Discussion Console (7 Cols) */}
        <div className="lg:col-span-7 academic-card rounded-lg overflow-hidden flex flex-col h-[720px]">
          {/* Console Header */}
          <div className="bg-slate-100 px-4 py-3 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#002b49]" />
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Konsol Diskusi Penalaran Sokratik
              </span>
            </div>
            <span className="text-[10px] font-mono text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded">
              Mode: {mode.toUpperCase()}
            </span>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white text-xs sm:text-sm">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={cn('flex flex-col', isUser ? 'items-end' : 'items-start')}
                >
                  <div
                    className={cn(
                      'max-w-[85%] rounded p-3.5 leading-relaxed border',
                      isUser
                        ? 'bg-[#002b49] text-white border-[#001728]'
                        : 'bg-slate-50 text-slate-800 border-slate-200'
                    )}
                  >
                    <MathRenderer content={msg.content} />

                    <div className="mt-2 pt-1 border-t border-slate-200/40 flex items-center justify-between text-[10px] text-slate-400">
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

                  {!isUser && msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2 max-w-[90%]">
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
              <div className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded text-xs text-slate-600">
                <span className="animate-spin inline-block h-3.5 w-3.5 border-2 border-[#002b49] border-t-transparent rounded-full" />
                <span>Menganalisis prinsip penalaran dan struktur soal...</span>
              </div>
            )}
          </div>

          {/* Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              executeSend(input);
            }}
            className="p-3 bg-slate-50 border-t border-slate-200 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tanyakan analisis konsep, pembuktian nalar, atau cara eliminasi..."
              className="flex-1 rounded border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#002b49] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="inline-flex items-center gap-1.5 rounded bg-[#002b49] px-4 py-2 text-xs font-bold text-white hover:bg-[#001f35] disabled:opacity-40 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Kirim</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
