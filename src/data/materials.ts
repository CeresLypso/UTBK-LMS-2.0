import { Material, SubtestId } from '@/types';

export const MATERIALS: Material[] = [
  // ==========================================
  // 1. PENALARAN UMUM (PU)
  // ==========================================
  {
    id: 'mat-pu',
    subtestId: 'PU',
    title: 'Mastering Penalaran Deduktif, Induktif & Kuantitatif SNBT',
    slug: 'penalaran-umum-mastery',
    summary: 'Panduan komprehensif menguasai penalaran logis silogisme, penarikan kesimpulan induktif ilmiah, evaluasi argumen kritis, dan deret kuantitatif bertingkat.',
    estimatedReadTimeMinutes: 18,
    difficulty: 'HOTS',
    tags: ['Silogisme', 'Logika Deduktif', 'Argumen Kritis', 'Deret Pola', 'Penalaran Analitis'],
    relatedQuestionIds: ['pu-01', 'pu-02', 'pu-03', 'pu-04', 'pu-05'],
    sections: [
      {
        id: 'pu-sec-1',
        title: 'Prinsip Penarikan Kesimpulan Deduktif Baku',
        content: `Penalaran deduktif menguji keabsahan penarikan kesimpulan yang diturunkan dari premis-premis umum ke pernyataan khusus yang bersifat mutlak:
1. **Modus Ponens**:
   - Premis 1: \\( P \\implies Q \\) (Jika \\( P \\), maka \\( Q \\))
   - Premis 2: \\( P \\) (Terjadi \\( P \\))
   - Simpulan: \\( Q \\) (Maka pasti terjadi \\( Q \\))
2. **Modus Tollens**:
   - Premis 1: \\( P \\implies Q \\)
   - Premis 2: \\( \\sim Q \\) (Tidak terjadi \\( Q \\))
   - Simpulan: \\( \\sim P \\) (Maka pasti tidak terjadi \\( P \\))
3. **Silogisme Hipotetis**:
   - Premis 1: \\( P \\implies Q \\)
   - Premis 2: \\( Q \\implies R \\)
   - Simpulan: \\( P \\implies R \\)

> **Jebakan Sering Muncul di SNBT:**
> - \\( P \\implies Q \\) kemudian diberikan fakta \\( Q \\), TIDAK DAPAT disimpulkan bahwa \\( P \\) terjadi (Affirming the Consequent).
> - \\( P \\implies Q \\) kemudian diberikan fakta \\( \\sim P \\), TIDAK DAPAT disimpulkan bahwa \\( \\sim Q \\) terjadi (Denying the Antecedent).`,
        examples: [
          {
            problem: 'Jika curah hujan di atas 150 mm/hari, maka pintu air Manggarai berstatus siaga 1. Hari ini pintu air Manggarai tidak berstatus siaga 1.',
            solution: 'Curah hujan hari ini tidak berada di atas 150 mm/hari.',
            explanation: 'Bentuk Modus Tollens baku: P -> Q dan ~Q, maka simpulannya adalah ~P.',
            tip: 'Jangan pernah menarik kesimpulan "hujan tidak turun sama sekali", karena premis hanya membatasi ambang batas 150 mm/hari.',
          },
        ],
      },
      {
        id: 'pu-sec-2',
        title: 'Menganalisis Kekuatan Argumen: Memperkuat vs Memperlemah',
        content: `Tipe soal evaluasi argumen menuntut Anda menentukan fakta tambahan yang memperkuat atau meruntuhkan simpulan sebuah teks:
- **Memperlemah Argumen (Weaken):** Cari opsi yang memperkenalkan *penyebab alternatif (confounding variable)*, menunjukkan data sampel yang bias, atau membuktikan bahwa akibat tetap terjadi meskipun sebab tidak ada.
- **Memperkuat Argumen (Strengthen):** Cari opsi yang membuktikan hubungan sebab-akibat langsung, menyingkirkan kemungkinan penyebab lain, atau mengonfirmasi validitas metode penelitian yang digunakan.`,
      },
      {
        id: 'pu-sec-3',
        title: 'Pola Deret Kuantitatif & Operasi Simbolik',
        content: `Soal kuantitatif pada PU menguji kepekaan pola bilangan:
1. **Pola Larik Ganda (Interleaved Series):** Barisan berselang 1 atau berselang 2 bilangan.
2. **Deret Bertingkat (Tingkat 2 dan 3):** Selisih antarsuku membentuk pola tersendiri (aritmatika atau geometri perpangkatan).
3. **Operasi Simbol Aneh (Arbitrary Operator):** Misal \\( a \\star b = 2a^2 - 3b + 1 \\). Kunci utamanya adalah substitusi posisi variabel secara presisi dan patuhi urutan operasi hitung matematika baku.`,
      },
    ],
    cheatsheetTips: [
      'Gunakan teknik diagram Venn jika premis memuat kata kuantor "semua", "ada", atau "sebagian".',
      'Hindari menggunakan asumsi pengetahuan umum sendiri pada soal PU jika teks memberikan batasan definisi tertentu.',
      'Untuk deret angka, selalu periksa selisih tingkat pertama terlebih dahulu sebelum menguji perkalian atau lompatan larik.',
    ],
  },

  // ==========================================
  // 2. PEMAHAMAN BACAAN DAN MENULIS (PBM)
  // ==========================================
  {
    id: 'mat-pbm',
    subtestId: 'PBM',
    title: 'Bedah Tuntas Kaidah EYD V, Sintaksis & Kalimat Efektif',
    slug: 'pbm-eyd-kalimat-efektif',
    summary: 'Kupas tuntas aturan resmi EYD Edisi V, pembentukan kata berimbuhan K-T-S-P, struktur kalimat efektif tanpa subjek ganda, dan koherensi antarkalimat.',
    estimatedReadTimeMinutes: 20,
    difficulty: 'Sedang',
    tags: ['EYD V', 'Kalimat Efektif', 'Afiksasi', 'Tanda Baca', 'SPOK'],
    relatedQuestionIds: ['pbm-01', 'pbm-02', 'pbm-03', 'pbm-04', 'pbm-05'],
    sections: [
      {
        id: 'pbm-sec-1',
        title: 'Syarat Mutlak Kalimat Efektif',
        content: `Sebuah kalimat dinyatakan efektif dan baku apabila memenuhi kriteria berikut:
1. **Kejelasan Subjek dan Predikat:** Kalimat tidak boleh diawali kata depan (preposisi) seperti *bagi, untuk, dalam, berdasarkan, melalui* jika kata depan tersebut meniadakan subjek.
   - *Salah:* Bagi seluruh peserta wajib membawa kartu ujian. (Hanya ada Keterangan dan Predikat).
   - *Benar:* Seluruh peserta wajib membawa kartu ujian. (S-P-O).
2. **Kesejajaran Bentuk (Paralelisme):** Bentuk kata dalam perincian harus setara.
   - *Salah:* Tugas analis mencakup pengumpulan data, menganalisis pasar, dan pelaporan hasil.
   - *Benar:* Tugas analis mencakup *pengumpulan* data, *penganalisisan* pasar, dan *pelaporan* hasil.
3. **Kehematan Kata:** Menghindari pleonasme (pengulangan makna bersinonim).
   - *Salah:* Para hadirin sekalian sangat amat antusias.
   - *Benar:* Hadirin sangat antusias.`,
      },
      {
        id: 'pbm-sec-2',
        title: 'Pedoman EYD V: Huruf Kapital & Tanda Baca Krusial',
        content: `Aturan penting EYD Edisi Kelima yang sering diujikan di SNBT:
- **Nama Jabatan:** Kapital hanya jika diikuti nama orang atau instansi resmi (*Presiden Joko Widodo*, *Menteri Keuangan*, tetapi *seorang presiden harus bijaksana*).
- **Nama Geografi vs Nama Jenis:** 
  - Huruf kapital untuk nama diri geografi (*Danau Toba*, *Selat Sunda*, *kunci Inggris dari Britania Raya*).
  - Huruf kecil untuk nama jenis bahan/makanan (*jeruk bali*, *kunci inggris*, *gula jawa*, *petai cina*).
- **Tanda Titik Koma (;):** Digunakan memisahkan bagian kalimat majemuk setara yang sejenis atau perincian klausa beranak pinak, **TIDAK BOLEH** langsung diikuti kata hubung penghubung seperti *dan, atau, karena, sedangkan*.`,
      },
      {
        id: 'pbm-sec-3',
        title: 'Kaidah Morfologi Peluluhan K-T-S-P',
        content: `Kata dasar yang berawalan konsonan **K, T, S, P** akan **LULUH / LEBUR** jika diawali prefiks *meN-* atau *peN-*, dengan syarat:
1. Terdiri lebih dari satu suku kata.
2. Huruf kedua berupa **HURUF VOKAL** (a, i, u, e, o).
   - Contoh luluh: *konsolidasi* -> *mengonsolidasikan*; *sukses* -> *menyukseskan*; *produksi* -> *memproduksi* (tetap P karena huruf kedua 'r' konsonan).
   - Bentuk kluster konsonan ganda (seperti *kritik*, *stabil*, *program*) **TIDAK LULUH**: *mengkritik*, *menstabilkan*, *memprogram*.`,
      },
    ],
    cheatsheetTips: [
      'Cek subjek terlebih dahulu: jika kalimat diawali "Dalam/Dengan/Pada/Berdasarkan", perhatikan apakah ada koma sebelum subjek muncul.',
      'Bentuk baku serapan "-tion" dalam bahasa Inggris menjadi "-si" dalam bahasa Indonesia (standardization -> standardisasi, qualification -> kualifikasi).',
      'Konjungsi antarkalimat baku selalu diikuti tanda koma: "Oleh karena itu,", "Akan tetapi,", "Namun,", "Meskipun demikian,".',
    ],
  },

  // ==========================================
  // 3. PENGETAHUAN DAN PEMAHAMAN UMUM (PPU)
  // ==========================================
  {
    id: 'mat-ppu',
    subtestId: 'PPU',
    title: 'Teknik Membedah Ide Pokok, Makna Kontekstual & Hubungan Wacana',
    slug: 'ppu-ide-pokok-dan-wacana',
    summary: 'Strategi cepat menemukan kalimat topik pada paragraf deduktif-induktif, membedakan makna kontekstual kosa kata ilmiah, dan memetakan alur logika wacana.',
    estimatedReadTimeMinutes: 16,
    difficulty: 'Sedang',
    tags: ['Ide Pokok', 'Makna Kata', 'Wacana', 'Relasi Paragraf', 'Inferensi'],
    relatedQuestionIds: ['ppu-01', 'ppu-02', 'ppu-03', 'ppu-04', 'ppu-05'],
    sections: [
      {
        id: 'ppu-sec-1',
        title: 'Menemukan Gagasan Utama & Kalimat Topik',
        content: `Gagasan utama adalah payung konseptual yang menaungi seluruh informasi dalam suatu paragraf:
- **Paragraf Deduktif:** Ide pokok berada di awal paragraf (kalimat 1). Kalimat-kalimat berikutnya merupakan uraian rincian, data penjelas, atau contoh bukti.
- **Paragraf Induktif:** Diawali uraian kasus atau fakta empiris spesifik, lalu ditutup dengan simpulan umum di kalimat terakhir (biasanya ditandai penanda *Dengan demikian*, *Oleh sebab itu*, *Hal inilah yang membuktikan bahwa...*).
- **Paragraf Campuran:** Dinyatakan di awal dan ditegaskan kembali di akhir dengan variasi diksi kalimat.`,
      },
      {
        id: 'ppu-sec-2',
        title: 'Memahami Hubungan Antarparagraf dalam Wacana',
        content: `Soal UTBK sering menanyakan bagaimana paragraf kedua berhubungan dengan paragraf pertama:
1. **Hubungan Penjelasan/Elaborasi:** Paragraf kedua memberikan contoh konkret atau mekanisme detail dari teori di paragraf pertama.
2. **Hubungan Kausalitas (Sebab-Akibat):** Paragraf kedua memaparkan dampak lanjutan dari fenomena paragraf pertama.
3. **Hubungan Pertentangan/Komparasi:** Paragraf kedua menyajikan sudut pandang berlawanan, limitasi, atau kelemahan dari ide paragraf pertama (ditandai kata *Namun*, *Di sisi lain*, *Sebaliknya*).`,
      },
    ],
    cheatsheetTips: [
      'Jangan terkecoh pilihan jawaban yang mengutip kalimat dari teks secara persis tetapi hanya memuat rincian kecil bukan gagasan umum.',
      'Makna kata dalam PPU selalu bergantung pada konteks kalimat utuh (kontekstual), bukan definisi kamus harfiah belaka.',
    ],
  },

  // ==========================================
  // 4. PENGETAHUAN KUANTITATIF (PK)
  // ==========================================
  {
    id: 'mat-pk',
    subtestId: 'PK',
    title: 'Pondasi Aljabar, Geometri, Teori Bilangan & Peluang PK',
    slug: 'pk-aljabar-geometri-peluang',
    summary: 'Rangkuman rumus wajib matematika kuantitatif: fungsi kuadrat, sifat sudut lingkaran, determinan matriks, aritmatika modular, dan kombinatorika komplemen.',
    estimatedReadTimeMinutes: 24,
    difficulty: 'HOTS',
    tags: ['Fungsi Kuadrat', 'Geometri Lingkaran', 'Teori Bilangan', 'Matriks', 'Kombinatorika'],
    relatedQuestionIds: ['pk-01', 'pk-02', 'pk-03', 'pk-04', 'pk-05'],
    keyFormulas: [
      {
        name: 'Bentuk Puncak Fungsi Kuadrat',
        formula: 'f(x) = a(x - x_p)^2 + y_p \\quad \\text{dengan } x_p = -\\frac{b}{2a}, \\; y_p = -\\frac{D}{4a}',
        description: 'Digunakan mencari nilai minimum (jika a > 0) atau maksimum (jika a < 0).',
      },
      {
        name: 'Sudut Pusat dan Sudut Keliling',
        formula: '\\angle AOB = 2 \\times \\angle ACB',
        description: 'Sudut pusat besarnya tepat dua kali sudut keliling jika menghadap busur yang sama.',
      },
      {
        name: 'Sifat Determinan Perkalian Matriks',
        formula: '\\det(A \\cdot B) = \\det(A) \\cdot \\det(B), \\quad \\det(A^{-1}) = \\frac{1}{\\det(A)}',
        description: 'Menghindari penghitungan invers manual matriks ordo 2x2 yang memakan waktu.',
      },
      {
        name: 'Kombinasi n Memilih r Objek',
        formula: '\\binom{n}{r} = \\frac{n!}{r!(n - r)!}',
        description: 'Menghitung banyak cara pemilihan tanpa memperhatikan urutan urutan posisi.',
      },
    ],
    sections: [
      {
        id: 'pk-sec-1',
        title: 'Fungsi Kuadrat & Parabola',
        content: `Grafik fungsi \\( f(x) = ax^2 + bx + c \\) memiliki karakteristik:
- Arah keterbukaan: \\( a > 0 \\) terbuka ke atas (punya titik minimum); \\( a < 0 \\) terbuka ke bawah (punya titik maksimum).
- Diskriminan \\( D = b^2 - 4ac \\):
  - \\( D > 0 \\): memotong sumbu-x di dua titik berbeda.
  - \\( D = 0 \\): menyinggung sumbu-x di satu titik.
  - \\( D < 0 \\): tidak memotong sumbu-x (definit positif jika \\( a > 0 \\), definit negatif jika \\( a < 0 \\)).`,
      },
      {
        id: 'pk-sec-2',
        title: 'Geometri Lingkaran: Juring & Tembereng',
        content: `Perhitungan luas daerah lingkaran:
1. Luas juring dengan sudut pusat \\( \\alpha \\):
   \\[ L_{\\text{juring}} = \\frac{\\alpha}{360^\\circ} \\pi r^2 \\]
2. Luas tembereng:
   \\[ L_{\\text{tembereng}} = L_{\\text{juring}} - L_{\\Delta} \\]
   Di mana \\( L_{\\Delta} = \\frac{1}{2} r^2 \\sin \\alpha \\).`,
      },
      {
        id: 'pk-sec-3',
        title: 'Aritmatika Modular & Pola Digit Satuan',
        content: `Digit terakhir (satuan) dari suatu perpangkatan \\( a^n \\) selalu membentuk siklus periodik dengan panjang periode maksimal 4:
- Siklus basis 3: \\( 3^1 \\to 3 \\), \\( 3^2 \\to 9 \\), \\( 3^3 \\to 7 \\), \\( 3^4 \\to 1 \\) (periode 4).
- Siklus basis 7: \\( 7^1 \\to 7 \\), \\( 7^2 \\to 9 \\), \\( 7^3 \\to 3 \\), \\( 7^4 \\to 1 \\) (periode 4).
- Cukup bagi pangkat dengan 4 dan lihat sisa pembagiannya. Jika sisa 0, gunakan suku ke-4 siklus.`,
      },
    ],
    cheatsheetTips: [
      'Gunakan teknik "Smart Plugging" (masukkan angka sederhana seperti 0, 1, 2) untuk menguji keabsahan opsi persamaan aljabar.',
      'Gunakan strategi komplemen untuk soal peluang/kombinasi yang memuat kata "minimal 1" atau "sedikitnya 1": Total Cara - Cara Tanpa Syarat.',
      'Kuasai hafalan nilai kuadrat 1-25 dan perpangkatan dasar 2^1 hingga 2^10 untuk menghemat waktu.',
    ],
  },

  // ==========================================
  // 5. LITERASI DALAM BAHASA INDONESIA (LBI)
  // ==========================================
  {
    id: 'mat-lbi',
    subtestId: 'LBI',
    title: 'Strategi Membaca Kritis Teks Saintifik, Sastra & Multidokumen',
    slug: 'lbi-literasi-kritis',
    summary: 'Metode analisis mendalam teks naratif sastra, validasi argumen ilmiah, sintesis dua teks multiperspektif, dan inferensi logis berbasis bukti.',
    estimatedReadTimeMinutes: 22,
    difficulty: 'HOTS',
    tags: ['Literasi Kritis', 'Sastra', 'Uji Klinis', 'Multidokumen', 'Bias Penulis'],
    relatedQuestionIds: ['lbi-01', 'lbi-02', 'lbi-03', 'lbi-04', 'lbi-05'],
    sections: [
      {
        id: 'lbi-sec-1',
        title: 'Menganalisis Teks Multidokumen (Sintesis Dua Sumber)',
        content: `Soal literasi SNBT terbaru kerap menyajikan dua teks (Teks A dan Teks B) yang membahas satu isu dari sudut pandang berbeda:
1. **Langkah 1:** Identifikasi fokus utama Teks A (apakah berfokus pada manfaat, teori, atau regulasi?).
2. **Langkah 2:** Identifikasi fokus utama Teks B (apakah menyoroti kritik, realitas lapangan, atau tantangan biaya?).
3. **Langkah 3:** Cari titik kompromi / jembatan sintesis. Sintesis yang baik tidak memihak mutlak salah satu teks, melainkan merangkum bagaimana kedua perspektif saling melengkapi atau menuntut prasyarat tertentu.`,
      },
      {
        id: 'lbi-sec-2',
        title: 'Mengevaluasi Bukti Empiris & Laporan Saintifik',
        content: `Ketika membaca kutipan penelitian atau uji klinis:
- Perhatikan desain uji: apakah ada kelompok kontrol (plasebo), apakah tersamar ganda (double-blind)?
- Perhatikan signifikansi statistik (p-value < 0,05 menandakan perbedaan hasil bukan kebetulan semata).
- Waspadai distorsi inferensi: korelasi antara dua variabel tidak otomatis berarti hubungan sebab-akibat (kausalitas).`,
      },
    ],
    cheatsheetTips: [
      'Baca pertanyaan dan kata kuncinya sebelum membaca teks panjang agar memiliki fokus penelusuran yang tajam.',
      'Dalam teks sastra, perhatikan metafora objek fisik (misalnya kristal garam, jembatan retak) yang sering mencerminkan kondisi kejiwaan tokoh.',
      'Hindari opsi jawaban yang menggunakan generalisasi ekstrem ("selalu", "tidak pernah", "semua pasti gagal").',
    ],
  },

  // ==========================================
  // 6. LITERASI DALAM BAHASA INGGRIS (LBE)
  // ==========================================
  {
    id: 'mat-lbe',
    subtestId: 'LBE',
    title: 'Advanced English Literacy & Academic Reading Comprehension',
    slug: 'lbe-academic-reading',
    summary: 'Master academic passages on cutting-edge science, economics, and ethics. Tackle main idea questions, tone analysis, logical counter-arguments, and cross-passage synthesis.',
    estimatedReadTimeMinutes: 20,
    difficulty: 'HOTS',
    tags: ['English Literacy', 'Inference', 'Author Tone', 'Academic Vocabulary', 'Synthesis'],
    relatedQuestionIds: ['lbe-01', 'lbe-02', 'lbe-03', 'lbe-04', 'lbe-05'],
    sections: [
      {
        id: 'lbe-sec-1',
        title: 'Deconstructing High-Density Academic Texts',
        content: `UTBK English passages are adapted from international journals, research publications, and scholarly reviews:
1. **Locate the Pivot (Signpost Words):** Pay careful attention to transition markers like *however, nevertheless, while, conversely, although, paradoxically*. The author's genuine thesis almost always follows these contrast markers.
2. **Deconstruct Dense Sentences:** Identify the core clause [Subject + Verb + Object] and filter out complex relative clauses and parenthetical dashes on your initial skim.`,
      },
      {
        id: 'lbe-sec-2',
        title: 'Tone and Attitude Identification',
        content: `Common tone classifications tested in UTBK:
- **Objective / Analytical:** Impartial, data-focused, presents facts without emotional coloration.
- **Critical / Skeptical:** Questions assumptions, points out flaws and inconsistencies.
- **Cautiously Optimistic / Progressive:** Acknowledges difficulties but envisions feasible improvements.
- **Alarmist / Cynical:** Exaggerates dangers or dismisses good intentions as hopeless.`,
      },
    ],
    cheatsheetTips: [
      'Read the first and last sentence of each paragraph first to construct a quick mental outline of the passage.',
      'Context clues: When encountering unfamiliar vocabulary, determine whether the surround clauses imply a positive, negative, or neutral attribute.',
      'Beware of extreme answer choices containing absolute modifiers: "completely phased out", "sole reason", "entirely useless".',
    ],
  },

  // ==========================================
  // 7. PENALARAN MATEMATIKA (PM)
  // ==========================================
  {
    id: 'mat-pm',
    subtestId: 'PM',
    title: 'Pemodelan Matematika Dunia Nyata, Finansial & Optimasi Sistem',
    slug: 'pm-pemodelan-dunia-nyata',
    summary: 'Keahlian tingkat tinggi menerjemahkan skenario nyata ke dalam formula: perhitungan bunga majemuk, program linier logistik, kalkulus debit fluida, dan statistika transformasi.',
    estimatedReadTimeMinutes: 25,
    difficulty: 'HOTS',
    tags: ['Bunga Majemuk', 'Program Linier', 'Laju Terkait', 'Statistika Transformasi', 'Kinematika'],
    relatedQuestionIds: ['pm-01', 'pm-02', 'pm-03', 'pm-04', 'pm-05'],
    keyFormulas: [
      {
        name: 'Bunga Majemuk Tahunan',
        formula: 'A = P(1 + r)^t',
        description: 'Menghitung saldo akhir investasi dengan modal P, bunga tahunan r, dan periode t tahun.',
      },
      {
        name: 'Transformasi Linier Statistika',
        formula: 'Y = aX + b \\implies \\bar{Y} = a\\bar{X} + b, \\quad s_Y = |a| \\cdot s_X',
        description: 'Mean terpengaruh oleh perkalian dan penjumlahan, sedangkan simpangan baku HANYA terpengaruh pengali a.',
      },
      {
        name: 'Laju Perubahan Terkait (Related Rates)',
        formula: '\\frac{dV}{dt} = \\frac{dV}{dh} \\cdot \\frac{dh}{dt}',
        description: 'Aturan rantai kalkulus untuk menghitung perubahan laju ketinggian fluida terhadap waktu.',
      },
      {
        name: 'Waktu Papasan Berlawanan Arah',
        formula: 't_{\\text{temu}} = \\frac{s}{v_1 + v_2}',
        description: 'Waktu yang dibutuhkan dua objek yang bergerak saling mendekati untuk berpapasan.',
      },
    ],
    sections: [
      {
        id: 'pm-sec-1',
        title: 'Pemodelan Finansial & Bunga Majemuk',
        content: `Investasi bunga majemuk melipatgandakan dana berdasarkan modal pokok beserta bunga yang telah diakumulasikan sebelumnya.
- Rumus umum: \\( A = P\\left(1 + \\frac{r}{n}\\right)^{nt} \\)
  - \\( P \\): modal awal
  - \\( r \\): tingkat bunga tahunan
  - \\( n \\): frekuensi pemajemukan per tahun (1 = tahunan, 2 = semester, 4 = kuartal, 12 = bulanan)
  - \\( t \\): durasi dalam tahun`,
      },
      {
        id: 'pm-sec-2',
        title: 'Program Linier & Optimasi Biaya Operasional',
        content: `Langkah sistematis memecahkan program linier kontekstual:
1. Tetapkan variabel keputusan: misalkan \\( x \\) dan \\( y \\).
2. Tuliskan fungsi objektif yang ingin diminimalkan/dimaksimalkan (misal: Biaya \\( Z = c_1 x + c_2 y \\)).
3. Susun sistem pertidaksamaan kendala berdasarkan batasan sumber daya.
4. Tentukan titik-titik pojok (titik potong antar garis kendala) daerah layak penyelesaian.
5. Uji seluruh titik pojok ke fungsi objektif untuk menemukan nilai optimum.`,
      },
      {
        id: 'pm-sec-3',
        title: 'Statistika Terapan: Transformasi Linier Data',
        content: `Ketika setiap data mentah \\( x_i \\) diubah menjadi \\( y_i = ax_i + b \\):
- **Ukuran Pemusatan** (Rata-rata, Median, Modus, Kuartil) berubah mengikuti rumus lengkap:
  \\[ \\text{Baru} = a \\times \\text{Lama} + b \\]
- **Ukuran Penyebaran** (Jangkauan, Simpangan Baku, Variansi, Jangkauan Interkuartil) **TIDAK TERPENGARUH PENAMBAHAN \\( b \\)**:
  \\[ s_{\\text{baru}} = |a| \\times s_{\\text{lama}} \\]
  \\[ \\text{Var}_{\\text{baru}} = a^2 \\times \\text{Var}_{\\text{lama}} \\]`,
      },
    ],
    cheatsheetTips: [
      'Jangan tergesa-gesa menghitung angka sebelum menyederhanakan perbandingan model aljabarnya.',
      'Untuk soal laju terkait geometri, selalu gambar diagram penampang dan cari hubungan kesebangunan sebelum mendiferensialkan.',
      'Satuan waktu dan kecepatan harus diselaraskan terlebih dahulu (km/jam dengan jam, atau m/s dengan detik).',
    ],
  },
];

export function getMaterialBySubtest(subtestId: SubtestId): Material | undefined {
  return MATERIALS.find((m) => m.subtestId === subtestId);
}

export function getMaterialById(id: string): Material | undefined {
  return MATERIALS.find((m) => m.id === id || m.slug === id);
}

export function getAllMaterials(): Material[] {
  return MATERIALS;
}
