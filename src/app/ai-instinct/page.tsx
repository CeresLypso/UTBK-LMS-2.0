'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  Brain,
  Lightbulb,
  Zap,
  BookOpen,
  Send,
  Target,
  RefreshCw,
  Copy,
  Check,
  Bot,
  User,
  HelpCircle,
  ArrowRight,
  BookMarked,
} from 'lucide-react';
import { AiMode, AiChatMessage, AiQuestionContext, AiInstinctRequest, AiInstinctResponse } from '@/types/ai';
import MathRenderer from '@/components/ai/MathRenderer';

// Preset representative HOTS questions for instant trial
const PRESET_QUESTIONS: { label: string; context: AiQuestionContext }[] = [
  {
    label: 'Pengetahuan Kuantitatif: Kombinatorika & Peluang',
    context: {
      id: 'demo-pk-1',
      subtestId: 'PK',
      subtestName: 'Pengetahuan Kuantitatif',
      topic: 'Kombinatorika & Peluang',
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
        'Total cara memilih 4 dari 12 orang adalah $C(12, 4)$.',
        'Paling sedikit 2 putri berarti bisa 2 putri, 3 putri, atau 4 putri.',
        'Atau gunakan metode komplemen: Total dikurangi kasus 0 putri dan 1 putri.',
      ],
    },
  },
  {
    label: 'Penalaran Matematika: Optimasi Biaya & Persamaan',
    context: {
      id: 'demo-pm-1',
      subtestId: 'PM',
      subtestName: 'Penalaran Matematika',
      topic: 'Aljabar & Fungsi Kuadrat',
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
        'Pendapatan: $R(x) = 120x$ (dalam ribuan rupiah).',
        'Keuntungan: $U(x) = R(x) - B(x) = 120x - (2x^2 - 80x + 1500)$.',
        'Sederhanakan persamaan $U(x)$, lalu cari titik puncak parabola atau turunan $U\'(x) = 0$.',
      ],
    },
  },
  {
    label: 'Penalaran Umum: Silogisme & Logika Kausalitas',
    context: {
      id: 'demo-pu-1',
      subtestId: 'PU',
      subtestName: 'Penalaran Umum',
      topic: 'Silogisme Logis',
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
        'Bentuk premis: $(P \\lor Q) \\implies R$.',
        'Fakta yang diketahui: $\\sim R$ (daya beli tidak terpengaruh).',
        'Gunakan aturan Modus Tollens dan hukum De Morgan: $\\sim (P \\lor Q) \\equiv \\sim P \\land \\sim Q$.',
      ],
    },
  },
  {
    label: 'Literasi Bahasa Indonesia: Ide Pokok & Analisis Teks',
    context: {
      id: 'demo-lbi-1',
      subtestId: 'LBI',
      subtestName: 'Literasi Bahasa Indonesia',
      passageTitle: 'Krisis Transisi Energi dan Ketergantungan Batubara',
      passage:
        'Pemerintah telah berkomitmen mencapai emisi nol bersih (net-zero emission) pada tahun 2060. Kendati demikian, porsi batubara dalam bauran energi nasional masih berada di atas 60%. Ketergantungan ini diperparah oleh kontrak jangka panjang pembangkit listrik tenaga uap (PLTU) yang memiliki klausul penalti finansial tinggi jika dipensiunkan dini. Akibatnya, investasi energi baru terbarukan (EBT) seperti tenaga surya dan bayu kerap tersendat di meja negosiasi tarif.',
      questionText: 'Pernyataan berikut yang paling tepat menggambarkan kendala utama transisi energi berdasarkan teks adalah ...',
      options: [
        { id: 'A', text: 'Pemerintah belum menetapkan target net-zero emission yang jelas.' },
        { id: 'B', text: 'Masyarakat belum siap mengadopsi teknologi panel surya.' },
        { id: 'C', text: 'Tingginya konsekuensi penalti finansial dari kontrak jangka panjang PLTU batubara.' },
        { id: 'D', text: 'Potensi energi terbarukan di Indonesia sangat terbatas.' },
        { id: 'E', text: 'Biaya investasi awal tenaga bayu lebih mahal daripada nuklir.' },
      ],
      correctAnswer: 'C',
      hints: [
        'Cari kalimat penjelas yang memuat hubungan sebab-akibat langsung dengan kata "diperparah oleh".',
        'Eliminasi opsi yang menyebutkan hal di luar isi teks (seperti nuklir atau ketidaksiapan masyarakat).',
      ],
    },
  },
];

export default function AiInstinctPage() {
  const [selectedPresetIdx, setSelectedPresetIdx] = useState<number>(0);
  const [mode, setMode] = useState<AiMode>('clue');
  const [questionContext, setQuestionContext] = useState<AiQuestionContext>(PRESET_QUESTIONS[0].context);
  const [targetPtn, setTargetPtn] = useState('Universitas Indonesia');
  const [targetMajor, setTargetMajor] = useState('Kedokteran');

  // Custom question input toggle
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [customQuestionText, setCustomQuestionText] = useState('');

  const [messages, setMessages] = useState<AiChatMessage[]>([
    {
      id: 'init-msg',
      role: 'assistant',
      content: `Selamat datang di **Studio AI Instinct**! 🎓

Aku adalah tutor Socratic khusus UTBK SNBT. Pilih soal latihan di sebelah kiri, atau tempelkan soal tersulitmu sendiri.

Dalam **Mode Clue Nalar**, aku akan membimbing logikamu tahap demi tahap tanpa membocorkan kuncinya. Siap menguji nalarmu?`,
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

    // Add notification in chat
    const infoMsg: AiChatMessage = {
      id: `ctx-${Date.now()}`,
      role: 'assistant',
      content: `📌 **Soal baru dimuat: ${selected.subtestName} (${selected.topic})**\n\n> "${selected.questionText}"\n\nSilakan klik salah satu mode bantuan di atas atau ajukan pertanyaan spesifik!`,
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
      content: `📌 **Soal kustom berhasil dimuat!**\n\n> "${customQuestionText.trim()}"\n\nMari kita bedah. Apa yang ingin kamu tanyakan terlebih dahulu?`,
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
        questionContext,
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

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data: AiInstinctResponse = await res.json();

      const assistantMsg: AiChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        mode: activeMode,
        suggestedFollowUps: data.suggestedFollowUps,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      const fallbackMsg: AiChatMessage = {
        id: `ai-err-${Date.now()}`,
        role: 'assistant',
        content:
          'Koneksi sedang disinkronkan. Mari periksa konsep dasarnya terlebih dahulu: perhatikan relasi antara variabel yang diketahui dengan yang dicari.',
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
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Hero */}
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-brand-950 p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-indigo-900/50">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-amber-300 text-xs font-semibold border border-white/10">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Socratic AI Study Assistant & Nalar Engine</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                AI Instinct Studio
              </h1>
              <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                Tutor cerdas berprinsip Socratic yang membimbing logikamu tanpa langsung membocorkan jawaban,
                dilengkapi rumus KaTeX kilat, bedah wacana HOTS, dan strategi tembus PTN impian.
              </p>
            </div>

            {/* Target PTN Pill Widget */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 shrink-0 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <Target className="w-4 h-4 text-rose-400" />
                <span>Target Kamu Saat Ini</span>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={targetPtn}
                  onChange={(e) => setTargetPtn(e.target.value)}
                  placeholder="PTN Impian"
                  className="bg-black/30 text-white placeholder-slate-400 text-xs rounded-lg px-2.5 py-1.5 border border-white/20 focus:outline-none focus:border-brand-400"
                />
                <input
                  type="text"
                  value={targetMajor}
                  onChange={(e) => setTargetMajor(e.target.value)}
                  placeholder="Jurusan"
                  className="bg-black/30 text-white placeholder-slate-400 text-xs rounded-lg px-2.5 py-1.5 border border-white/20 focus:outline-none focus:border-brand-400"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 2-Column Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Question Navigator & Context Loader (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            {/* Mode Selector Card */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Mode Pembimbing
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setMode('clue')}
                  className={`p-3 rounded-xl text-left transition-all border ${
                    mode === 'clue'
                      ? 'bg-amber-50 border-amber-300 shadow-sm text-amber-950'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold text-xs text-amber-700 mb-1">
                    <Lightbulb className="w-4 h-4" />
                    <span>💡 Clue Nalar</span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-snug">
                    Bimbing nalar langkah demi langkah tanpa bocor kunci.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setMode('trick')}
                  className={`p-3 rounded-xl text-left transition-all border ${
                    mode === 'trick'
                      ? 'bg-indigo-50 border-indigo-300 shadow-sm text-indigo-950'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold text-xs text-indigo-700 mb-1">
                    <Zap className="w-4 h-4" />
                    <span>⚡ Trik Cepat</span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-snug">
                    Shortcut, eliminasi opsi cerdas & rumus kilat.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setMode('deconstruct')}
                  className={`p-3 rounded-xl text-left transition-all border ${
                    mode === 'deconstruct'
                      ? 'bg-emerald-50 border-emerald-300 shadow-sm text-emerald-950'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold text-xs text-emerald-700 mb-1">
                    <BookOpen className="w-4 h-4" />
                    <span>📖 Bedah Bacaan</span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-snug">
                    Petakan ide pokok, koherensi kalimat & jebakan teks.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setMode('chat')}
                  className={`p-3 rounded-xl text-left transition-all border ${
                    mode === 'chat'
                      ? 'bg-purple-50 border-purple-300 shadow-sm text-purple-950'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold text-xs text-purple-700 mb-1">
                    <Target className="w-4 h-4" />
                    <span>🎯 Target PTN</span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-snug">
                    Analisis skor IRT, peluang lolos, dan jadwal belajar.
                  </p>
                </button>
              </div>
            </div>

            {/* Presets & Custom Question Card */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <BookMarked className="w-4 h-4 text-brand-600" />
                  <span>Katalog Soal Latihan HOTS</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setIsCustomMode(!isCustomMode)}
                  className="text-xs font-semibold text-brand-600 hover:text-brand-700"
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
                      className={`w-full text-left p-3 rounded-xl transition-all border flex items-center justify-between ${
                        selectedPresetIdx === idx
                          ? 'bg-brand-50/70 border-brand-300 text-brand-950 shadow-2xs'
                          : 'bg-slate-50/60 border-slate-200/80 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-bold text-slate-900">
                          {item.label}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5 truncate max-w-xs">
                          {item.context.questionText}
                        </div>
                      </div>
                      <span className="text-xs font-bold text-brand-600 ml-2">
                        {selectedPresetIdx === idx ? 'Aktif' : 'Pilih'}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Tempelkan soal dari modul, try out bimbel, atau sekolah yang ingin kamu diskusikan:
                  </p>
                  <textarea
                    rows={4}
                    value={customQuestionText}
                    onChange={(e) => setCustomQuestionText(e.target.value)}
                    placeholder="Tulis atau tempel teks soal di sini..."
                    className="w-full text-xs p-3 rounded-xl border border-slate-300 focus:outline-none focus:border-brand-500"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCustomQuestion}
                    className="w-full py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold transition-colors shadow-sm"
                  >
                    Muat Soal Mandiri
                  </button>
                </div>
              )}

              {/* Active Question Preview Box */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>Pratinjau Soal Aktif</span>
                  <span className="px-2 py-0.5 bg-brand-100 text-brand-700 rounded-full font-bold text-[10px]">
                    {questionContext.subtestId || 'SNBT'}
                  </span>
                </div>
                {questionContext.passageTitle && (
                  <div className="text-xs font-bold text-slate-900">
                    {questionContext.passageTitle}
                  </div>
                )}
                {questionContext.passage && (
                  <div className="text-[11px] text-slate-600 italic bg-white p-2.5 rounded-lg border border-slate-200/60 max-h-32 overflow-y-auto">
                    {questionContext.passage}
                  </div>
                )}
                <div className="text-xs font-medium text-slate-800 leading-relaxed">
                  <MathRenderer content={questionContext.questionText} />
                </div>
                {questionContext.options && questionContext.options.length > 0 && (
                  <div className="space-y-1.5 pt-1 border-t border-slate-200/60">
                    {questionContext.options.map((opt, i) => {
                      const optLabel = typeof opt === 'string' ? String.fromCharCode(65 + i) : (opt.id || String.fromCharCode(65 + i));
                      const optText = typeof opt === 'string' ? opt : opt.text;
                      return (
                        <div key={i} className="flex items-start gap-1.5 text-xs text-slate-700">
                          <span className="font-bold text-slate-900 shrink-0">{optLabel}.</span>
                          <span className="leading-tight"><MathRenderer content={optText} /></span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Chat Console (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col h-[760px] overflow-hidden">
            {/* Console Header */}
            <div className="px-5 py-3.5 bg-gradient-to-r from-slate-900 to-indigo-950 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
                  <Brain className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold flex items-center gap-1.5">
                    <span>Socratic Dialogue</span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded border border-emerald-500/30">
                      Aktif
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-300">
                    Mode: <strong className="capitalize text-amber-300">{mode}</strong>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setMessages([messages[0]])}
                className="text-xs text-slate-400 hover:text-white flex items-center gap-1 px-2.5 py-1 rounded bg-white/10 hover:bg-white/15 transition-colors"
                title="Mulai sesi baru"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {/* Chat Messages Log */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/40">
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
                          <Bot className="w-3.5 h-3.5 text-brand-600" />
                          <span className="font-semibold text-slate-600">AI Instinct</span>
                          <span>• {msg.timestamp}</span>
                        </>
                      )}
                    </div>

                    <div
                      className={`max-w-[90%] rounded-2xl p-4 text-sm shadow-sm ${
                        isUser
                          ? 'bg-gradient-to-r from-brand-600 to-indigo-600 text-white rounded-tr-none'
                          : 'bg-white border border-slate-200/90 text-slate-800 rounded-tl-none shadow-slate-200/50'
                      }`}
                    >
                      {isUser ? (
                        <div className="whitespace-pre-wrap">{msg.content}</div>
                      ) : (
                        <div className="space-y-2">
                          <MathRenderer content={msg.content} />
                          <div className="flex justify-end pt-2 border-t border-slate-100 mt-2">
                            <button
                              type="button"
                              onClick={() => copyToClipboard(msg.content, msg.id)}
                              className="text-[11px] text-slate-400 hover:text-slate-600 inline-flex items-center gap-1"
                            >
                              {copiedId === msg.id ? (
                                <>
                                  <Check className="w-3 h-3 text-emerald-500" />
                                  <span className="text-emerald-600">Tersalin</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" />
                                  <span>Salin Penjelasan</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    {!isUser && msg.suggestedFollowUps && (
                      <div className="flex flex-wrap gap-1.5 pt-1 pl-1 max-w-[90%]">
                        {msg.suggestedFollowUps.map((item, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => executeSend(item)}
                            className="text-left text-[11px] font-medium bg-white hover:bg-brand-50 text-brand-700 border border-brand-200 px-2.5 py-1 rounded-full transition-all"
                          >
                            💬 {item}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex flex-col items-start space-y-1">
                  <div className="flex items-center gap-1.5 px-1 text-[11px] text-slate-400">
                    <Bot className="w-3.5 h-3.5 text-brand-600" />
                    <span className="font-semibold text-slate-600">AI Instinct</span>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-none p-3.5 shadow-sm flex items-center gap-2.5 text-xs text-slate-500">
                    <span className="w-2 h-2 rounded-full bg-brand-600 animate-ping" />
                    <span>AI sedang membedah nalar & menyusun petunjuk...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Action Suggested Chips */}
            <div className="px-4 py-2 bg-slate-100/70 border-t border-slate-200/80 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
              <button
                type="button"
                onClick={() => executeSend('Berikan clue nalar langkah pertama untuk membedah soal ini.', 'clue')}
                className="shrink-0 text-xs font-semibold bg-white hover:bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 rounded-full transition-colors flex items-center gap-1"
              >
                <Lightbulb className="w-3 h-3 text-amber-500" />
                <span>💡 Clue Pertama</span>
              </button>
              <button
                type="button"
                onClick={() => executeSend('Ada trik cepat atau shortcut rumus untuk soal ini?', 'trick')}
                className="shrink-0 text-xs font-semibold bg-white hover:bg-indigo-50 text-indigo-800 border border-indigo-200 px-3 py-1 rounded-full transition-colors flex items-center gap-1"
              >
                <Zap className="w-3 h-3 text-indigo-500" />
                <span>⚡ Trik Cepat</span>
              </button>
              <button
                type="button"
                onClick={() => executeSend('Bagaimana cara mengeliminasi pilihan yang salah?', 'clue')}
                className="shrink-0 text-xs font-semibold bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-3 py-1 rounded-full transition-colors"
              >
                🔍 Eliminasi Opsi
              </button>
              <button
                type="button"
                onClick={() => executeSend(`Bagaimana strategi lolos ${targetPtn} - ${targetMajor}?`, 'chat')}
                className="shrink-0 text-xs font-semibold bg-white hover:bg-purple-50 text-purple-800 border border-purple-200 px-3 py-1 rounded-full transition-colors flex items-center gap-1"
              >
                <Target className="w-3 h-3 text-purple-500" />
                <span>🎯 Tips Lolos PTN</span>
              </button>
            </div>

            {/* Console Input Form */}
            <form onSubmit={(e) => { e.preventDefault(); executeSend(input); }} className="p-4 bg-white border-t border-slate-200 shrink-0">
              <div className="relative flex items-center rounded-xl border border-slate-300 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-500/20 bg-slate-50/50 transition-all p-1.5">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={`Ketik pertanyaan tentang soal ini dalam mode ${mode}...`}
                  className="w-full bg-transparent px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-40 transition-colors shrink-0 shadow-sm"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
