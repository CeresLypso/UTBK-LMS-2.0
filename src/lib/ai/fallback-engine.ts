import { AiInstinctRequest, AiInstinctResponse, AiMode } from '@/types/ai';

export function generateFallbackAiResponse(req: AiInstinctRequest): AiInstinctResponse {
  const { mode, message, questionContext, targetUniversity, targetMajor, subtestId } = req;
  const lowerMsg = message.toLowerCase();

  // If question context is provided, handle question-specific tutoring
  if (questionContext && questionContext.questionText) {
    return handleQuestionContext(req);
  }

  // Handle PTN Target / Strategy queries
  if (
    lowerMsg.includes('ptn') ||
    lowerMsg.includes('target') ||
    lowerMsg.includes('lolos') ||
    lowerMsg.includes('skor') ||
    lowerMsg.includes('ui') ||
    lowerMsg.includes('itb') ||
    lowerMsg.includes('ugm') ||
    lowerMsg.includes('unair') ||
    lowerMsg.includes('its') ||
    lowerMsg.includes('tips') ||
    targetUniversity
  ) {
    return handlePtnStrategyQuery(req);
  }

  // Handle Subtest-specific general questions
  if (
    lowerMsg.includes('pu') ||
    lowerMsg.includes('penalaran umum') ||
    lowerMsg.includes('pk') ||
    lowerMsg.includes('kuantitatif') ||
    lowerMsg.includes('pbm') ||
    lowerMsg.includes('ppu') ||
    lowerMsg.includes('literasi') ||
    lowerMsg.includes('pm') ||
    lowerMsg.includes('matematika')
  ) {
    return handleSubtestGuideQuery(req);
  }

  // Mode-based general responses
  if (mode === 'clue') {
    return {
      mode: 'clue',
      reply: `### 💡 Panduan Nalar Socratic SNBT

Untuk mengasah daya nalar kamu dalam menghadapi tipe soal ini, ikuti kerangka berpikir 3 langkah berikut:

1. **Identifikasi Variabel & Premis Kunci:**
   Tentukan apa yang *diketahui* dan apa yang *ditanyakan*. Seringkali UTBK menyertakan informasi pengalih (*distractor*) yang tidak relevan secara matematis atau logis.
2. **Cari Hubungan Kausalitas atau Aturan Pola:**
   - Apakah relasinya proporsional langsung ($x \\propto y$) atau berbalik nilai ($x \\propto \\frac{1}{y}$)?
   - Jika ini soal silogisme/penalaran logis: periksa apakah ada bentuk ekuivalensi kontraposisi ($P \\implies Q \\equiv \\sim Q \\implies \\sim P$).
3. **Pertanyaan Pemantik untuk Kamu:**
   *Apa syarat mutlak agar kesimpulan atau nilai yang kamu cari menjadi valid? Manakah opsi jawaban yang langsung gugur saat diuji batas ekstremnya?*

Silakan pilih satu opsi yang ingin kamu eliminasi terlebih dahulu, atau lampirkan teks soal spesifik agar kita bedah bersama!`,
      suggestedFollowUps: [
        'Bantu eliminasi 2 opsi yang paling mustahil',
        'Tunjukkan kata kunci dari soal ini',
        'Bagaimana cara membuktikan premisnya?',
      ],
      fallbackUsed: true,
    };
  }

  if (mode === 'trick') {
    return {
      mode: 'trick',
      reply: `### ⚡ Trik Cepat & Shortcut UTBK (Target < 60 Detik)

Di UTBK SNBT, kecepatan dan ketepatan sama pentingnya. Berikut adalah "arsenal" trik taktis yang bisa kamu pakai:

#### 1. Teknik Substitusi Nilai Ekstrem (Smart Plug-in)
Jika soal aljabar atau perbandingan memuat variabel umum tanpa nilai tetap, masukkan angka mudah:
- Nilai aman untuk diuji: $x = 0$, $x = 1$, atau $x = 2$.
- Hindari angka yang membuat penyebut bernilai nol ($0$).
- Cek langsung apakah opsi jawaban menghasilkan nilai yang unik!

#### 2. Logika Eliminasi Opsi Mustahil (Eliminasi Dimensi & Paritas)
- **Cek Tanda (Positif/Negatif):** Seringkali dari 5 opsi, 3 opsi memiliki tanda berlawanan dengan estimasi kasar.
- **Cek Kelipatan:** Jika suatu besaran dikali dengan bilangan genap atau faktor prima tertentu, cari opsi yang memuat faktor tersebut.

#### 3. Rumus Kilat Esensial:
- **Rata-rata Gabungan:**
  $$\\bar{x}_{\\text{gab}} = \\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2}$$
- **Peluang Komplemen:**
  $$P(A) = 1 - P(A^c)$$
- **Penjumlahan Deret Aritmetika:**
  $$S_n = \\frac{n}{2}(a + U_n)$$

Ada rumus atau materi spesifik yang ingin kamu ringkaskan trik cepatnya?`,
      suggestedFollowUps: [
        'Trik cepat soal perbandingan kuantitatif (P vs Q)',
        'Trik eliminasi pilihan ganda HOTS',
        'Rumus cepat peluang dan kombinatorika',
      ],
      fallbackUsed: true,
    };
  }

  if (mode === 'deconstruct') {
    return {
      mode: 'deconstruct',
      reply: `### 📖 Kerangka Bedah Bacaan Literasi (PBM, PPU & Literasi Bahasa)

Untuk menaklukkan soal bacaan panjang dalam waktu terbatas:

1. **Metode Skimming Terbalik (Reverse Skimming):**
   - **Langkah 1:** Baca *pertanyaan* dan opsi terlebih dahulu sebelum membaca seluruh wacana. Temukan kata kunci target (misal: "tujuan penulis", "simpulan tersirat", "kata yang tidak baku").
   - **Langkah 2:** Cari letak kata kunci tersebut dalam paragraf.
2. **Bedah Struktur Ide Pokok:**
   - **Paragraf Deduktif:** Ide pokok di kalimat ke-1 atau ke-2.
   - **Paragraf Induktif:** Ide pokok di kalimat terakhir, ditandai konjungsi kesimpulan (*oleh karena itu, dengan demikian, maka dari itu*).
   - **Paragraf Campuran:** Ditegaskan ulang di akhir paragraf.
3. **Waspadai Konjungsi Transisi:**
   - Pertentangan: *Namun, sebaliknya, kendati demikian, tetapi* $\\rightarrow$ Informasi setelah kata ini biasanya adalah fokus opini penulis!
   - Kausalitas: *Karena, sehingga, akibatnya, memicu* $\\rightarrow$ Mengindikasikan hubungan sebab-akibat yang sering dijadikan bahan jebakan soal.

Kirimkan kutipan paragraf yang sedang kamu pelajari, dan aku akan petakan struktur logika kalimatnya!`,
      suggestedFollowUps: [
        'Bagaimana cara membedakan kalimat efektif dan tidak efektif?',
        'Trik menentukan simpulan yang paling didukung teks',
        'Cara cepat membaca artikel panjang bahasa Inggris',
      ],
      fallbackUsed: true,
    };
  }

  // Default Chat / Assistant reply
  return {
    mode: 'chat',
    reply: `Halo Pejuang UTBK SNBT! 🎓 

Aku adalah **AI Instinct**, asisten belajar dan tutor nalar kamu. Aku dirancang khusus dengan metode Socratic untuk membimbing logika berpikirmu, memberikan trik cepat, serta membedah bacaan tanpa langsung memanjakanmu dengan bocoran jawaban.

Kamu bisa memilih mode bantuan di atas:
- 💡 **Clue Nalar**: Panduan berpikir langkah-demi-langkah & pemantik logika.
- ⚡ **Trik Cepat**: Shortcut, eliminasi cerdas, dan rumus esensial.
- 📖 **Bedah Bacaan**: Analisis mendalam ide pokok, koherensi kalimat, dan jebakan teks.
- 🎯 **Konsultasi PTN**: Target skor UTBK IRT, strategi lolos, dan motivasi.

Ada soal atau topik UTBK apa yang ingin kita bahas sekarang?`,
    suggestedFollowUps: [
      'Bantu saya membuat jadwal belajar intensif UTBK',
      'Berapa target skor IRT untuk lolos UI / ITB / UGM?',
      'Bagaimana cara konsisten belajar dan menaikkan skor Try Out?',
    ],
    fallbackUsed: true,
  };
}

function handleQuestionContext(req: AiInstinctRequest): AiInstinctResponse {
  const { mode, questionContext } = req;
  const q = questionContext!;
  const subtest = q.subtestId || 'Soal';
  const isMath = subtest === 'PK' || subtest === 'PM' || q.subtestName?.toLowerCase().includes('matematika') || q.subtestName?.toLowerCase().includes('kuantitatif');
  const isLiteracy = subtest === 'PBM' || subtest === 'PPU' || subtest === 'LBI' || subtest === 'LBE';

  if (mode === 'clue') {
    const hintsList = q.hints && q.hints.length > 0
      ? q.hints.map((h, i) => `${i + 1}. ${h}`).join('\n')
      : `1. **Pahami inti pertanyaan:** Perhatikan baik-baik kata kunci pada kalimat terakhir pertanyaan.\n2. **Urai fakta yang diberikan:** Tuliskan premis atau parameter awal secara sistematis.\n3. **Cari jembatan hubungan:** Hubungkan variabel yang diketahui dengan yang ditanyakan.`;

    return {
      mode: 'clue',
      reply: `### 💡 Clue Nalar Soal (${subtest})

Hai! Aku tidak akan langsung menyebutkan huruf kuncinya agar nalarmu semakin tajam. Mari kita urai bersama:

#### 🎯 Fokus Masalah:
> "${q.questionText.slice(0, 180)}${q.questionText.length > 180 ? '...' : ''}"

#### 🔍 Langkah-Langkah Nalar Kritis:
${hintsList}

${isMath ? `
#### 🧮 Petunjuk Matematis:
- Uji apakah kamu bisa menyederhanakan bentuk persamaannya terlebih dahulu.
- Cek batas nilai yang mungkin memenuhi (misalnya jika $x > 0$ atau bilangan bulat).
- Pertanyaan pemantik: *Apakah ada pola simetri atau sifat aljabar dasar yang bisa menyederhanakan perhitungan ini tanpa menghitung nilai riilnya?*
` : isLiteracy ? `
#### 📖 Petunjuk Analisis Teks:
- Cermati apakah pertanyaan meminta informasi yang **eksplisit** (tertulis langsung) atau **implisit** (harus disimpulkan dari nada penulis).
- Jangan memilih opsi yang maknanya terlalu absolut (*selalu, tidak pernah, semua*) jika teks aslinya hanya menyatakan kemungkinan (*sebagian, cenderung*).
` : `
#### 🧠 Petunjuk Logika Nalar:
- Buat diagram relasi atau simbol logika sederhana.
- Cari kontradiksi di antara pilihan jawaban yang tersedia.
`}

#### 🤔 Uji Diri Sendiri:
Dari pilihan yang ada, **opsi mana yang menurutmu paling tidak masuk akal** dan bisa kita coret pertama kali? Jelaskan alasanmu!`,
      suggestedFollowUps: [
        'Beri petunjuk untuk mengeliminasi opsi salah',
        'Apakah ada konsep rumus yang relevan?',
        'Tolong bedah kalimat kunci dari soal ini',
      ],
      fallbackUsed: true,
    };
  }

  if (mode === 'trick') {
    return {
      mode: 'trick',
      reply: `### ⚡ Trik Cepat & Shortcut Soal (${subtest})

Berikut strategi taktis untuk memangkas waktu pengerjaan soal ini:

#### 1. Cara Pandang Cepat (Intuisi Soal):
Untuk soal tipe ini, peserta yang menghitung manual biasanya menghabiskan waktu 2–3 menit, sedangkan metode intuitif hanya butuh **< 45 detik**.

${isMath ? `
#### 2. Shortcut & Eliminasi Matematis:
- **Cek Satuan / Angka Terakhir:** Jika pilihan memiliki angka satuan berbeda, cukup hitung operasi angka terakhirnya!
- **Analisis Ordo & Rasio:** Perhatikan perbandingan proporsionalnya. Jika variabel $A$ naik 2x lipat dan hasilnya kuadratik, hasil akhir harus bertambah $2^2 = 4$ kali lipat.
- **Formulasi Kilat:** Tuliskan formula ringkas yang langsung menghubungkan input ke output tanpa langkah perantara.
` : `
#### 2. Trik Eliminasi Pilihan Ekstrem:
- **Opsi Kembar Tapi Beda Tanda:** Seringkali pembuat soal membuat 2 opsi yang sangat mirip dengan sedikit perbedaan (misal $+a$ vs $-a$, atau 'meningkat' vs 'menurun'). Salah satu dari pasangan ini kemungkinan besar adalah jawabannya!
- **Opsi Outlier:** Opsi yang angkanya atau cakupannya terlalu jauh dari 4 opsi lainnya biasanya merupakan distractor pertama yang bisa dicoret.
`}

#### 3. Ringkasan Prinsip:
Kunci utama soal ini adalah **melihat pola secara makro** sebelum terjebak dalam detail teknis yang rumit.`,
      suggestedFollowUps: [
        'Bagaimana langkah pembuktian cepatnya?',
        'Apa jebakan paling umum pada soal tipe ini?',
        'Beri saya soal sejenis untuk latihan',
      ],
      fallbackUsed: true,
    };
  }

  if (mode === 'deconstruct') {
    const passagePreview = q.passage
      ? q.passage.slice(0, 200) + '...'
      : 'Teks bacaan pendukung pada soal.';

    return {
      mode: 'deconstruct',
      reply: `### 📖 Bedah Struktur Bacaan (${subtest})

${q.passageTitle ? `#### Judul/Topik Wacana: *${q.passageTitle}*\n` : ''}
#### Cuplikan Teks:
> "${passagePreview}"

---

#### 1. Pemetaan Struktur Wacana:
- **Gagasan Utama (Main Idea):** Cari kalimat topik yang memayungi seluruh ide penjelas. Paragraf ini berfokus pada isu utama yang diperkenalkan di awal.
- **Pengembangan Argumen:** Perhatikan bagaimana penulis menyajikan bukti atau data untuk memperkuat klaim utamanya.
- **Nada & Sudut Pandang (Tone & Stance):** Apakah penulis bersikap *objektif-informatif*, *kritis-argumentatif*, atau *persuasif*?

#### 2. Analisis Kalimat Kunci Terkait Soal:
Soal ini menanyakan: **"${q.questionText}"**
- **Fokus Kata Kunci:** Cari sinonim atau parafrase dari kata kunci pertanyaan di dalam teks. Ingat bahwa UTBK jarang memakai kata yang persis sama, melainkan menggunakan bentuk padanan makna (*paraphrasing*).
- **Distractor Warning:** Hati-hati dengan opsi yang memuat kalimat persis dari teks, namun menjawab hal yang berbeda dari yang ditanyakan!`,
      suggestedFollowUps: [
        'Mana kalimat yang menjadi penentu jawaban?',
        'Jelaskan makna kata/istilah yang sulit di teks',
        'Bagaimana menyimpulkan maksud tersirat penulis?',
      ],
      fallbackUsed: true,
    };
  }

  // Fallback for context in general chat mode
  return {
    mode: 'chat',
    reply: `### 🎯 Analisis Soal (${subtest})

Konteks soal telah terpasang:
> **"${q.questionText}"**

${q.difficulty ? `- **Tingkat Kesulitan:** ${q.difficulty}\n` : ''}${q.topic ? `- **Topik Utama:** ${q.topic}\n` : ''}

Bagaimana kamu ingin kita membedahnya?
- Tekan tombol **💡 Clue Nalar** di atas jika ingin dibimbing menemukan jawaban sendiri.
- Tekan tombol **⚡ Trik Cepat** jika ingin mempelajari cara tercepat menyelesaikan soal ini.
- Atau ketik pertanyaan spesifikmu di kolom chat!`,
    suggestedFollowUps: [
      'Beri petunjuk nalar pertama',
      'Trik cepat soal ini',
      'Jelaskan konsep dasarnya',
    ],
    fallbackUsed: true,
  };
}

function handlePtnStrategyQuery(req: AiInstinctRequest): AiInstinctResponse {
  const ptn = req.targetUniversity || 'PTN Impian';
  const major = req.targetMajor || 'Jurusan Pilihan';

  return {
    mode: 'chat',
    reply: `### 🎯 Strategi Tembus ${ptn} - ${major} (Target UTBK SNBT)

Lolos ke perguruan tinggi top nasional memerlukan strategi berbasis data skor IRT (*Item Response Theory*) dan konsistensi latihan.

#### 1. Estimasi Skor IRT yang Dibutuhkan:
- **Klaster 1 (UI, ITB, UGM):**
  - Jurusan Kedokteran, STEI, FTI, Aktuaria, Hukum: **710 – 760+**
  - Jurusan Teknik, Psikologi, Manajemen, Hubungan Internasional: **670 – 720**
  - Jurusan Sains Murni & Humaniora: **630 – 670**
- **Klaster 2 (Unair, ITS, IPB, Undip, Unpad):**
  - Rata-rata target aman: **620 – 680+**

#### 2. Strategi Pembobotan Subtest:
Di sistem penilaian IRT:
1. **Soal HOTS bernilai tinggi:** Menyelesaikan soal yang sedikit dijawab benar oleh peserta lain akan mengerek skor IRT kamu secara signifikan.
2. **Keseimbangan Subtest:** Jangan biarkan ada satu subtest yang nilainya anjlok (misal Penalaran Matematika < 500), karena PTN mempertimbangkan konsistensi profil kemampuan.

#### 3. Rencana Aksi Harian (Action Plan):
- **Setiap Hari:** Minimal selesaikan 1 paket subtest (20–30 soal) dengan fokus pada **pemahaman pembahasan**, bukan sekadar banyaknya soal.
- **Setiap Minggu:** Ikuti 1 kali simulasi Try Out UTBK lengkap dengan batas waktu ketat untuk melatih mental dan stamina ujian (195 menit).
- **Review Kesalahan:** Catat di buku evaluasi (*Error Log*) mengapa kamu salah: apakah karena kurang konsep, salah nalar, atau kehabisan waktu?

Kamu sekarang berada di target skor berapa pada Try Out terakhirmu?`,
    suggestedFollowUps: [
      'Bagaimana cara meningkatkan skor Penalaran Matematika?',
      'Tips manajemen waktu 195 menit saat ujian asli',
      'Berapa jam ideal belajar UTBK setiap hari?',
    ],
    fallbackUsed: true,
  };
}

function handleSubtestGuideQuery(req: AiInstinctRequest): AiInstinctResponse {
  return {
    mode: 'chat',
    reply: `### 📚 Panduan Taktis 7 Subtest SNBT UTBK

UTBK menguji 3 komponen besar dengan total 7 subtest:

#### I. Tes Potensi Skolastik (TPS)
1. **Penalaran Umum (PU) - 30 Soal | 30 Menit:**
   - Fokus: Silogisme, penalaran analitik, membaca grafik/tabel, sebab-akibat.
   - *Kunci:* Kuasai bentuk ekuivalensi logika dan kontraposisi.
2. **Pemahaman Bacaan & Menulis (PBM) - 20 Soal | 25 Menit:**
   - Fokus: Ejaan (EYD V), kalimat efektif, konjungsi, kepaduan paragraf.
3. **Pengetahuan & Pemahaman Umum (PPU) - 20 Soal | 15 Menit:**
   - Fokus: Makna kata, sinonim/antonim kontekstual, frasa idiomatik, ide pokok.
4. **Pengetahuan Kuantitatif (PK) - 15 Soal | 20 Menit:**
   - Fokus: Aljabar, geometri dasar, statistika, peluang, soal perbandingan nilai $P$ vs $Q$.

#### II. Literasi
5. **Literasi Bahasa Indonesia - 30 Soal | 45 Menit:**
   - Fokus: Evaluasi teks kritis, sintesis opini, simpulan implisit.
6. **Literasi Bahasa Inggris - 20 Soal | 30 Menit:**
   - Fokus: Author's tone, attitude, inference, vocabulary in context.

#### III. Penalaran Matematika
7. **Penalaran Matematika (PM) - 20 Soal | 30 Menit:**
   - Fokus: Pemodelan matematis masalah dunia nyata (bunga bank, optimasi biaya, laju perubahan).

Subtest mana yang saat ini paling menantang untukmu?`,
    suggestedFollowUps: [
      'Bagaimana cara menaklukkan soal P vs Q di PK?',
      'Tips cepat memahami bacaan literasi bahasa Inggris',
      'Latihan soal silogisme penalaran umum',
    ],
    fallbackUsed: true,
  };
}
