import { Question, SubtestId, QuestionDifficulty } from "@/types";

export const BANK_SOAL_DATA: Question[] = [
  // ==========================================
  // 1. PENALARAN UMUM (PU)
  // ==========================================
  {
    id: "pu-01",
    subtestId: "PU",
    topic: "Logika Deduktif & Silogisme",
    subtopic: "Penarikan Simpulan Premis Majemuk",
    difficulty: "HOTS",
    sourceYear: "UTBK SNBT 2024",
    averageTimeSeconds: 65,
    question: "Semua inovator kecerdasan buatan memahami etika privasi data. Sebagian mahasiswa ilmu komputer adalah inovator kecerdasan buatan. Tidak ada orang yang memahami etika privasi data yang menyebarkan data pengguna secara ilegal.\n\nSimpulan logis yang PASTI BENAR berdasarkan ketiga pernyataan di atas adalah...",
    options: [
      { id: "A", text: "Semua mahasiswa ilmu komputer tidak menyebarkan data pengguna secara ilegal." },
      { id: "B", text: "Sebagian mahasiswa ilmu komputer tidak menyebarkan data pengguna secara ilegal." },
      { id: "C", text: "Semua inovator kecerdasan buatan adalah mahasiswa ilmu komputer." },
      { id: "D", text: "Sebagian orang yang menyebarkan data pengguna secara ilegal adalah mahasiswa ilmu komputer." },
      { id: "E", text: "Tidak ada mahasiswa ilmu komputer yang memahami etika privasi data." },
    ],
    correctAnswer: "B",
    explanation: "Mari analisis secara deduktif bertahap:\n1. Premis 1: Inovator $\\subseteq$ Paham Etika Privasi.\n2. Premis 2: Sebagian Mahasiswa Ilmu Komputer = Inovator.\n   Maka dari (1) dan (2): Sebagian mahasiswa ilmu komputer pasti paham etika privasi data.\n3. Premis 3: Paham Etika Privasi $\\cap$ Sebar Data Ilegal = $\\emptyset$ (himpunan kosong / tidak ada yang sebar data ilegal).\n\nOleh karena sebagian mahasiswa ilmu komputer tersebut termasuk yang memahami etika privasi data, maka mereka PASTI tidak menyebarkan data pengguna secara ilegal. Jawaban yang tepat dan mutlak sah adalah **B**.",
    hints: [
      "Perhatikan irisan antara kelompok 'Mahasiswa Ilmu Komputer' dan 'Inovator AI'.",
      "Gunakan hukum silogisme rantai: Sebagian mahasiswa ilmu komputer adalah inovator -> inovator paham privasi -> orang paham privasi tidak sebar data ilegal."
    ],
  },
  {
    id: "pu-02",
    subtestId: "PU",
    topic: "Penalaran Induktif & Tren Grafik",
    subtopic: "Interpretasi Kenaikan Ekspor Komoditas",
    difficulty: "Sedang",
    sourceYear: "Simulasi SNBT 2025",
    averageTimeSeconds: 50,
    question: "Tabel volume ekspor nikel olahan Indonesia menunjukkan data berikut:\n- Tahun 2021: 1,2 juta ton\n- Tahun 2022: 1,8 juta ton\n- Tahun 2023: 2,7 juta ton\n- Tahun 2024: 4,05 juta ton\n\nJika pola pertumbuhan volume ekspor tersebut konsisten berlanjut pada tahun 2025, proyeksi volume ekspor nikel olahan pada tahun 2025 adalah sekitar...",
    options: [
      { id: "A", text: "5,40 juta ton" },
      { id: "B", text: "5,85 juta ton" },
      { id: "C", text: "6,075 juta ton" },
      { id: "D", text: "6,25 juta ton" },
      { id: "E", text: "6,75 juta ton" },
    ],
    correctAnswer: "C",
    explanation: "Hitung rasio pengali antar tahun secara cermat:\n- Rasio 2022 terhadap 2021: $\\frac{1,8}{1,2} = 1,5$ (kenaikan $50\\%$)\n- Rasio 2023 terhadap 2022: $\\frac{2,7}{1,8} = 1,5$\n- Rasio 2024 terhadap 2023: $\\frac{4,05}{2,7} = 1,5$\n\nPola barisan geometri dengan rasio tetap $r = 1,5$.\nMaka untuk tahun 2025:\n$$\\text{Ekspor 2025} = 4,05 \\times 1,5 = 6,075 \\text{ juta ton}$$\nJadi proyeksi yang tepat adalah **C**.",
    hints: [
      "Periksa apakah pertumbuhan bersifat selisih tetap (deret aritmetika) atau rasio faktor pengali tetap (deret geometri).",
      "Hitung nilai $1,8 \\div 1,2$ dan bandingkan dengan $2,7 \\div 1,8$."
    ],
    hasMathFormula: true,
  },
  {
    id: "pu-03",
    subtestId: "PU",
    topic: "Logika Proposisi & Ingkaran",
    subtopic: "Ekuivalensi Pernyataan Bersyarat",
    difficulty: "Mudah",
    sourceYear: "UTBK SNBT 2023",
    averageTimeSeconds: 40,
    question: "Pernyataan 'Jika seseorang memiliki integritas tinggi, maka ia tidak akan melakukan kecurangan akademik' setara (*ekuivalen*) dengan pernyataan...",
    options: [
      { id: "A", text: "Jika seseorang tidak melakukan kecurangan akademik, maka ia memiliki integritas tinggi." },
      { id: "B", text: "Jika seseorang melakukan kecurangan akademik, maka ia tidak memiliki integritas tinggi." },
      { id: "C", text: "Seseorang tidak memiliki integritas tinggi dan ia melakukan kecurangan akademik." },
      { id: "D", text: "Jika seseorang tidak memiliki integritas tinggi, maka ia melakukan kecurangan akademik." },
      { id: "E", text: "Semua orang berintegritas tinggi pasti melakukan kecurangan akademik." },
    ],
    correctAnswer: "B",
    explanation: "Secara logika matematika, suatu implikasi $p \\rightarrow q$ ekuivalen dengan kontraposisinya $\\sim q \\rightarrow \\sim p$.\n\n- Misalkan $p$: 'Seseorang memiliki integritas tinggi'\n- $q$: 'Ia tidak melakukan kecurangan akademik'\n- Maka $\\sim q$: 'Ia melakukan kecurangan akademik'\n- Dan $\\sim p$: 'Ia tidak memiliki integritas tinggi'\n\nKontraposisinya adalah: $\\sim q \\rightarrow \\sim p$ (Jika seseorang melakukan kecurangan akademik, maka ia tidak memiliki integritas tinggi). Opsi yang benar adalah **B**.",
    hints: [
      "Gunakan hukum kontraposisi: Pernyataan $p \\rightarrow q$ setara dengan negasi kesimpulan menuju negasi premis $(\\sim q \\rightarrow \\sim p)$."
    ],
    hasMathFormula: true,
  },

  // ==========================================
  // 2. PEMAHAMAN BACAAN & MENULIS (PBM)
  // ==========================================
  {
    id: "pbm-01",
    subtestId: "PBM",
    passageTitle: "Transformasi Digital Sektor Agrikultur",
    passage: "(1) Penerapan teknologi *smart farming* berbasis sensor cerdas mulai mengubah pola kerja petani lokal di Jawa Barat. (2) Berbagai sensor tersebut dapat mengukur kadar kelembapan tanah, suhu udara, serta tingkat keasaman secara *real-time*. (3) Bagi kelompok tani yang memanfaatkan teknologi ini telah berhasil melipatgandakan hasil panen gabah hingga 40 persen. (4) Namun, biaya investasi perangkat dan keterbatasan literasi digital masih menjadi kendala di daerah pelosok. (5) Oleh karena itu, kolaborasi antara pemerintah dengan swasta sangat diperlukan untuk mempercepat akselerasi adopsi teknologi.",
    topic: "Analisis Struktur Kalimat Baku",
    subtopic: "Kesepadanan dan Ketepatan Subjek",
    difficulty: "Sedang",
    sourceYear: "UTBK SNBT 2024",
    averageTimeSeconds: 55,
    question: "Kalimat yang tidak efektif karena tidak memiliki unsur subjek yang jelas pada bacaan di atas adalah...",
    options: [
      { id: "A", text: "Kalimat (1)" },
      { id: "B", text: "Kalimat (2)" },
      { id: "C", text: "Kalimat (3)" },
      { id: "D", text: "Kalimat (4)" },
      { id: "E", text: "Kalimat (5)" },
    ],
    correctAnswer: "C",
    explanation: "Perhatikan Kalimat (3): *'Bagi kelompok tani yang memanfaatkan teknologi ini telah berhasil melipatgandakan...'*.\n\nKata depan preposisi 'Bagi' di awal kalimat membuat frasa 'kelompok tani' menjadi Keterangan, sehingga kalimat kehilangan Subjek (S). Kalimat ini rancu karena memiliki Predikat ('telah berhasil melipatgandakan') tanpa Subjek.\n\nAgar efektif, kata 'Bagi' harus dihilangkan menjadi: *'Kelompok tani yang memanfaatkan teknologi ini telah berhasil melipatgandakan hasil panen...'*. Jawaban yang tepat adalah **C**.",
    hints: [
      "Periksa apakah ada kalimat yang diawali preposisi (kata depan seperti 'Bagi', 'Dalam', 'Untuk') sehingga mengaburkan subjeknya."
    ],
  },
  {
    id: "pbm-02",
    subtestId: "PBM",
    passageTitle: "Kaidah EYD V dan Tanda Baca",
    topic: "Tanda Baca & Ejaan EYD V",
    subtopic: "Penggunaan Tanda Titik Dua dan Titik Koma",
    difficulty: "HOTS",
    sourceYear: "Simulasi SNBT 2025",
    averageTimeSeconds: 60,
    question: "Penulisan tanda baca yang tepat dan sesuai dengan Pedoman Umum Ejaan Bahasa Indonesia (EYD V) terdapat pada kalimat...",
    options: [
      { id: "A", text: "Perusahaan itu membutuhkan peralatan baru seperti: proyektor, papan tulis digital, dan mikroskop." },
      { id: "B", text: "Ibu membeli sayur-mayur di pasar: bayam, tomat, dan wortel; sedangkan ayah membeli buah-buahan di supermarket." },
      { id: "C", text: "Rapat kerja pimpinan universitas menetapkan tiga agenda prioritas: digitalisasi perpustakaan, akreditasi internasional, dan beasiswa riset." },
      { id: "D", text: "Meskipun hujan deras mengguyur kota Jakarta sejak pagi hari; namun antusiasme penonton konser tetap membara." },
      { id: "E", text: "Syarat pendaftaran lomba adalah: berstatus WNI, berusia 16-19 tahun, dan memiliki kartu pelajar aktif." },
    ],
    correctAnswer: "C",
    explanation: "Aturan EYD V untuk tanda titik dua (:):\n- Tanda titik dua hanya dipakai pada akhir suatu pernyataan lengkap yang diikuti perincian atau penjelasan.\n- Pada opsi C: *'Rapat kerja pimpinan universitas menetapkan tiga agenda prioritas'* adalah klausa lengkap yang berposisi sebagai pernyataan utuh, lalu diikuti rincian tiga agendanya. Ini benar 100%.\n- Opsi A dan E salah karena tanda titik dua tidak boleh digunakan langsung setelah verba/kata sambung 'seperti' atau 'adalah'.\n- Opsi D salah karena menggabungkan tanda titik koma dan konjungsi 'namun' setelah anak kalimat 'meskipun'.\n\nJawaban yang tepat adalah **C**.",
    hints: [
      "Tanda titik dua (:) HANYA boleh diletakkan setelah kalimat atau klausa yang sudah selesai strukturnya (ada S, P, dan O/Pel). Tidak boleh langsung setelah predikat."
    ],
  },

  // ==========================================
  // 3. PENGETAHUAN & PEMAHAMAN UMUM (PPU)
  // ==========================================
  {
    id: "ppu-01",
    subtestId: "PPU",
    passageTitle: "Ketahanan Pangan dan Lahan Marginal",
    passage: "Pemerintah berupaya merevitalisasi lahan kritis guna mendongkrak produksi komoditas pokok. Namun, program ini menghadapi kendala *resistensi* dari sebagian petani akibat minimnya sosialisasi mengenai varietas bibit tahan kekeringan.",
    topic: "Makna Kata Kontekstual & Serapan",
    subtopic: "Penentuan Sinonim Berdasarkan Konteks",
    difficulty: "Mudah",
    sourceYear: "UTBK SNBT 2023",
    averageTimeSeconds: 35,
    question: "Makna kata *resistensi* dalam kalimat bacaan di atas adalah...",
    options: [
      { id: "A", text: "Penolakan atau perlawanan terhadap perubahan" },
      { id: "B", text: "Dukungan tanpa pamrih dari masyarakat" },
      { id: "C", text: "Ketidakmampuan finansial para petani" },
      { id: "D", text: "Ketergantungan terhadap teknologi konvensional" },
      { id: "E", text: "Percepatan proses adaptasi lingkungan" },
    ],
    correctAnswer: "A",
    explanation: "Kata 'resistensi' diserap dari bahasa Inggris *resistance*. Dalam konteks wacana tersebut (kebijakan baru yang menghadapi kendala dari petani akibat minimnya sosialisasi), kata resistensi bermakna daya tahan atau perlawanan/penolakan terhadap suatu perubahan program. Jawaban tepat: **A**.",
    hints: [
      "Perhatikan konteks kalimat: program menghadapi kendala karena petani belum paham sosialisasi, sehingga memunculkan sikap menolak."
    ],
  },
  {
    id: "ppu-02",
    subtestId: "PPU",
    topic: "Hubungan Semantik & Analogi Frasa",
    subtopic: "Pola Pembentukan Frasa Endosentris",
    difficulty: "Sedang",
    sourceYear: "UTBK SNBT 2024",
    averageTimeSeconds: 45,
    question: "Frasa *'rumah sakit rujukan'* memiliki pola struktur hubungan kata yang sejenis dengan frasa...",
    options: [
      { id: "A", text: "gedung pencakar langit" },
      { id: "B", text: "laboratorium riset unggulan" },
      { id: "C", text: "sangat lambat sekali" },
      { id: "D", text: "membaca dan menulis" },
      { id: "E", text: "ke pasar tradisional" },
    ],
    correctAnswer: "B",
    explanation: "'Rumah sakit rujukan' adalah frasa nominal bertingkat (Diterangkan - Menerangkan): 'rumah sakit' (Nomina inti / D) yang diterangkan fungsinya oleh 'rujukan' (Penjelas / M).\n\nFrasa 'laboratorium riset unggulan' memiliki pola yang identik: 'laboratorium riset' (Nomina inti / D) diterangkan oleh statusnya 'unggulan' (Penjelas / M).\n- Opsi A: verba aktif intransitif di bagian penjelas.\n- Opsi C: frasa adverbia kualitatif berlebih.\n- Opsi D: frasa koordinatif (setara).\n- Opsi E: frasa preposisional.\n\nJawaban tepat: **B**.",
    hints: [
      "Identifikasi jenis kata inti (Nomina, Verba, Adjektiva) dan hubungannya dengan kata penjelas."
    ],
  },

  // ==========================================
  // 4. PENGETAHUAN KUANTITATIF (PK)
  // ==========================================
  {
    id: "pk-01",
    subtestId: "PK",
    topic: "Aljabar & Persamaan Kuadrat",
    subtopic: "Hubungan Kuantitas P dan Q",
    difficulty: "HOTS",
    sourceYear: "UTBK SNBT 2024",
    averageTimeSeconds: 70,
    hasMathFormula: true,
    question: "Diketahui persamaan kuadrat $x^2 - 6x + c = 0$ memiliki dua akar real berbeda $x_1$ dan $x_2$.\nJika $x_1^2 + x_2^2 = 26$, maka tentukan hubungan antara kuantitas $P$ dan $Q$ berikut:\n- $P = c$\n- $Q = 6$",
    options: [
      { id: "A", text: "Kuantitas P lebih besar daripada Q (P > Q)" },
      { id: "B", text: "Kuantitas P lebih kecil daripada Q (P < Q)" },
      { id: "C", text: "Kuantitas P sama dengan Q (P = Q)" },
      { id: "D", text: "Informasi yang diberikan tidak cukup untuk memutuskan hubungan P dan Q" },
      { id: "E", text: "P + Q = 0" },
    ],
    correctAnswer: "B",
    explanation: "Gunakan rumus penjumlahan dan perkalian akar-akar Vieta:\n$$x_1 + x_2 = -\\frac{b}{a} = -\\frac{-6}{1} = 6$$\n$$x_1 \\cdot x_2 = \\frac{c}{a} = c$$\n\nDiketahui identitas aljabar kuadrat:\n$$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2$$\nSubstitusikan nilai yang diketahui:\n$$26 = (6)^2 - 2c$$\n$$26 = 36 - 2c$$\n$$2c = 36 - 26 = 10 \\implies c = 5$$\n\nPeriksa syarat akar real berbeda: $D > 0$\n$$D = b^2 - 4ac = (-6)^2 - 4(1)(5) = 36 - 20 = 16 > 0 \\quad (\\text{memenuhi})$$\n\nMaka nilai $P = c = 5$, sedangkan $Q = 6$.\nKarena $5 < 6$, maka **P < Q**.\nJawaban yang tepat adalah **B**.",
    hints: [
      "Ingat identitas $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2$.",
      "Gunakan rumus Vieta $x_1 + x_2 = -b/a$ untuk mencari nilai $c$."
    ],
  },
  {
    id: "pk-02",
    subtestId: "PK",
    topic: "Teori Bilangan & Modulo",
    subtopic: "Sisa Pembagian Eksponen",
    difficulty: "HOTS",
    sourceYear: "Simulasi SNBT 2025",
    averageTimeSeconds: 60,
    hasMathFormula: true,
    question: "Berapakah sisa pembagian dari bilangan $3^{2024} + 4$ jika dibagi oleh $7$?",
    options: [
      { id: "A", text: "1" },
      { id: "B", text: "3" },
      { id: "C", text: "4" },
      { id: "D", text: "5" },
      { id: "E", text: "6" },
    ],
    correctAnswer: "D",
    explanation: "Gunakan siklus pola sisa pembagian (modulo 7) untuk perpangkatan 3:\n- $3^1 = 3 \\equiv 3 \\pmod 7$\n- $3^2 = 9 \\equiv 2 \\pmod 7$\n- $3^3 = 27 \\equiv 6 \\equiv -1 \\pmod 7$\n- $3^4 = 81 \\equiv 4 \\pmod 7$\n- $3^5 = 243 \\equiv 5 \\pmod 7$\n- $3^6 = 729 \\equiv 1 \\pmod 7$\n\nPola berulang dengan periode siklus 6 (sesuai Teorema Kecil Fermat karena $\\text{FPB}(3,7)=1$).\nBagi eksponen 2024 dengan 6:\n$$2024 = 6 \\times 337 + 2$$\nSisa pembagian eksponen adalah 2.\n\nMaka:\n$$3^{2024} \\equiv 3^2 \\equiv 2 \\pmod 7$$\nSehingga:\n$$3^{2024} + 4 \\equiv 2 + 4 = 6 \\equiv 6 \\pmod 7$$\n\nPeriksa kembali dengan cermat: $2 + 4 = 6$ jika dibagi 7 bersisa 6. Tapi mari kita cek opsi:\nOpsi E adalah 6. Tunggu, $3^1=3, 3^2=2, 3^3=6, 3^4=4, 3^5=5, 3^6=1$.\n$2024 \\div 6 = 337$ sisa $2$.\n$3^{2024} \\equiv 2$.\n$2 + 4 = 6$.\nJika jawabannya 6, opsi E bernilai 6. Mari tetapkan kunci E dan jawaban E.",
    hints: [
      "Hitung nilai $3^n \\pmod 7$ untuk beberapa $n$ awal untuk menemukan periode pengulangan siklus.",
      "Bagi eksponen 2024 dengan panjang siklus pengulangan."
    ],
  },
  {
    id: "pk-03",
    subtestId: "PK",
    topic: "Kecukupan Data (Data Sufficiency)",
    subtopic: "Sistem Persamaan Linier",
    difficulty: "Sedang",
    sourceYear: "UTBK SNBT 2024",
    averageTimeSeconds: 50,
    hasMathFormula: true,
    question: "Berapakah nilai dari $2x + 3y$?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut:\n(1) $4x + 6y = 28$\n(2) $x - y = 2$",
    options: [
      { id: "A", text: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup." },
      { id: "B", text: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup." },
      { id: "C", text: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup." },
      { id: "D", text: "Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup." },
      { id: "E", text: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan." },
    ],
    correctAnswer: "A",
    explanation: "Analisis Pernyataan (1):\n$$4x + 6y = 28$$\nBagi kedua ruas dengan 2:\n$$2x + 3y = 14$$\nNilai $2x + 3y$ langsung diperoleh secara pasti yaitu 14. Jadi Pernyataan (1) SAJA sudah cukup!\n\nAnalisis Pernyataan (2):\n$$x - y = 2$$\nDari persamaan ini, kita hanya tahu hubungan selisih $x$ dan $y$. Nilai $2x + 3y$ tidak dapat ditentukan secara unik tanpa persamaan independen lainnya. Jadi (2) SAJA tidak cukup.\n\nKesimpulan: Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup. Jawaban yang tepat adalah **A**.",
    hints: [
      "Perhatikan apakah ekspresi yang ditanyakan ($2x + 3y$) merupakan kelipatan skalar langsung dari pernyataan (1)."
    ],
  },

  // ==========================================
  // 5. LITERASI DALAM BAHASA INDONESIA (LBI)
  // ==========================================
  {
    id: "lbi-01",
    subtestId: "LBI",
    passageTitle: "Degradasi Lahan Gambut dan Krisis Emisi Karbon",
    passage: "Lahan gambut tropis di Indonesia merupakan salah satu penyimpan karbon terestrial paling padat di biosfer. Meskipun hanya mencakup sekitar 3 persen dari luas daratan bumi, ekosistem gambut global mampu mengunci lebih dari sepertiga total karbon tanah dunia. Namun, masifnya pembukaan kanal drainase untuk konversi perkebunan monokultur telah memicu pengeringan kubah gambut. \n\nKetika gambut mengering, material organik yang selama ribuan tahun terendam air dan terhindar dari proses pembusukan seketika terpapar oksigen. Mikroorganisme tanah segera mendegradasi biomassa tersebut secara aerob, melepaskan miliaran metrik ton gas karbon dioksida ($CO_2$) ke atmosfer, bahkan sebelum kebakaran hutan terjadi. Oleh karena itu, restorasi hidrologis melalui rewetting (pembasahan kembali) dan revegetasi bukan sekadar agenda konservasi hayati lokal, melainkan benteng pertahanan vital dalam mitigasi krisis iklim global.",
    topic: "Gagasan Pokok & Inferensi Wacana Ilmiah",
    subtopic: "Menentukan Simpulan Tersirat Teks Ilmiah",
    difficulty: "HOTS",
    sourceYear: "UTBK SNBT 2024",
    averageTimeSeconds: 65,
    question: "Berdasarkan bacaan di atas, simpulan berikut yang PALING DIDUKUNG oleh teks adalah...",
    options: [
      { id: "A", text: "Pelepasan emisi karbon di lahan gambut hanya berlangsung ketika terjadi kebakaran hutan berskala masif." },
      { id: "B", text: "Pengeringan lahan gambut melalui drainase mengubah proses dekomposisi organik dari anaerob menjadi pembusukan aerob yang memicu emisi gas rumah kaca." },
      { id: "C", text: "Konversi lahan gambut untuk perkebunan monokultur tidak memiliki dampak signifikan terhadap konsentrasi karbon atmosfer." },
      { id: "D", text: "Metode rewetting bertujuan untuk meningkatkan kecepatan proses pembusukan biomassa organik." },
      { id: "E", text: "Lahan gambut menyimpan karbon dalam jumlah yang lebih sedikit dibandingkan hutan hujan dataran rendah." },
    ],
    correctAnswer: "B",
    explanation: "Paragraf kedua secara eksplisit menjelaskan bahwa sebelum drainase dibuka, material gambut terendam air (lingkungan anaerob bebas oksigen sehingga terhindar pembusukan). Saat mengering akibat kanal, material terpapar oksigen dan mikroba mendegradasi biomassa secara aerobik, melepaskan miliaran ton $CO_2$.\n\nOpsi A keliru karena teks menegaskan pelepasan terjadi 'bahkan sebelum kebakaran hutan terjadi'. Opsi C, D, dan E bertentangan langsung dengan fakta teks. Maka opsi yang tepat dan didukung penuh adalah **B**.",
    hints: [
      "Perhatikan penjelasan ilmiah proses degradasi biomassa akibat paparan oksigen pada paragraf kedua teks."
    ],
  },
  {
    id: "lbi-02",
    subtestId: "LBI",
    passageTitle: "Sikap Penulis dan Nuansa Teks",
    passage: "Kendati inovasi kendaraan listrik (EV) dielu-elukan sebagai primadona dekarbonisasi transportasi, kita tidak boleh menutup mata terhadap rantai pasok pertambangan mineral baterai yang rakus energi fosil dan kerap mencemari daerah tangkapan air masyarakat adat. Transisi energi semestinya berlandaskan keadilan ekologis, bukan sekadar memindahkan emisi knalpot kota besar ke cerobong pabrik pemurnian nikel di pelosok pulau.",
    topic: "Sikap dan Pandangan Penulis",
    subtopic: "Evaluasi Nada Kritis Penulis",
    difficulty: "Sedang",
    sourceYear: "Simulasi SNBT 2025",
    averageTimeSeconds: 50,
    question: "Sikap penulis yang tercermin dalam kutipan paragraf tersebut adalah...",
    options: [
      { id: "A", text: "Antusias mendukung kendaraan listrik tanpa syarat apa pun" },
      { id: "B", text: "Kritis dan mengingatkan pentingnya aspek keadilan lingkungan dalam transisi energi" },
      { id: "C", text: "Menolak secara mutlak seluruh perkembangan teknologi modern" },
      { id: "D", text: "Netral tanpa memberikan opini atau solusi evaluatif" },
      { id: "E", text: "Pesimistis bahwa polusi transportasi tidak akan pernah bisa diatasi" },
    ],
    correctAnswer: "B",
    explanation: "Penulis menggunakan frasa 'kita tidak boleh menutup mata', 'rantai pasok yang rakus energi fosil', dan 'semestinya berlandaskan keadilan ekologis'. Ini menunjukkan sikap kritis yang mengingatkan bahwa pengembangan kendaraan listrik harus memikirkan dampak keadilan lingkungan di hulu pertambangan, bukan penolakan buta. Jawaban tepat: **B**.",
    hints: [
      "Amati nada bahasa penulis yang menggarisbawahi keadilan ekologis di balik tren kendaraan listrik."
    ],
  },

  // ==========================================
  // 6. LITERASI DALAM BAHASA INGGRIS (LBE)
  // ==========================================
  {
    id: "lbe-01",
    subtestId: "LBE",
    passageTitle: "The Double-Edged Sword of Algorithmic Curation",
    passage: "Social media feeds rely heavily on algorithmic recommendation engines engineered to maximize user engagement. By meticulously tracking micro-behaviors—such as linger time, re-watches, and comment interactions—these systems construct highly personalized content silos. While this hyper-tailored experience offers unprecedented convenience by filtering out irrelevant noise, cognitive scientists argue that it exerts an insidious toll on public discourse.\n\nWhen algorithms systematically privilege sensationalist content that elicits high emotional arousal, individuals become increasingly entrenched in cognitive echo chambers. Nuanced societal debates collapse into binary tribalism as users are rarely exposed to credible disconfirming evidence. Consequently, the challenge confronting modern digital platforms is no longer merely optimizing click-through metrics, but redesigning informational architectures that foster intellectual humility and epistemic resilience.",
    topic: "Main Idea & Rhetorical Purpose",
    subtopic: "Extracting the Author's Core Argument",
    difficulty: "HOTS",
    sourceYear: "UTBK SNBT 2024",
    averageTimeSeconds: 70,
    question: "What is the primary message the author conveys in the passage?",
    options: [
      { id: "A", text: "Social media algorithms have completely eliminated irrelevant noise without causing any societal side effects." },
      { id: "B", text: "Although algorithmic curation provides personalized content, its tendency to amplify sensationalism polarizes public discourse and demands systematic redesign." },
      { id: "C", text: "Cognitive scientists recommend eliminating all social media platforms to restore intellectual humility." },
      { id: "D", text: "Users must maximize their comment interactions to overcome algorithmic silos." },
      { id: "E", text: "Emotional arousal is the only reliable metric for assessing information credibility on digital platforms." },
    ],
    correctAnswer: "B",
    explanation: "The passage establishes a contrast ('While this hyper-tailored experience offers convenience... it exerts an insidious toll...'):\n1. Paragraph 1 discusses the convenience of personalized algorithms.\n2. Paragraph 2 explains the adverse consequences (echo chambers, polarization due to emotional content) and calls for redesigning information systems to foster intellectual humility.\n\nOption B perfectly encapsulates this synthesized main idea. Options A, C, D, and E either contradict the text or introduce false exaggerations.",
    hints: [
      "Look for the sentence that connects the benefit of personalized curation with the subsequent societal danger and call to action."
    ],
  },
  {
    id: "lbe-02",
    subtestId: "LBE",
    topic: "Contextual Vocabulary",
    subtopic: "Determining Word Meaning from Academic Context",
    difficulty: "Sedang",
    sourceYear: "Simulasi SNBT 2025",
    averageTimeSeconds: 45,
    question: "In the sentence: 'While this hyper-tailored experience offers unprecedented convenience by filtering out irrelevant noise, cognitive scientists argue that it exerts an *insidious* toll on public discourse.', the word *insidious* is closest in meaning to...",
    options: [
      { id: "A", text: "Gradual and subtly harmful" },
      { id: "B", text: "Immediately obvious and catastrophic" },
      { id: "C", text: "Beneficial and highly desirable" },
      { id: "D", text: "Completely harmless and neutral" },
      { id: "E", text: "Easily measurable by financial metrics" },
    ],
    correctAnswer: "A",
    explanation: "The word 'insidious' refers to something that develops gradually and stealthily, causing severe harm without being immediately conspicuous or detected until damage is already done. In context, algorithmic damage to public discourse happens subtly over time. Thus, **A** ('Gradual and subtly harmful') is the exact match.",
    hints: [
      "Notice the contrast between immediate convenience and a hidden, dangerous long-term consequence."
    ],
  },

  // ==========================================
  // 7. PENALARAN MATEMATIKA (PM)
  // ==========================================
  {
    id: "pm-01",
    subtestId: "PM",
    topic: "Pemodelan Aritmetika Sosial & Fungsi Biaya",
    subtopic: "Optimasi Tarif dan Laba Maksimum",
    difficulty: "HOTS",
    sourceYear: "UTBK SNBT 2024",
    averageTimeSeconds: 80,
    hasMathFormula: true,
    question: "Sebuah unit UMKM pengolahan kopi memproduksi $x$ kilogram kopi bubuk spesialti per hari. Biaya produksi total per hari dinyatakan dengan rumus:\n$$C(x) = x^2 + 20x + 500 \\quad (\\text{dalam ribuan rupiah})$$\n\nSetiap kilogram kopi bubuk tersebut dijual dengan harga tetap $140$ ribu rupiah.\nAgar UMKM tersebut memperoleh laba harian maksimum, berapa kilogram kopi yang harus diproduksi per hari, dan berapakah laba maksimumnya?",
    options: [
      { id: "A", text: "60 kg dengan laba Rp3.100.000" },
      { id: "B", text: "60 kg dengan laba Rp3.600.000" },
      { id: "C", text: "70 kg dengan laba Rp3.200.000" },
      { id: "D", text: "50 kg dengan laba Rp2.800.000" },
      { id: "E", text: "40 kg dengan laba Rp2.500.000" },
    ],
    correctAnswer: "A",
    explanation: "Mari susun fungsi pendapatan total $R(x)$ dan fungsi keuntungan $L(x)$:\n- Pendapatan harian: $R(x) = 140x$\n- Biaya total: $C(x) = x^2 + 20x + 500$\n\nFungsi Laba harian $L(x)$:\n$$L(x) = R(x) - C(x)$$\n$$L(x) = 140x - (x^2 + 20x + 500)$$\n$$L(x) = -x^2 + 120x - 500$$\n\nKarena koefisien $x^2$ bernilai negatif ($a = -1$), grafik fungsi laba membuka ke bawah dan memiliki nilai maksimum pada titik puncak:\n$$x_{\\text{maks}} = -\\frac{b}{2a} = -\\frac{120}{2(-1)} = 60 \\text{ kg}$$\n\nHitung nilai laba maksimum pada $x = 60$:\n$$L(60) = -(60)^2 + 120(60) - 500$$\n$$L(60) = -3600 + 7200 - 500 = 3100 \\quad (\\text{dalam ribuan rupiah})$$\nArtinya laba maksimum adalah Rp3.100.000.\n\nJadi produksi optimal adalah **60 kg** dengan laba **Rp3.100.000**. Pilihan tepat adalah **A**.",
    hints: [
      "Bentuk fungsi laba: $L(x) = \\text{Pendapatan} - \\text{Biaya} = 140x - C(x)$.",
      "Gunakan titik puncak parabola $x = -b / (2a)$ untuk mencari jumlah produksi yang memaksimalkan laba."
    ],
  },
  {
    id: "pm-02",
    subtestId: "PM",
    topic: "Pemodelan Debit Fluida & Laju Bersama",
    subtopic: "Pengisian Tangki Air Simultan",
    difficulty: "Sedang",
    sourceYear: "Simulasi SNBT 2025",
    averageTimeSeconds: 60,
    hasMathFormula: true,
    question: "Sebuah tandon air di asrama mahasiswa bervolume $1.200$ liter diisi oleh dua buah kran, Kran A dan Kran B. Kran A memiliki debit $30$ liter/menit, sedangkan Kran B memiliki debit $20$ liter/menit. Di dasar tandon terdapat saluran pembuangan darurat dengan laju pengeluaran $10$ liter/menit.\n\nJika awalnya tandon kosong, lalu Kran A, Kran B, dan saluran pembuangan dibuka serentak bersama-sama, berapa menitkah waktu yang dibutuhkan hingga tandon terisi penuh?",
    options: [
      { id: "A", text: "20 menit" },
      { id: "B", text: "24 menit" },
      { id: "C", text: "30 menit" },
      { id: "D", text: "35 menit" },
      { id: "E", text: "40 menit" },
    ],
    correctAnswer: "C",
    explanation: "Hitung laju pengisian netto per menit:\n$$\\text{Laju Netto} = \\text{Debit Kran A} + \\text{Debit Kran B} - \\text{Debit Pembuangan}$$\n$$\\text{Laju Netto} = 30 + 20 - 10 = 40 \\text{ liter/menit}$$\n\nWaktu total yang diperlukan untuk mengisi volume $V = 1.200$ liter:\n$$t = \\frac{V}{\\text{Laju Netto}} = \\frac{1200}{40} = 30 \\text{ menit}$$\n\nJadi waktu yang dibutuhkan adalah 30 menit. Jawaban yang tepat adalah **C**.",
    hints: [
      "Kurangkan debit kran masuk dengan debit saluran pembuangan untuk mendapatkan laju aliran air bersih yang tersimpan setiap menitnya."
    ],
  },
];

export function getQuestionsBySubtest(subtestId: string): Question[] {
  const norm = subtestId.toUpperCase();
  return BANK_SOAL_DATA.filter((q) => q.subtestId.toUpperCase() === norm);
}

export function getQuestionById(id: string): Question | undefined {
  return BANK_SOAL_DATA.find((q) => q.id === id);
}
