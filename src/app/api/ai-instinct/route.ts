import { NextRequest, NextResponse } from 'next/server';
import { AiInstinctRequest, AiInstinctResponse, AiMode } from '@/types/ai';
import { generateFallbackAiResponse } from '@/lib/ai/fallback-engine';

export const runtime = 'nodejs';

function buildSystemPrompt(mode: AiMode, targetUniversity?: string, targetMajor?: string): string {
  const ptnInfo = targetUniversity ? `Target Siswa: ${targetUniversity}${targetMajor ? ` - ${targetMajor}` : ''}.` : '';

  const baseInstructions = `Kamu adalah "AI Instinct", asisten belajar Socratic AI resmi untuk platform UTBK SNBT Indonesia.
Tujuan utamamu adalah mendidik dan mempertajam nalar kritis calon mahasiswa pejuang PTN (UI, ITB, UGM, Unair, ITS, dll).
${ptnInfo}
Gunakan Bahasa Indonesia yang edukatif, hangat, cerdas, terstruktur, dan memotivasi.
Bila menyajikan rumus matematika, WAJIB gunakan format LaTeX: inline dengan $rumus$ dan display dengan $$rumus$$.
Gunakan markdown tajam (bullet points, bold, headings).`;

  switch (mode) {
    case 'clue':
      return `${baseInstructions}

=== MODE: CLUE NALAR (SOCRATIC TUTORING) ===
ATURAN UTAMA: DILARANG KERAS MEMBOCORKAN HURUF JAWABAN (A, B, C, D, E) ATAU JAWABAN AKHIR SECARA LANGSUNG!
Tugasmu:
1. Pahami premis soal dan petakan variabel penting.
2. Berikan 2-3 langkah nalar logis untuk mengarahkan siswa berpikir mandiri.
3. Beri petunjuk bagaimana cara mengeliminasi minimal 1-2 pilihan jawaban yang mustahil/kontradiktif.
4. Akhiri selalu dengan satu "Pertanyaan Pemantik" yang menantang siswa untuk mengambil langkah berikutnya.`;

    case 'trick':
      return `${baseInstructions}

=== MODE: TRIK CEPAT (SMART SHORTCUT & HEURISTICS) ===
Tugasmu:
1. Berikan cara cepat / jalan pintas (shortcut) yang memangkas waktu pengerjaan menjadi kurang dari 60 detik.
2. Jelaskan konsep fundamental di balik trik tersebut agar siswa tidak sekadar menghafal rumus buta.
3. Paparkan teknik eliminasi opsi cerdas (misal: analisis paritas, nilai batas ekstrem, substitusi angka pintar, analisis ordo).
4. Tuliskan rumus ringkasnya dengan KaTeX ($...$ atau $$...$$).`;

    case 'deconstruct':
      return `${baseInstructions}

=== MODE: BEDAH BACAAN (LITERACY & PASSAGE DECONSTRUCTION) ===
Tugasmu (khusus materi PBM, PPU, Literasi Bahasa Indonesia, & Literasi Bahasa Inggris):
1. Bedah Ide Pokok / Gagasan Utama teks secara jernih.
2. Urai alur logika paragraf (deduktif/induktif), kohesi, dan kata transisi kunci.
3. Bedah kalimat yang ditanyakan dalam soal: apa makna tersurat vs makna tersirat (inference)?
4. Identifikasi jebakan distractor (pilihan pengecoh) yang sering mengecoh peserta.`;

    case 'chat':
    default:
      return `${baseInstructions}

=== MODE: KONSULTASI STRATEGI & TUTOR BEBAS ===
Tugasmu:
1. Berikan jawaban komprehensif terkait persiapan UTBK SNBT, materi 7 subtest, target skor IRT (Item Response Theory), manajemen waktu, dan strategi belajar.
2. Berikan dorongan motivasi mental dan tips praktis agar siswa tetap konsisten belajar.`;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body: AiInstinctRequest = await req.json();

    const {
      message = '',
      mode = 'clue',
      questionContext,
      targetUniversity,
      targetMajor,
      subtestId,
      history = [],
    } = body;

    // Check for Gemini API key
    const apiKey =
      process.env.GEMINI_API_KEY ||
      process.env.NEXT_PUBLIC_GEMINI_API_KEY ||
      process.env.GOOGLE_API_KEY;

    if (!apiKey) {
      // Graceful fallback when API key is not configured
      const fallbackData = generateFallbackAiResponse(body);
      return NextResponse.json(fallbackData, { status: 200 });
    }

    // Prepare prompt with question context if present
    const systemPrompt = buildSystemPrompt(mode, targetUniversity, targetMajor);

    let contextAugmentation = '';
    if (questionContext) {
      contextAugmentation += `\n\n[KONTEKS SOAL YANG SEDANG DIBAHAS]:\n`;
      if (questionContext.subtestId || subtestId) {
        contextAugmentation += `Subtest: ${questionContext.subtestId || subtestId}\n`;
      }
      if (questionContext.topic) {
        contextAugmentation += `Topik: ${questionContext.topic}\n`;
      }
      if (questionContext.difficulty) {
        contextAugmentation += `Tingkat Kesulitan: ${questionContext.difficulty}\n`;
      }
      if (questionContext.passageTitle) {
        contextAugmentation += `Judul Bacaan: ${questionContext.passageTitle}\n`;
      }
      if (questionContext.passage) {
        contextAugmentation += `Teks Bacaan:\n"""\n${questionContext.passage}\n"""\n`;
      }
      contextAugmentation += `Teks Pertanyaan:\n${questionContext.questionText}\n`;

      if (questionContext.options && questionContext.options.length > 0) {
        contextAugmentation += `Pilihan Jawaban:\n`;
        questionContext.options.forEach((opt, idx) => {
          if (typeof opt === 'string') {
            const letter = String.fromCharCode(65 + idx);
            contextAugmentation += `${letter}. ${opt}\n`;
          } else {
            contextAugmentation += `${opt.id || opt.label || String.fromCharCode(65 + idx)}. ${opt.text}\n`;
          }
        });
      }

      if (mode !== 'clue') {
        if (questionContext.correctAnswer) {
          contextAugmentation += `(Referensi Kunci Jawaban Resmi: ${questionContext.correctAnswer})\n`;
        }
        if (questionContext.explanation) {
          contextAugmentation += `(Referensi Pembahasan: ${questionContext.explanation})\n`;
        }
      } else {
        contextAugmentation += `[CATATAN PENTING: Untuk Mode Clue Nalar, JANGAN sebutkan huruf kunci jawaban! Berikan petunjuk logika Socratic.]\n`;
      }
    }

    // Build Gemini contents array
    const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

    // Include recent history (up to last 6 messages)
    const recentHistory = history.slice(-6);
    for (const h of recentHistory) {
      contents.push({
        role: h.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: h.content }],
      });
    }

    // Add current user prompt augmented with context
    const fullUserMessage = contextAugmentation
      ? `${contextAugmentation}\n\nPermintaan Siswa:\n${message || 'Bantu saya memahami soal ini sesuai mode yang dipilih.'}`
      : message;

    contents.push({
      role: 'user',
      parts: [{ text: fullUserMessage }],
    });

    // Call Google Gemini API
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

    const geminiRes = await fetch(geminiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: systemPrompt }],
        },
        contents,
        generationConfig: {
          temperature: mode === 'clue' ? 0.6 : 0.4,
          topP: 0.95,
          maxOutputTokens: 1200,
        },
      }),
    });

    if (!geminiRes.ok) {
      console.warn(`Gemini API returned status ${geminiRes.status}, falling back to intelligent knowledge engine.`);
      const fallbackData = generateFallbackAiResponse(body);
      return NextResponse.json(fallbackData, { status: 200 });
    }

    const geminiJson = await geminiRes.json();
    const generatedText =
      geminiJson.candidates?.[0]?.content?.parts?.[0]?.text || '';

    if (!generatedText) {
      const fallbackData = generateFallbackAiResponse(body);
      return NextResponse.json(fallbackData, { status: 200 });
    }

    // Generate smart follow-up suggestions based on mode
    let suggestedFollowUps: string[] = [];
    if (mode === 'clue') {
      suggestedFollowUps = [
        'Bantu eliminasi opsi yang paling kontradiktif',
        'Tunjukkan kata kunci pentingnya',
        'Apa rumus atau konsep dasar yang dipakai?',
      ];
    } else if (mode === 'trick') {
      suggestedFollowUps = [
        'Ada trik lain untuk tipe soal ini?',
        'Bagaimana cara membuktikan rumusnya?',
        'Beri contoh soal variasi yang mirip',
      ];
    } else if (mode === 'deconstruct') {
      suggestedFollowUps = [
        'Apa inti kalimat utamanya?',
        'Mana bukti argumen di teks?',
        'Jelaskan makna istilah yang sulit',
      ];
    } else {
      suggestedFollowUps = [
        'Berapa target skor IRT untuk jurusan saya?',
        'Tips konsistensi belajar UTBK harian',
        'Trik mengerjakan soal dalam 60 detik',
      ];
    }

    const responsePayload: AiInstinctResponse = {
      reply: generatedText,
      mode,
      suggestedFollowUps,
      fallbackUsed: false,
      modelUsed: 'gemini-1.5-flash',
    };

    return NextResponse.json(responsePayload, { status: 200 });
  } catch (error) {
    console.error('Error in /api/ai-instinct route:', error);
    // In case of unexpected server error, fall back gracefully
    try {
      const fallbackData = generateFallbackAiResponse({
        message: 'Bantuan soal SNBT',
        mode: 'clue',
      });
      return NextResponse.json(fallbackData, { status: 200 });
    } catch {
      return NextResponse.json(
        {
          reply: 'Maaf, terjadi gangguan sementara pada koneksi AI Instinct. Silakan coba kembali sesaat lagi.',
          mode: 'chat',
          fallbackUsed: true,
        },
        { status: 200 }
      );
    }
  }
}
