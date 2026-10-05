import { Question, SubtestId, SubtestMeta } from '@/types';

export const SUBTEST_METAS: Record<SubtestId, SubtestMeta> = {
  PU: {
    id: 'PU',
    name: 'Penalaran Umum',
    fullName: 'Tes Potensi Skolastik: Penalaran Umum (PU)',
    category: 'TPS',
    description: 'Menguji kemampuan berpikir logis, induktif, deduktif, serta penalaran kuantitatif analitis dalam memecahkan masalah kontekstual baru.',
    durationMinutes: 30,
    totalQuestions: 30,
    targetAverageScore: 685,
    icon: 'Brain',
    color: '#3B82F6', // Blue
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800',
    accentBorder: 'border-blue-500',
  },
  PBM: {
    id: 'PBM',
    name: 'Pemahaman Bacaan & Menulis',
    fullName: 'Tes Potensi Skolastik: Pemahaman Bacaan dan Menulis (PBM)',
    category: 'TPS',
    description: 'Menguji penguasaan kaidah kebahasaan baku (EYD V), struktur kalimat efektif, koherensi paragraf, dan sintaksis bahasa Indonesia.',
    durationMinutes: 25,
    totalQuestions: 20,
    targetAverageScore: 660,
    icon: 'FileEdit',
    color: '#8B5CF6', // Purple
    badgeBg: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800',
    accentBorder: 'border-purple-500',
  },
  PPU: {
    id: 'PPU',
    name: 'Pengetahuan & Pemahaman Umum',
    fullName: 'Tes Potensi Skolastik: Pengetahuan dan Pemahaman Umum (PPU)',
    category: 'TPS',
    description: 'Menguji kompetensi memahami ide pokok, nuansa makna kata, relasi antaride teks, fungsi wacana, serta inferensi kritis.',
    durationMinutes: 15,
    totalQuestions: 20,
    targetAverageScore: 670,
    icon: 'BookOpen',
    color: '#EC4899', // Pink
    badgeBg: 'bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-950/40 dark:text-pink-300 dark:border-pink-800',
    accentBorder: 'border-pink-500',
  },
  PK: {
    id: 'PK',
    name: 'Pengetahuan Kuantitatif',
    fullName: 'Tes Potensi Skolastik: Pengetahuan Kuantitatif (PK)',
    category: 'TPS',
    description: 'Menguji penguasaan konsep dasar matematika, aljabar, kalkulus dasar, geometri, teori bilangan, serta interpretasi hubungan kuantitatif.',
    durationMinutes: 20,
    totalQuestions: 20,
    targetAverageScore: 710,
    icon: 'Calculator',
    color: '#EAB308', // Amber/Yellow
    badgeBg: 'bg-amber-50 text-amber-750 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800',
    accentBorder: 'border-amber-500',
  },
  LBI: {
    id: 'LBI',
    name: 'Literasi Bahasa Indonesia',
    fullName: 'Tes Literasi: Literasi dalam Bahasa Indonesia',
    category: 'Literasi',
    description: 'Menguji kecakapan membaca mendalam, mengevaluasi fakta versus opini, menganalisis tujuan komunikatif penulis, dan sintesis multibahan bacaan.',
    durationMinutes: 45,
    totalQuestions: 30,
    targetAverageScore: 680,
    icon: 'BookMarked',
    color: '#10B981', // Emerald
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800',
    accentBorder: 'border-emerald-500',
  },
  LBE: {
    id: 'LBE',
    name: 'Literasi Bahasa Inggris',
    fullName: 'Tes Literasi: Literasi dalam Bahasa Inggris',
    category: 'Literasi',
    description: 'Measures advanced reading comprehension, contextual vocabulary, synthesis of complex academic arguments, tone evaluation, and inference in English.',
    durationMinutes: 30,
    totalQuestions: 20,
    targetAverageScore: 695,
    icon: 'Globe',
    color: '#06B6D4', // Cyan
    badgeBg: 'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950/40 dark:text-cyan-300 dark:border-cyan-800',
    accentBorder: 'border-cyan-500',
  },
  PM: {
    id: 'PM',
    name: 'Penalaran Matematika',
    fullName: 'Tes Penalaran Matematika (PM)',
    category: 'Penalaran Matematika',
    description: 'Menguji penalaran matematis tingkat tinggi dalam memodelkan dan memecahkan fenomena dunia nyata: finansial, optimasi data, sains terapan, dan kalkulasi logis.',
    durationMinutes: 37,
    totalQuestions: 20,
    targetAverageScore: 700,
    icon: 'Sigma',
    color: '#F97316', // Orange
    badgeBg: 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/40 dark:text-orange-300 dark:border-orange-800',
    accentBorder: 'border-orange-500',
  },
};

export const QUESTIONS: Question[] = [
  // ==========================================
  // 1. PENALARAN UMUM (PU)
  // ==========================================
  {
    id: 'pu-01',
    subtestId: 'PU',
    topic: 'Penalaran Induktif & Generalisasi',
    subtopic: 'Silogisme Kompleks & Hubungan Logis',
    difficulty: 'HOTS',
    passageTitle: 'Efektivitas Program Urban Farming di Metropolitan',
    passage: `Sebuah penelitian perkotaan di lima kota metropolitan menunjukkan bahwa program urban farming berbasis hidroponik mampu menurunkan pengeluaran pangan keluarga sebesar 18% jika diintegrasikan dengan sistem kompos mandiri. Namun, apabila suplai nutrisi cair mengalami keterlambatan lebih dari dua hari, hasil panen sayuran daun menurun hingga 40%. Semua keluarga yang berhasil memangkas pengeluaran lebih dari 15% tercatat tidak pernah mengalami keterlambatan suplai nutrisi dan memiliki ruang tanam terbuka minimal 4 meter persegi. Keluarga Pak Burhan berhasil menghemat pengeluaran pangan sebesar 22%, tetapi luas pekarangan tanamnya hanya 3,5 meter persegi di lantai dua rumahnya.`,
    question: `Berdasarkan informasi pada teks tersebut, manakah simpulan yang PALING TEPAT mengenai kondisi keluarga Pak Burhan?`,
    options: [
      { id: 'A', text: 'Keluarga Pak Burhan pasti mengalami keterlambatan suplai nutrisi hidroponik.' },
      { id: 'B', text: 'Informasi penghematan 22% pada keluarga Pak Burhan bertentangan dengan temuan umum penelitian tersebut.' },
      { id: 'C', text: 'Hasil panen sayuran daun Pak Burhan mengalami penurunan drastis sebesar 40%.' },
      { id: 'D', text: 'Keluarga Pak Burhan menerapkan sistem pertanian hidroponik yang tidak menggunakan kompos mandiri.' },
      { id: 'E', text: 'Keluarga Pak Burhan tidak termasuk dalam kelompok keluarga yang diteliti dalam penelitian perkotaan tersebut.' },
    ],
    correctAnswer: 'B',
    explanation: `Langkah analisis logis:
1. Premis 1: Semua keluarga yang berhasil memangkas pengeluaran >15% tercatat:
   - Tidak pernah terlambat suplai nutrisi, DAN
   - Memiliki ruang tanam terbuka minimal 4 m².
2. Fakta Pak Burhan: Berhasil menghemat 22% (>15%), TETAPI ruang tanamnya hanya 3,5 m² (<4 m²).
3. Evaluasi: Karena syarat mutlak 'ruang tanam minimal 4 m²' dilanggar namun penghematan mencapai 22%, fakta pada keluarga Pak Burhan secara logis berkontradiksi atau bertentangan dengan premis temuan penelitian tersebut. Pilihan E tidak dapat dipastikan karena tidak ada premis apakah Pak Burhan responden penelitian atau sampel luar, sementara opsi B secara tegas menyatakan kontradiksi faktual.`,
    hints: [
      'Perhatikan kata kunci mutlak: "Semua keluarga yang berhasil memangkas pengeluaran lebih dari 15% memiliki ruang tanam minimal 4 m²".',
      'Bandingkan langsung kondisi faktual Pak Burhan (penghematan 22% dan luas 3,5 m²) dengan aturan kondisional premis.',
    ],
    averageTimeSeconds: 65,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'pu-02',
    subtestId: 'PU',
    topic: 'Penalaran Argumen & Kausalitas',
    subtopic: 'Memperlemah Argumen Kritis',
    difficulty: 'Sedang',
    passageTitle: 'Implementasi Jam Masuk Kerja Fleksibel',
    passage: `Manajemen PT Inovasi Mandiri mencatat penurunan tingkat keterlambatan karyawan sebesar 60% sejak diberlakukannya jam kerja fleksibel (flextime) pada awal kuartal ketiga. Direktur Operasional menyimpulkan bahwa skema jam kerja fleksibel merupakan faktor tunggal penentu yang secara langsung meningkatkan kedisiplinan dan produktivitas harian karyawan di seluruh divisi.`,
    question: `Manakah dari pernyataan berikut yang jika benar, PALING MEMPERLEMAH simpulan Direktur Operasional tersebut?`,
    options: [
      { id: 'A', text: 'Karyawan di divisi riset merasa lebih nyaman bekerja hingga larut malam setelah aturan fleksibel diterapkan.' },
      { id: 'B', text: 'Pada awal kuartal ketiga, perusahaan juga memindahkan kantor ke lokasi yang berjarak hanya 200 meter dari stasiun MRT utama.' },
      { id: 'C', text: 'Tingkat pergantian karyawan (turnover rate) tetap stabil sepanjang tahun ini.' },
      { id: 'D', text: 'Sejumlah manajer divisi mengeluhkan koordinasi rapat dadakan yang menjadi lebih sulit terjadwal.' },
      { id: 'E', text: 'Perusahaan kompetitor belum mengadopsi kebijakan jam kerja fleksibel serupa.' },
    ],
    correctAnswer: 'B',
    explanation: `Analisis pelemahan kausalitas:
- Klaim Direktur: Flextime adalah *faktor tunggal* yang meningkatkan ketepatan waktu / kedisiplinan.
- Cara memperlemah klaim faktor tunggal: Tunjukkan adanya *variabel pengganggu alternatif (confounding variable)* yang menjelaskan fenomena tersebut.
- Pernyataan B menunjukkan relokasi kantor tepat di dekat stasiun MRT pada waktu bersamaan (awal kuartal ketiga). Akses transportasi cepat ini menjadi penjelasan alternatif kuat mengapa karyawan tidak lagi terlambat, sehingga meruntuhkan klaim bahwa flextime adalah faktor penentu tunggal.`,
    hints: [
      'Cari variabel pengganggu eksternal (third variable) yang terjadi pada waktu bersamaan.',
      'Jika ada penyebab lain yang masuk akal atas penurunan keterlambatan, maka klaim faktor tunggal gugur.',
    ],
    averageTimeSeconds: 50,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'pu-03',
    subtestId: 'PU',
    topic: 'Penalaran Kuantitatif & Deret',
    subtopic: 'Deret Angka Pola Bertingkat Dua Larik',
    difficulty: 'Mudah',
    question: `Perhatikan pola barisan bilangan berikut:
3, 5, 9, 17, 33, 65, P, Q

Berapakah nilai dari \\( P + Q \\)?`,
    hasMathFormula: true,
    options: [
      { id: 'A', text: '386' },
      { id: 'B', text: '384' },
      { id: 'C', text: '382' },
      { id: 'D', text: '378' },
      { id: 'E', text: '360' },
    ],
    correctAnswer: 'A',
    explanation: `Langkah analisis pola:
Lihat selisih antar suku:
- \\( 5 - 3 = 2 = 2^1 \\)
- \\( 9 - 5 = 4 = 2^2 \\)
- \\( 17 - 9 = 8 = 2^3 \\)
- \\( 33 - 17 = 16 = 2^4 \\)
- \\( 65 - 33 = 32 = 2^5 \\)

Maka:
- Suku P: \\( 65 + 2^6 = 65 + 64 = 129 \\)
- Suku Q: \\( 129 + 2^7 = 129 + 128 = 257 \\)

Pertanyaan: \\( P + Q = 129 + 257 = 386 \\).`,
    hints: [
      'Hitung selisih antardua suku yang berurutan.',
      'Perhatikan bahwa bedanya membentuk barisan geometri perpangkatan 2: +2, +4, +8, +16, +32, dst.',
    ],
    averageTimeSeconds: 40,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'pu-04',
    subtestId: 'PU',
    topic: 'Logika Analitik & Kategorik',
    subtopic: 'Diagram Venn & Himpunan Premis',
    difficulty: 'Sedang',
    question: `Diberikan pernyataan premis sebagai berikut:
1. Semua peserta olimpiade matematika menguasai konsep kalkulus dasar.
2. Sebagian peserta olimpiade matematika juga menyukai pemrograman kompetitif.
3. Tidak ada orang yang menyukai pemrograman kompetitif yang enggan belajar algoritma.

Manakah simpulan logis yang PASTI BENAR?`,
    options: [
      { id: 'A', text: 'Semua orang yang menguasai konsep kalkulus dasar menyukai pemrograman kompetitif.' },
      { id: 'B', text: 'Sebagian orang yang tidak enggan belajar algoritma menguasai konsep kalkulus dasar.' },
      { id: 'C', text: 'Semua orang yang belajar algoritma merupakan peserta olimpiade matematika.' },
      { id: 'D', text: 'Orang yang tidak menguasai kalkulus dasar pasti enggan belajar algoritma.' },
      { id: 'E', text: 'Sebagian peserta olimpiade matematika enggan belajar algoritma.' },
    ],
    correctAnswer: 'B',
    explanation: `Analisis himpunan (Diagram Venn):
- Misalkan M = Peserta olimpiade matematika, K = Penguasai kalkulus, P = Penyuka pemrograman kompetitif, A = Orang yang mau belajar algoritma.
- Premis 1: \\( M \\subseteq K \\)
- Premis 2: Ada irisan antara M dan P: \\( M \\cap P \\neq \\emptyset \\)
- Premis 3: Semua P termasuk dalam A: \\( P \\subseteq A \\)

Karena ada anggota di \\( M \\cap P \\):
- Anggota tersebut termasuk di M, maka ia termasuk di K (menguasai kalkulus).
- Anggota tersebut termasuk di P, maka ia termasuk di A (tidak enggan belajar algoritma).
Jadi ada irisan antara A dan K: "Sebagian orang yang tidak enggan belajar algoritma (A) menguasai konsep kalkulus dasar (K)". (Pilihan B pasti benar).`,
    hints: [
      'Ambil irisan perantara: peserta matematika yang suka pemrograman.',
      'Karena mereka suka pemrograman, mereka pasti tidak enggan belajar algoritma DAN sekaligus menguasai kalkulus.',
    ],
    averageTimeSeconds: 55,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'pu-05',
    subtestId: 'PU',
    topic: 'Penalaran Berbasis Data & Grafik',
    subtopic: 'Evaluasi Tren Penjualan Kendaraan Listrik',
    difficulty: 'HOTS',
    passageTitle: 'Data Adopsi Kendaraan Listrik (EV) 2021-2024',
    passage: `Tabel pertumbuhan penjualan kendaraan listrik (EV) di Indonesia:
- Tahun 2021: 2.000 unit
- Tahun 2022: 10.000 unit (naik 400%)
- Tahun 2023: 17.000 unit (naik 70%)
- Tahun 2024: 25.500 unit (naik 50%)

Seorang analis transportasi menyatakan: "Meskipun jumlah unit terjual terus meningkat setiap tahun, laju persentase pertumbuhan tahunan EV konsisten mengalami perlambatan sejak tahun 2022. Jika tren perlambatan laju persentase ini terus berlanjut hingga tahun 2025 dengan laju pertumbuhan turun menjadi 30%, maka total unit EV terjual pada tahun 2025 akan melampaui 33.000 unit."`,
    question: `Berdasarkan narasi dan kalkulasi analis tersebut, manakah pernyataan yang BENAR mengenai keabsahan simpulan sang analis?`,
    options: [
      { id: 'A', text: 'Simpulan analis keliru karena jika laju pertumbuhan melambat, maka total unit yang terjual pada 2025 pasti lebih sedikit dari 2024.' },
      { id: 'B', text: 'Simpulan analis benar karena pertumbuhan 30% dari penjualan 2024 menghasilkan 33.150 unit, yang melampaui 33.000 unit.' },
      { id: 'C', text: 'Simpulan analis keliru karena pada tahun 2025 penjualan hanya mencapai 32.500 unit.' },
      { id: 'D', text: 'Simpulan analis benar hanya jika insentif pajak pemerintah diperpanjang hingga akhir 2025.' },
      { id: 'E', text: 'Simpulan analis tidak dapat dihitung karena data kapasitas baterai tidak dicantumkan.' },
    ],
    correctAnswer: 'B',
    explanation: `Perhitungan matematis & evaluasi argumen:
- Penjualan tahun 2024 = 25.500 unit.
- Laju pertumbuhan tahun 2025 diproyeksikan = 30%.
- Penjualan tahun 2025 = \\( 25.500 \\times (1 + 0,30) = 25.500 \\times 1,3 = 33.150 \\) unit.
- Karena 33.150 > 33.000, simpulan sang analis valid dan akurat secara matematis.`,
    hints: [
      'Hitung langsung nilai penjualan 2025: 25.500 dikalikan 1,30.',
      'Bandingkan hasilnya dengan angka ambang batas 33.000 unit.',
    ],
    averageTimeSeconds: 60,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },

  // ==========================================
  // 2. PEMAHAMAN BACAAN DAN MENULIS (PBM)
  // ==========================================
  {
    id: 'pbm-01',
    subtestId: 'PBM',
    topic: 'Kalimat Efektif & Struktur Sintaksis',
    subtopic: 'Perbaikan Kerancuan SPOK Kalimat Kompleks',
    difficulty: 'Sedang',
    passageTitle: 'Kondisi Biodiversitas Hutan Tropis',
    passage: `Perhatikan kalimat berikut:
"(1) Berdasarkan laporan inventarisasi keanekaragaman hayati yang dirilis oleh kementerian lingkungan hidup menyatakan bahwa populasi satwa endemik di koridor hutan primer mengalami penurunan yang signifikan akibat fragmentasi habitat."`,
    question: `Agar kalimat (1) di atas menjadi kalimat yang efektif dan gramatikal, perbaikan yang PALING TEPAT adalah ...`,
    options: [
      { id: 'A', text: 'Menghilangkan kata "Berdasarkan" di awal kalimat.' },
      { id: 'B', text: 'Mengubah kata "menyatakan" menjadi "dinyatakan".' },
      { id: 'C', text: 'Menghilangkan konjungsi "bahwa" setelah kata "menyatakan".' },
      { id: 'D', text: 'Menambahkan tanda koma setelah kata "keanekaragaman hayati".' },
      { id: 'E', text: 'Mengganti kata "akibat" menjadi "dikarenakan oleh".' },
    ],
    correctAnswer: 'A',
    explanation: `Analisis struktur kalimat:
Kalimat (1) kehilangan SUBJEK karena diawali preposisi "Berdasarkan", sehingga frasa "Berdasarkan laporan ... kementerian lingkungan hidup" berfungsi sebagai Keterangan (K). Akibatnya, verba transitif "menyatakan" (P) tidak memiliki Subjek yang melakukan tindakan menyatakan.
Jika kata "Berdasarkan" dihilangkan:
- Subjek: "Laporan inventarisasi keanekaragaman hayati yang dirilis oleh kementerian lingkungan hidup"
- Predikat: "menyatakan"
- Objek/Pelengkap klausal: "bahwa populasi satwa endemik ... mengalami penurunan..."
Kalimat menjadi utuh dan efektif dengan pola S-P-O/Pel.`,
    hints: [
      'Periksa unsur Subjek dan Predikat.',
      'Preposisi di awal ("Berdasarkan...") membuat seluruh klausa menjadi keterangan, sehingga predikat "menyatakan" tidak memiliki subjek.',
    ],
    averageTimeSeconds: 45,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'pbm-02',
    subtestId: 'PBM',
    topic: 'Konjungsi Antarkalimat & Koherensi',
    subtopic: 'Pilihan Kata Penghubung Berdasarkan EYD V',
    difficulty: 'Mudah',
    passage: `Pengembangan pembangkit listrik tenaga surya (PLTS) terapung di waduk dan danau memiliki efisiensi pendinginan panel yang lebih tinggi dibanding daratan. [...], investasi awal instalasi sistem pelampung khusus dan transmisi bawah air masih membutuhkan biaya yang cukup besar.`,
    question: `Konjungsi antarkalimat yang PALING TEPAT untuk mengisi bagian rumpang di atas adalah ...`,
    options: [
      { id: 'A', text: 'Dengan demikian' },
      { id: 'B', text: 'Akan tetapi' },
      { id: 'C', text: 'Oleh karena itu' },
      { id: 'D', text: 'Bahkan' },
      { id: 'E', text: 'Selain itu' },
    ],
    correctAnswer: 'B',
    explanation: `Analisis koherensi semantik:
- Kalimat 1 menyatakan kelebihan/keunggulan (efisiensi pendinginan lebih tinggi).
- Kalimat 2 menyatakan kekurangan/kendala (biaya investasi awal pelampung dan transmisi masih besar).
Hubungan antara kedua kalimat adalah pertentangan/kontrastif. Konjungsi antarkalimat yang baku dan tepat menurut EYD V untuk menyatakan pertentangan adalah "Akan tetapi," atau "Namun,". Pilihan B paling tepat.`,
    hints: [
      'Bandingkan muatan ide kalimat pertama (positif/kelebihan) dan kalimat kedua (negatif/kendala).',
      'Pilih konjungsi yang menyatakan hubungan pertentangan.',
    ],
    averageTimeSeconds: 30,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'pbm-03',
    subtestId: 'PBM',
    topic: 'Ejaan Bahasa Indonesia (EYD V)',
    subtopic: 'Penulisan Huruf Kapital & Tanda Baca',
    difficulty: 'Sedang',
    question: `Manakah kalimat berikut yang penulisannya SEPENUHNYA MEMATUHI kaidah EYD V?`,
    options: [
      { id: 'A', text: 'Profesor Bambang menghadiri seminar internasional di Selat Sunda bersama Dekan fakultas kedokteran.' },
      { id: 'B', text: 'Keluarga kami mencicipi jeruk Bali yang manis di tepi Danau Toba kemarin sore.' },
      { id: 'C', text: 'Menteri Kesehatan Republik Indonesia membuka lokakarya penanganan stunting di Swiss-Belhotel Bandung.' },
      { id: 'D', text: 'Ayah membaca surat kabar Kompas; sementara Ibu menyiapkan sarapan di dapur.' },
      { id: 'E', text: 'Sebanyak 25 orang mahasiswa menerima beasiswa dari pt Telkom Indonesia.' },
    ],
    correctAnswer: 'C',
    explanation: `Analisis pilihan berdasarkan EYD V:
- A SALAH: "Dekan fakultas kedokteran" seharusnya "dekan fakultas kedokteran" jika tidak diikuti nama institusi spesifik, atau "Dekan Fakultas Kedokteran" jika merupakan nama resmi instansi.
- B SALAH: "jeruk Bali" adalah nama jenis buah, bukan nama geografi asal, sehingga huruf 'b' ditulis kecil: "jeruk bali".
- C BENAR: "Menteri Kesehatan Republik Indonesia" (jabatan resmi yang diikuti nama instansi/negara kapital), "Swiss-Belhotel Bandung" (nama instansi/tempat kapital).
- D SALAH: Tanda titik koma (;) tidak boleh diikuti konjungsi subordinatif "sementara". Cukup tanda koma (,).
- E SALAH: Singkatan perseroan terbatas ditulis kapital "PT", bukan "pt".`,
    hints: [
      'Ingat aturan nama jenis vs nama diri geografi: kunci inggris, jeruk bali, gula jawa ditulis kecil.',
      'Perhatikan penulisan nama jabatan resmi kenegaraan.',
    ],
    averageTimeSeconds: 50,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'pbm-04',
    subtestId: 'PBM',
    topic: 'Morfologi & Pembentukan Kata',
    subtopic: 'Afiksasi Bentuk Terikat & Prefiks meN-',
    difficulty: 'HOTS',
    question: `Perhatikan kata-kata bergaris bawah berikut:
(1) Pemerintah berupaya menstandarisasi mutu laboratorium uji klinis.
(2) Tim riset mengonsolidasikan seluruh data primer ke dalam peladen komputasi awan.
(3) Gerakan nonaktif dan antipati sosial menjadi sorotan para sosiolog.
(4) Komisi penilai menyukseskan program percepatan hilirisasi riset energi terbarukan.

Manakah pasangan kalimat yang memuat bentukan kata yang TEPAT sesuai kaidah tata bahasa baku bahasa Indonesia?`,
    options: [
      { id: 'A', text: '(1) dan (2)' },
      { id: 'B', text: '(2) dan (3)' },
      { id: 'C', text: '(2) dan (4)' },
      { id: 'D', text: '(1) dan (3)' },
      { id: 'E', text: '(3) dan (4)' },
    ],
    correctAnswer: 'C',
    explanation: `Analisis morfologi afiksasi:
- Kalimat (1) SALAH: Kata serapan dari "standardization" diserap menjadi "standardisasi" (bukan standarisasi). Ketika diberi prefiks me-, bentuk bakunya adalah "menstandardisasi" atau "menstandarkan".
- Kalimat (2) BENAR: Dasar "konsolidasi" luluh/lebur ketika diawali meN- menjadi "mengonsolidasikan" (K-T-S-P lebur jika diikuti vokal).
- Kalimat (3) SALAH: "nonaktif" benar digabung, namun perhatikan kaidah bentuk terikat jika dikombinasikan dengan partikel atau konteks kata turunan. (Atau bandingkan dengan 4: sukses -> menyukseskan lebur huruf 's' diikuti vokal 'u').
- Kalimat (4) BENAR: Kata dasar "sukses" (berawalan huruf 'S' diikuti vokal 'u') luluh menjadi "menyukseskan" (bukan mensukseskan).
Kombinasi paling tepat dan terverifikasi baku adalah (2) dan (4).`,
    hints: [
      'Ingat kaidah peluluhan K-T-S-P: kata dasar yang diawali K, T, S, P luluh jika huruf keduanya berupa huruf vokal (contoh: konsolidasi -> mengonsolidasikan; sukses -> menyukseskan).',
      'Kata baku adalah standardisasi, bukan standarisasi.',
    ],
    averageTimeSeconds: 55,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'pbm-05',
    subtestId: 'PBM',
    topic: 'Sintaksis & Kalimat Majemuk',
    subtopic: 'Penggabungan Dua Kalimat Menjadi Kalimat Majemuk Bertingkat',
    difficulty: 'HOTS',
    passage: `Diberikan dua kalimat tunggal:
Kalimat 1: Banyak negara berkembang mengalami lonjakan defisit neraca perdagangan migas.
Kalimat 2: Volatilitas harga minyak mentah di pasar global belum menunjukkan tanda-tanda stabilisasi.`,
    question: `Penggabungan kedua kalimat tersebut menjadi satu kalimat majemuk bertingkat yang PALING LOGIS dan EFEKTIF adalah ...`,
    options: [
      { id: 'A', text: 'Banyak negara berkembang mengalami lonjakan defisit neraca perdagangan migas sehingga volatilitas harga minyak mentah di pasar global belum stabil.' },
      { id: 'B', text: 'Banyak negara berkembang mengalami lonjakan defisit neraca perdagangan migas karena volatilitas harga minyak mentah di pasar global belum menunjukkan tanda-tanda stabilisasi.' },
      { id: 'C', text: 'Meskipun banyak negara berkembang mengalami lonjakan defisit neraca perdagangan migas, volatilitas harga minyak mentah di pasar global belum menunjukkan stabilisasi.' },
      { id: 'D', text: 'Banyak negara berkembang mengalami lonjakan defisit neraca perdagangan migas, padahal volatilitas harga minyak mentah di pasar global terus stabil.' },
      { id: 'E', text: 'Volatilitas harga minyak mentah di pasar global belum menunjukkan tanda-tanda stabilisasi dan mengakibatkan defisit neraca perdagangan migas melonjak di negara berkembang.' },
    ],
    correctAnswer: 'B',
    explanation: `Analisis logika hubungan klausa:
- Kalimat 1 merupakan Akibat (lonjakan defisit negara berkembang).
- Kalimat 2 merupakan Sebab (volatilitas harga minyak mentah belum stabil).
Hubungan yang tepat adalah kausalitas subordinatif (karena/sebab).
Pilihan B secara tepat menempatkan konjungsi subordinatif "karena" di antara klausa akibat dan klausa sebab tanpa kerancuan gramatikal. Pilihan A membalik hubungan sebab-akibat (defisit negara berkembang tidak menyebabkan harga global berfluktuasi).`,
    hints: [
      'Tentukan mana peristiwa yang menjadi penyebab dan mana peristiwa yang menjadi dampak/akibat.',
      'Fluktuasi harga minyak mentah global adalah sebab; defisit negara berkembang adalah akibat.',
    ],
    averageTimeSeconds: 45,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },

  // ==========================================
  // 3. PENGETAHUAN DAN PEMAHAMAN UMUM (PPU)
  // ==========================================
  {
    id: 'ppu-01',
    subtestId: 'PPU',
    topic: 'Semantik & Makna Kontekstual',
    subtopic: 'Polisemi & Makna Kiasan Ilmiah',
    difficulty: 'Mudah',
    passageTitle: 'Kecerdasan Artifisial dan Transformasi Industri',
    passage: `Pesatnya disrupsi kecerdasan buatan telah memicu kekhawatiran bahwa otomatisasi akan mengikis ceruk pasar tenaga kerja konvensional di sektor administrasi dan perbankan.`,
    question: `Makna kata "ceruk" pada kalimat di atas paling dekat dengan ...`,
    options: [
      { id: 'A', text: 'Lekuk kecil di dinding tebing' },
      { id: 'B', text: 'Segmen atau ruang peluang spesifik' },
      { id: 'C', text: 'Pusat kekuatan modal finansial' },
      { id: 'D', text: 'Batas toleransi risiko kerja' },
      { id: 'E', text: 'Sistem regulasi ketenagakerjaan' },
    ],
    correctAnswer: 'B',
    explanation: `Analisis makna kata kontekstual:
Secara harfiah dalam KBBI, "ceruk" berarti ruang berlekuk di dinding atau sudut. Namun, dalam konteks bisnis dan ekonomi ("ceruk pasar" / "market niche"), kata "ceruk" bermakna segmen pasar khusus atau ruang kesempatan spesifik dalam suatu ekosistem ekonomi. Pilihan B paling tepat mencerminkan makna kontekstual tersebut.`,
    hints: [
      'Gunakan konteks istilah "ceruk pasar" yang setara dengan istilah bahasa Inggris "niche market".',
    ],
    averageTimeSeconds: 25,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'ppu-02',
    subtestId: 'PPU',
    topic: 'Gagasan Utama Paragraf',
    subtopic: 'Ide Pokok Teks Wacana Lingkungan',
    difficulty: 'Sedang',
    passageTitle: 'Mikroplastik dalam Rantai Makanan Laut',
    passage: `Akumulasi mikroplastik di ekosistem perairan laut telah mencapai tahap yang mengkhawatirkan karena partikel berukuran kurang dari lima milimeter ini kini terdeteksi dalam jaringan pencernaan berbagai spesies zooplankton dan ikan pelagis kecil. Kondisi ini membahayakan stabilitas rantai makanan laut sebab predator puncak seperti tuna dan mamalia laut mengonsumsi ikan-ikan tersebut dalam jumlah besar, mengakibatkan fenomena biomagnifikasi toksin. Lebih jauh lagi, partikel polimer sintetis ini dapat melepaskan zat aditif karsinogenik seperti ftalat dan bisfenol A yang berpotensi merusak sistem endokrin biota laut serta manusia yang mengonsumsi boga bahari.`,
    question: `Gagasan pokok paragraf di atas adalah ...`,
    options: [
      { id: 'A', text: 'Ukuran mikroplastik yang kurang dari lima milimeter di perairan laut.' },
      { id: 'B', text: 'Dampak zat aditif ftalat dan bisfenol A pada sistem hormon manusia.' },
      { id: 'C', text: 'Ancaman akumulasi mikroplastik terhadap kestabilan rantai makanan dan ekosistem laut.' },
      { id: 'D', text: 'Pentingnya penghentian konsumsi ikan tuna dan zooplankton pelagis.' },
      { id: 'E', text: 'Proses kimiawi biomagnifikasi zat polimer sintetis di laboratorium.' },
    ],
    correctAnswer: 'C',
    explanation: `Analisis gagasan pokok:
- Kalimat utama berada di awal paragraf (paragraf deduktif): akumulasi mikroplastik mencapai tahap mengkhawatirkan karena masuk ke zooplankton dan ikan kecil.
- Kalimat penjelas menguraikan bagaimana hal itu merusak rantai makanan (biomagnifikasi), mengancam predator puncak, dan melepaskan toksin ke ekosistem.
- Maka, ide pokok yang memayungi seluruh isi paragraf adalah ancaman akumulasi mikroplastik terhadap stabilitas rantai makanan dan ekosistem laut (Pilihan C).`,
    hints: [
      'Cari kalimat topik yang memayungi seluruh rincian penjelasan biomagnifikasi dan zat aditif.',
      'Hindari pilihan yang hanya menyebutkan detail kecil spesifik (misal hanya ukuran partikel atau hanya satu jenis zat).',
    ],
    averageTimeSeconds: 40,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'ppu-03',
    subtestId: 'PPU',
    topic: 'Relasi Antarparagraf & Struktur Wacana',
    subtopic: 'Hubungan Logis Antarbagian Teks',
    difficulty: 'HOTS',
    passageTitle: 'Transisi Energi Terbarukan',
    passage: `[Paragraf 1]
Penetapan target bauran energi baru terbarukan (EBT) sebesar 23% terus didorong melalui ekspansi megaproyek panel surya dan turbin angin di berbagai kepulauan. Kebijakan ini dinilai sebagai langkah strategis untuk menekan emisi gas rumah kaca dan memenuhi komitmen iklim global.

[Paragraf 2]
Di sisi lain, integrasi pembangkit intermiten berskala besar tersebut menimbulkan tantangan kestabilan frekuensi pada jaringan transmisi listrik nasional PLN. Tanpa ketersediaan sistem penyimpan energi baterai (BESS) berkapasitas besar dan otomatisasi smart grid, risiko pemadaman bergilir dan beban lebih justru meningkat tajam saat cuaca mendung atau angin reda.`,
    question: `Bagaimanakah hubungan logis antara Paragraf 1 dan Paragraf 2?`,
    options: [
      { id: 'A', text: 'Paragraf 2 memberikan contoh implementasi teknis dari rencana yang dipaparkan pada Paragraf 1.' },
      { id: 'B', text: 'Paragraf 2 memaparkan kendala atau tantangan teknis yang timbul sebagai konsekuensi dari kebijakan pada Paragraf 1.' },
      { id: 'C', text: 'Paragraf 2 membantah data persentase emisi gas rumah kaca yang diajukan pada Paragraf 1.' },
      { id: 'D', text: 'Paragraf 2 merangkum solusi komprehensif atas permasalahan bauran energi pada Paragraf 1.' },
      { id: 'E', text: 'Paragraf 2 mengulang kembali definisi energi baru terbarukan dengan gaya bahasa berbeda.' },
    ],
    correctAnswer: 'B',
    explanation: `Analisis hubungan antarparagraf:
- Paragraf 1: Menguraikan kebijakan ambisius ekspansi EBT untuk menekan emisi karbon.
- Paragraf 2: Diawali frasa penanda "Di sisi lain" yang mengindikasikan pertentangan/sudut pandang lain, lalu membahas kendala teknis (kestabilan frekuensi, kebutuhan baterai, risiko pemadaman) yang muncul akibat integrasi EBT tersebut.
- Hubungan logis yang paling tepat: Paragraf 2 memaparkan konsekuensi tantangan/kendala operasional dari kebijakan yang dibahas di Paragraf 1 (Pilihan B).`,
    hints: [
      'Perhatikan penanda wacana pembuka Paragraf 2: "Di sisi lain".',
      'Paragraf 2 tidak menolak manfaatnya, melainkan menyoroti hambatan teknis yang harus diwaspadai.',
    ],
    averageTimeSeconds: 45,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'ppu-04',
    subtestId: 'PPU',
    topic: 'Inferensi & Simpulan Implisit',
    subtopic: 'Simpulan Teks Ilmiah Populer',
    difficulty: 'HOTS',
    passageTitle: 'Neuroplastisitas dan Pembelajaran Bahasa',
    passage: `Sebuah studi pencitraan resonansi magnetik fungsional (fMRI) mengungkapkan bahwa orang dewasa yang mempelajari bahasa asing kedua secara intensif selama enam bulan mengalami peningkatan densitas materi abu-abu di girus frontalis inferior kiri otak. Peningkatan konektivitas saraf ini berbanding lurus dengan fleksibilitas kognitif dalam pemecahan masalah nonkebahasaan, seperti logika spasial dan kontrol inhibisi reaksi. Fenomena ini membuktikan bahwa adaptasi struktural otak manusia tetap dinamis melampaui masa kritis usia kanak-kanak.`,
    question: `Simpulan implisit yang PALING SESUAI dengan temuan teks tersebut adalah ...`,
    options: [
      { id: 'A', text: 'Kemampuan belajar bahasa asing pada anak-anak tidak lebih unggul daripada orang dewasa.' },
      { id: 'B', text: 'Materi abu-abu otak manusia hanya dapat distimulasi melalui pembelajaran bahasa asing.' },
      { id: 'C', text: 'Aktivitas intelektual baru di usia dewasa mampu memicu pembaruan struktural saraf yang berdampak positif pada kecerdasan multiaspek.' },
      { id: 'D', text: 'Pemindaian fMRI merupakan terapi utama dalam meningkatkan densitas materi abu-abu otak.' },
      { id: 'E', text: 'Orang yang tidak mempelajari bahasa kedua pasti mengalami penurunan drastis logika spasial.' },
    ],
    correctAnswer: 'C',
    explanation: `Analisis inferensi implisit:
- Fakta: Orang dewasa yang belajar bahasa kedua mengalami peningkatan materi abu-abu dan konektivitas saraf.
- Dampak: Fleksibilitas kognitif meningkat pada ranah lain (logika spasial, kontrol diri).
- Implikasi/simpulan umum: Otak orang dewasa tidak statis (neuroplastisitas tetap ada), dan keterlibatan dalam pembelajaran baru di usia dewasa memicu adaptasi fisik jaringan saraf yang menyokong performa kognitif serba luas (Pilihan C).`,
    hints: [
      'Cari opsi yang menggeneralisasi temuan studi secara proporsional tanpa klaim berlebihan (seperti "hanya", "pasti turun drastis").',
    ],
    averageTimeSeconds: 50,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'ppu-05',
    subtestId: 'PPU',
    topic: 'Kosa Kata & Padanan Istilah',
    subtopic: 'Antonim & Sinonim Konseptual Kata Serapan',
    difficulty: 'Sedang',
    question: `Kata yang berantonim dengan kata "HETEROGEN" dalam kalimat "Masyarakat perkotaan memiliki komposisi sosial yang sangat heterogen" adalah ...`,
    options: [
      { id: 'A', text: 'Komprehensif' },
      { id: 'B', text: 'Homogen' },
      { id: 'C', text: 'Plural' },
      { id: 'D', text: 'Variatif' },
      { id: 'E', text: 'Monolitik' },
    ],
    correctAnswer: 'B',
    explanation: `Analisis antonim leksikal:
- Kata "heterogen" berarti beraneka ragam, majemuk, atau tersusun atas unsur-unsur yang berbeda jenis/sifatnya.
- Lawan kata langsung (antonim sejati) dari heterogen adalah "homogen", yang berarti terdiri atas unsur-unsur yang sejenis, serupa, atau seragam.`,
    hints: [
      'Prefix "hetero-" berarti berbeda/ragam; prefix lawannya adalah "homo-" yang berarti sama/sejenis.',
    ],
    averageTimeSeconds: 20,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },

  // ==========================================
  // 4. PENGETAHUAN KUANTITATIF (PK)
  // ==========================================
  {
    id: 'pk-01',
    subtestId: 'PK',
    topic: 'Aljabar & Fungsi Kuadrat',
    subtopic: 'Nilai Ekstrem & Transformasi Geometris Parabola',
    difficulty: 'Sedang',
    hasMathFormula: true,
    question: `Diketahui fungsi kuadrat \\( f(x) = ax^2 + bx + c \\) memiliki titik puncak di \\( (2, 9) \\) dan memotong sumbu-y di titik \\( (0, 5) \\). 

Berapakah nilai dari \\( a + b + c \\)?`,
    options: [
      { id: 'A', text: '8' },
      { id: 'B', text: '9' },
      { id: 'C', text: '7' },
      { id: 'D', text: '6' },
      { id: 'E', text: '10' },
    ],
    correctAnswer: 'A',
    explanation: `Langkah pengerjaan:
1. Bentuk kanonik fungsi kuadrat dengan puncak \\( (x_p, y_p) = (2, 9) \\):
   \\[ f(x) = a(x - x_p)^2 + y_p = a(x - 2)^2 + 9 \\]
2. Grafik memotong sumbu-y di \\( (0, 5) \\), artinya \\( f(0) = 5 \\):
   \\[ 5 = a(0 - 2)^2 + 9 \\]
   \\[ 5 = 4a + 9 \\implies 4a = -4 \\implies a = -1 \\]
3. Kita dapatkan rumus fungsi:
   \\[ f(x) = -1(x - 2)^2 + 9 = -(x^2 - 4x + 4) + 9 = -x^2 + 4x + 5 \\]
4. Koefisien-koefisiennya:
   - \\( a = -1 \\)
   - \\( b = 4 \\)
   - \\( c = 5 \\)
5. Nilai \\( a + b + c \\) sama dengan nilai \\( f(1) \\):
   \\[ a + b + c = f(1) = -1(1)^2 + 4(1) + 5 = -1 + 4 + 5 = 8 \\]

Jawaban: 8 (Pilihan A).`,
    hints: [
      'Gunakan rumus puncak kuadrat: \\( y = a(x - h)^2 + k \\).',
      'Ingat bahwa \\( a + b + c \\) identik dengan nilai \\( f(1) \\).',
    ],
    averageTimeSeconds: 50,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'pk-02',
    subtestId: 'PK',
    topic: 'Geometri Bidang',
    subtopic: 'Sudut Pusat, Sudut Keliling & Luas Tembereng',
    difficulty: 'HOTS',
    hasMathFormula: true,
    question: `Sebuah lingkaran berpusat di titik \\( O \\) dengan jari-jari \\( r = 14 \\text{ cm} \\). Titik \\( A \\) dan \\( B \\) terletak pada keliling lingkaran sedemikian sehingga besar sudut pusat \\( \\angle AOB = 90^\\circ \\). Titik \\( C \\) terletak pada busur mayor lingkaran tersebut. 

Berapakah luas daerah tembereng minor yang dibatasi oleh tali busur \\( AB \\) dan busur minor \\( AB \\)? (Gunakan pendekatan \\( \\pi = \\frac{22}{7} \\))`,
    options: [
      { id: 'A', text: '42 cm²' },
      { id: 'B', text: '56 cm²' },
      { id: 'C', text: '68 cm²' },
      { id: 'D', text: '74 cm²' },
      { id: 'E', text: '98 cm²' },
    ],
    correctAnswer: 'B',
    explanation: `Langkah pengerjaan:
1. Luas juring minor \\( AOB \\):
   \\[ L_{\\text{juring}} = \\frac{\\angle AOB}{360^\\circ} \\times \\pi r^2 = \\frac{90^\\circ}{360^\\circ} \\times \\frac{22}{7} \\times 14^2 \\]
   \\[ L_{\\text{juring}} = \\frac{1}{4} \\times \\frac{22}{7} \\times 196 = \\frac{1}{4} \\times 616 = 154 \\text{ cm}^2 \\]
2. Luas segitiga siku-siku \\( \\Delta AOB \\):
   Karena \\( \\angle AOB = 90^\\circ \\) dan sisi-sisinya adalah jari-jari:
   \\[ L_{\\Delta} = \\frac{1}{2} \\times r \\times r = \\frac{1}{2} \\times 14 \\times 14 = 98 \\text{ cm}^2 \\]
3. Luas tembereng minor:
   \\[ L_{\\text{tembereng}} = L_{\\text{juring}} - L_{\\Delta} = 154 - 98 = 56 \\text{ cm}^2 \\]

Jawaban: 56 cm² (Pilihan B).`,
    hints: [
      'Luas tembereng dihitung dengan rumus: Luas Juring dikurangi Luas Segitiga.',
      'Segitiga dengan sudut puncak 90 derajat adalah segitiga siku-siku sama kaki dengan alas r dan tinggi r.',
    ],
    averageTimeSeconds: 55,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'pk-03',
    subtestId: 'PK',
    topic: 'Teori Bilangan & Modulo',
    subtopic: 'Digit Satuan Perpangkatan Tinggi',
    difficulty: 'HOTS',
    hasMathFormula: true,
    question: `Berapakah angka satuan (digit terakhir) dari hasil perhitungan bilangan berpangkat berikut?
\\[ S = 3^{2026} + 7^{2024} \\]`,
    options: [
      { id: 'A', text: '0' },
      { id: 'B', text: '2' },
      { id: 'C', text: '4' },
      { id: 'D', text: '6' },
      { id: 'E', text: '8' },
    ],
    correctAnswer: 'A',
    explanation: `Langkah analisis pola digit satuan (modulo 10):
1. Pola siklus digit satuan perpangkatan 3:
   - \\( 3^1 \\equiv 3 \\pmod{10} \\)
   - \\( 3^2 \\equiv 9 \\pmod{10} \\)
   - \\( 3^3 \\equiv 7 \\pmod{10} \\)
   - \\( 3^4 \\equiv 1 \\pmod{10} \\)
   Panjang siklus = 4.
   Hitung sisa pangkat \\( 2026 \\div 4 \\):
   \\( 2026 = 4 \\times 506 + 2 \\) (sisa 2).
   Maka digit satuan \\( 3^{2026} \\) sama dengan \\( 3^2 = 9 \\).

2. Pola siklus digit satuan perpangkatan 7:
   - \\( 7^1 \\equiv 7 \\pmod{10} \\)
   - \\( 7^2 \\equiv 9 \\pmod{10} \\)
   - \\( 7^3 \\equiv 3 \\pmod{10} \\)
   - \\( 7^4 \\equiv 1 \\pmod{10} \\)
   Panjang siklus = 4.
   Hitung sisa pangkat \\( 2024 \\div 4 \\):
   \\( 2024 = 4 \\times 506 + 0 \\) (habis dibagi 4, urutan ke-4).
   Maka digit satuan \\( 7^{2024} \\) sama dengan \\( 7^4 = 1 \\).

3. Jumlah digit satuan:
   \\[ S \\equiv 9 + 1 = 10 \\equiv 0 \\pmod{10} \\]
   Digit terakhirnya adalah 0.

Jawaban: 0 (Pilihan A).`,
    hints: [
      'Cari periode siklus angka satuan dari basis 3 dan basis 7 (keduanya berulang setiap 4 kali).',
      'Bagi eksponen dengan 4 dan amati sisanya.',
    ],
    averageTimeSeconds: 45,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'pk-04',
    subtestId: 'PK',
    topic: 'Matriks & Sistem Persamaan Linier',
    subtopic: 'Invers & Determinan Matriks 2x2',
    difficulty: 'Sedang',
    hasMathFormula: true,
    question: `Diberikan matriks \\( A = \\begin{pmatrix} 3 & 2 \\\\ 1 & 4 \\end{pmatrix} \\) dan matriks \\( B = \\begin{pmatrix} 5 & 1 \\\\ 2 & 3 \\end{pmatrix} \\).

Jika matriks \\( X \\) berordo \\( 2 \\times 2 \\) memenuhi persamaan \\( A \\cdot X = B \\), berapakah nilai determinan dari matriks \\( X \\) (yaitu \\( \\det(X) \\))?`,
    options: [
      { id: 'A', text: '1,3' },
      { id: 'B', text: '2,6' },
      { id: 'C', text: '0,8' },
      { id: 'D', text: '1,5' },
      { id: 'E', text: '3,2' },
    ],
    correctAnswer: 'A',
    explanation: `Sifat determinan perkalian matriks:
\\[ \\det(A \\cdot X) = \\det(A) \\cdot \\det(X) = \\det(B) \\]
Maka:
\\[ \\det(X) = \\frac{\\det(B)}{\\det(A)} \\]

Langkah hitung:
1. \\( \\det(A) = (3)(4) - (2)(1) = 12 - 2 = 10 \\)
2. \\( \\det(B) = (5)(3) - (1)(2) = 15 - 2 = 13 \\)
3. \\( \\det(X) = \\frac{13}{10} = 1,3 \\)

Jawaban: 1,3 (Pilihan A).`,
    hints: [
      'Gunakan sifat determinan: \\( \\det(A \\cdot B) = \\det(A) \\cdot \\det(B) \\). Tidak perlu mencari matriks invers X secara manual!',
    ],
    averageTimeSeconds: 40,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'pk-05',
    subtestId: 'PK',
    topic: 'Kombinatorika & Peluang',
    subtopic: 'Kombinasi Pemilihan Tim dengan Syarat Minimum',
    difficulty: 'Mudah',
    hasMathFormula: true,
    question: `Dari suatu kelompok yang terdiri atas 5 siswa laki-laki dan 4 siswa perempuan, akan dibentuk delegasi cerdas cermat yang beranggotakan 3 orang. 

Banyak cara memilih delegasi tersebut sehingga terdiri atas MINIMAL 1 orang siswa perempuan adalah ...`,
    options: [
      { id: 'A', text: '84 cara' },
      { id: 'B', text: '74 cara' },
      { id: 'C', text: '64 cara' },
      { id: 'D', text: '54 cara' },
      { id: 'E', text: '40 cara' },
    ],
    correctAnswer: 'B',
    explanation: `Metode komplemen (Pencacahan Komplemen):
Total anggota = \\( 5 + 4 = 9 \\) orang. Memilih 3 orang tanpa syarat:
\\[ N(\\text{total}) = \\binom{9}{3} = \\frac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1} = 84 \\text{ cara} \\]

Kejadian komplemen: Terpilih 0 perempuan (semua 3 anggota laki-laki):
\\[ N(\\text{semua laki-laki}) = \\binom{5}{3} = \\frac{5 \\times 4 \\times 3}{3 \\times 2 \\times 1} = 10 \\text{ cara} \\]

Maka banyak cara minimal 1 perempuan:
\\[ N = N(\\text{total}) - N(\\text{semua laki-laki}) = 84 - 10 = 74 \\text{ cara} \\]

Jawaban: 74 cara (Pilihan B).`,
    hints: [
      'Gunakan strategi komplemen: Total semua kemungkinan cara dikurangi cara jika SEMUA terpilih laki-laki.',
    ],
    averageTimeSeconds: 35,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },

  // ==========================================
  // 5. LITERASI DALAM BAHASA INDONESIA (LBI)
  // ==========================================
  {
    id: 'lbi-01',
    subtestId: 'LBI',
    topic: 'Teks Naratif & Kritik Sastra',
    subtopic: 'Analisis Karakter, Sudut Pandang & Amanat Simbolik',
    difficulty: 'Sedang',
    passageTitle: 'Serpihan Garam di Pelupuk Senja',
    passage: `Kakek Sardi memandang hamparan tambak garam yang mengering di ujung timur desa. Angin laut membawakan bau asin yang begitu akrab sejak separuh abad silam, namun hari ini aroma itu terasa getir. Di seberang tanggul, dua eskavator raksasa mulai menancapkan tiang-tiang beton untuk kawasan industri pergudangan baru. Para pemuda kampung telah menjual petak warisan leluhur mereka seharga beberapa ratus juta, lalu berbondong-bondong membeli sepeda motor matik keluaran terkini dan mendaftar menjadi satpam pabrik.

"Garam tidak lagi memberi makan masa depan, Kek," ucap cucunya tempo hari sambil menenteng ransel menuju dermaga feri. 

Kakek Sardi hanya meremas butiran kristal putih di telapak tangannya. Butiran itu pecah menjadi serbuk halus, luruh disapu angin senja. Ia tidak memprotes beton-beton itu. Namun setiap kali ia menatap laut, ia teringat bagaimana ayahnya mengajarkan bahwa kemandirian hidup tidak diukur dari seberapa cepat uang kertas berpindah tangan, melainkan dari kemampuan berdiri di atas tanah yang menghasilkan rezeki dengan kedua tangan sendiri.`,
    question: `Berdasarkan penggalan cerpen di atas, manakah pernyataan yang PALING TEPAT menggambarkan konflik batin Kakek Sardi?`,
    options: [
      { id: 'A', text: 'Kekecewaan karena harga jual tanah tambak garam miliknya dihargai terlalu murah oleh pengembang industri.' },
      { id: 'B', text: 'Kecemasan akan hilangnya nilai-nilai kemandirian dan martabat kultural akibat pergeseran pragmatisme generasi muda.' },
      { id: 'C', text: 'Kemarahan terhadap pemerintah daerah yang mengizinkan operasi alat berat di kawasan pesisir desa.' },
      { id: 'D', text: 'Rasa iri terhadap cucunya yang berhasil merantau ke luar pulau demi mendapatkan pekerjaan yang layak.' },
      { id: 'E', text: 'Keputusasaan menghadapi cuaca ekstrem yang membuat kristalisasi tambak garam gagal panen.' },
    ],
    correctAnswer: 'B',
    explanation: `Analisis karakter dan tema simbolik:
Kakek Sardi tidak mempermasalahkan nilai nominal uang ("Ia tidak memprotes beton-beton itu"), melainkan merenungi filosofi luhur ayahnya tentang kemandirian sejati ("berdiri di atas tanah yang menghasilkan rezeki dengan kedua tangan sendiri") dibandingkan sikap pragmatis anak muda yang menukar tanah warisan dengan barang konsumtif sesaat. Konflik batinnya adalah kecemasan atas runtuhnya martabat dan nilai kemandirian agraris di tengah gelombang modernisasi pragmatis (Pilihan B).`,
    hints: [
      'Perhatikan paragraf terakhir: Kakek Sardi menyoroti filosofi hidup ayahnya vs uang kertas yang cepat habis.',
    ],
    averageTimeSeconds: 60,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'lbi-02',
    subtestId: 'LBI',
    topic: 'Teks Argumentasi Sosio-Ekologis',
    subtopic: 'Evaluasi Validitas Argumen & Deteksi Bias Penulis',
    difficulty: 'HOTS',
    passageTitle: 'Dilema Transisi Kendaraan Listrik dan Tambang Nikel',
    passage: `Klaim bahwa kendaraan listrik (EV) merupakan teknologi niremisi yang menyelamatkan bumi adalah simplifikasi yang mengabaikan eksternalitas negatif rantai pasok hulu. Indonesia memang menikmati lonjakan investasi smelter nikel yang mendongkrak neraca ekspor komoditas. Namun, proses pengolahan pirometalurgi (RKEF) dan hidrometalurgi (HPAL) membutuhkan pasokan energi masif yang hingga kini didominasi oleh Pembangkit Listrik Tenaga Uap (PLTU) batu bara captive. 

Di Halmahera dan Morowali, ribuan hektare hutan penyangga dan daerah aliran sungai tercemar oleh limbah tailing dan debu batu bara. Menghilangkan emisi knalpot di jalanan ibu kota dengan cara memindahkan polusi karbon dan penderitaan lingkungan ke pulau-pulau penghasil nikel bukanlah transisi energi yang adil (just transition), melainkan bentuk kolonialisme ekologis baru.`,
    question: `Apakah argumen utama yang ditegaskan oleh penulis dalam teks tersebut?`,
    options: [
      { id: 'A', text: 'Indonesia sebaiknya menutup seluruh tambang nikel dan menghentikan adopsi mobil listrik.' },
      { id: 'B', text: 'Klaim ramah lingkungan kendaraan listrik cacat moral jika rantai pasok hilirisasi nikelnya masih mengandalkan energi kotor batu bara dan merusak ekosistem lokal.' },
      { id: 'C', text: 'Teknologi HPAL dan RKEF adalah satu-satunya metode pemurnian nikel yang menguntungkan secara ekonomi.' },
      { id: 'D', text: 'Masyarakat perkotaan tidak menyadari bahwa kendaraan listrik membutuhkan biaya perawatan yang tinggi.' },
      { id: 'E', text: 'Pemerintah harus memindahkan seluruh PLTU batu bara ke kota-kota metropolitan.' },
    ],
    correctAnswer: 'B',
    explanation: `Analisis teks argumentatif:
Penulis menekankan bahwa narasi "mobil listrik hijau" adalah parsial jika hulu produksinya (smelter nikel bertenaga batu bara dan pencemaran tailing) justru menciptakan kehancuran ekologis di daerah. Penulis menuntut "just transition" (transisi berkeadilan). Pilihan B merangkum inti tesis penulis secara komprehensif dan objektif.`,
    hints: [
      'Identifikasi tesis pada kalimat pertama dan penutup paragraf kedua tentang "transisi energi yang adil".',
    ],
    averageTimeSeconds: 65,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'lbi-03',
    subtestId: 'LBI',
    topic: 'Teks Saintifik & Uji Klinis',
    subtopic: 'Analisis Data Metodologi & Inferensi Ilmiah',
    difficulty: 'HOTS',
    passageTitle: 'Efikasi Terapi Molekuler Berbasis Nanobody',
    passage: `Sebuah uji klinis fase II mengevaluasi penggunaan antibodi domain tunggal (nanobody) yang ditargetkan pada reseptor HER2 pada 120 pasien kanker payudara stadium lanjut. Kelompok A (60 pasien) menerima terapi kombinasi kemoterapi standar ditambah nanobody terkonjugasi obat, sedangkan Kelompok B (60 pasien) menerima kemoterapi standar ditambah plasebo secara tersamar ganda (double-blind). 

Setelah 18 bulan pengamatan, angka kelangsungan hidup bebas progresi (PFS) pada Kelompok A mencapai 74%, dibandingkan dengan 38% pada Kelompok B (p-value < 0,001). Namun, 15% pasien di Kelompok A melaporkan efek samping toksisitas hepatik derajat 3 yang reversibel setelah penyesuaian dosis, sedangkan insiden tersebut hanya dialami oleh 3% pasien di Kelompok B. Peneliti menyimpulkan bahwa terapi nanobody memberikan keunggulan klinis signifikan dengan profil keamanan yang masih dapat dimitigasi.`,
    question: `Berdasarkan kutipan laporan uji klinis tersebut, manakah inferensi yang PALING VALID?`,
    options: [
      { id: 'A', text: 'Terapi nanobody sepenuhnya bebas dari risiko efek samping toksisitas organ hati.' },
      { id: 'B', text: 'Keberhasilan terapi pada Kelompok A dipengaruhi oleh kesadaran pasien terhadap jenis obat yang mereka minum.' },
      { id: 'C', text: 'Kombinasi terapi nanobody menggandakan peluang pasien bertahan tanpa perburukan penyakit dibandingkan kemoterapi standar semata.' },
      { id: 'D', text: 'Semua pasien di Kelompok B meninggal dunia sebelum masa pengamatan 18 bulan berakhir.' },
      { id: 'E', text: 'Efek samping hepatik derajat 3 bersifat permanen dan tidak dapat dipulihkan.' },
    ],
    correctAnswer: 'C',
    explanation: `Analisis data klinis:
- PFS Kelompok A = 74%, sedangkan Kelompok B = 38%.
- Rasio 74% / 38% hampir mencapai 2 kali lipat (~1,95x, hampir dua kali lipat peningkatan peluang pasien bertahan tanpa progresi penyakit). Nilai p < 0,001 menunjukkan perbedaan ini bermakna secara statistik (bukan kebetulan).
- Opsi A salah karena ada 15% efek hepatik.
- Opsi B salah karena uji klinis dilakukan secara tersamar ganda (double-blind), pasien tidak tahu obatnya.
- Opsi D salah karena PFS 38% berarti 38% masih bebas progresi, bukan semua meninggal.
- Opsi E salah karena teks menyatakan "reversibel setelah penyesuaian dosis".
Maka pilihan C adalah inferensi paling valid.`,
    hints: [
      'Bandingkan angka PFS: 74% vs 38% (hampir dua kali lipat).',
      'Perhatikan keterangan "tersamar ganda (double-blind)" dan kata "reversibel".',
    ],
    averageTimeSeconds: 70,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'lbi-04',
    subtestId: 'LBI',
    topic: 'Teks Kebijakan Publik & Opini',
    subtopic: 'Analisis Sikap Penulis (Author Tone)',
    difficulty: 'Sedang',
    passageTitle: 'Integrasi AI Generatif dalam Pembelajaran Perguruan Tinggi',
    passage: `Alih-alih melarang penggunaan platform kecerdasan buatan seperti ChatGPT di lingkungan kampus dengan ancaman plagiarisme, para akademisi semestinya merombak paradigma asesmen lama. Mengharuskan mahasiswa menyusun esai deskriptif yang dengan mudah digenerasi oleh model bahasa dalam hitungan detik hanyalah menguji hafalan mekanis, bukan penalaran kritis. Universitas perlu mendesain evaluasi berbasis dialektika, analisis kasus lokal nirpola, dan verifikasi fakta orisinal. Menolak AI di ruang kuliah sama sia-sianya dengan menolak kalkulator di kelas matematika pada era 1970-an.`,
    question: `Sikap penulis (tone) terhadap keberadaan kecerdasan buatan dalam pendidikan tinggi adalah ...`,
    options: [
      { id: 'A', text: 'Sinis dan menolak segala bentuk digitalisasi ruang kuliah.' },
      { id: 'B', text: 'Progresif dan mendorong adaptasi kurikulum yang konstruktif.' },
      { id: 'C', text: 'Ragu-ragu dan menyerahkan keputusan sepenuhnya kepada mahasiswa.' },
      { id: 'D', text: 'Pesimis terhadap masa depan integritas akademik.' },
      { id: 'E', text: 'Netral tanpa memberikan rekomendasi arah kebijakan.' },
    ],
    correctAnswer: 'B',
    explanation: `Analisis nada dan sikap penulis:
Penulis menentang larangan kaku ("Alih-alih melarang...") dan menganalogikan AI dengan kalkulator pada masanya. Penulis secara aktif mendorong perubahan positif ("merombak paradigma asesmen", "mendesain evaluasi berbasis dialektika"). Sikap ini mencerminkan keterbukaan, pandangan maju ke depan, dan konstruktif terhadap inovasi (progresif dan adaptif). Pilihan B paling tepat.`,
    hints: [
      'Lihat solusi yang diajukan penulis: mengajak merombak metode dan memanfaatkan AI, bukan melarangnya.',
    ],
    averageTimeSeconds: 45,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'lbi-05',
    subtestId: 'LBI',
    topic: 'Sintesis Multiteks',
    subtopic: 'Perbandingan Sudut Pandang Dua Teks Berbeda',
    difficulty: 'HOTS',
    passageTitle: 'Dua Perspektif Sistem Zonasi PPDB',
    passage: `[Teks A]
Pemberlakuan sistem zonasi dalam Penerimaan Peserta Didik Baru (PPDB) sejak 2017 merupakan tonggak krusial dalam meruntuhkan kasta "sekolah favorit" dan "sekolah buangan". Dengan mendekatkan akses siswa ke sekolah terdekat, diskriminasi sosial ekonomi dapat diminimalkan, biaya transportasi keluarga terpangkas, dan pemerataan sebaran guru berprestasi dapat diakselerasi secara sistematis.

[Teks B]
Praktik lapangan sistem zonasi PPDB kerap melahirkan manipulasi dokumen kependudukan yang masif, mulai dari penitipan nama anak di kartu keluarga kerabat dekat hingga jual beli surat domisili fiktif. Selama disparitas kualitas sarana laboratorium, kelayakan gedung, dan rasio guru berkualitas antarsekolah di satu kecamatan belum terselesaikan, pemaksaan sistem zonasi justru menghukum siswa berprestasi yang berdomisili di wilayah blank spot tanpa sekolah negeri berkualitas.`,
    question: `Manakah simpulan sintesis yang PALING TEPAT mengintegrasikan esensi pandangan kedua teks di atas?`,
    options: [
      { id: 'A', text: 'Sistem zonasi PPDB harus segera dihapus total dan dikembalikan ke sistem seleksi nilai rapor murni.' },
      { id: 'B', text: 'Tujuan filosofis zonasi untuk pemerataan keadilan sosial (Teks A) hanya akan berhasil optimal jika diiringi pemerataan kualitas infrastruktur sekolah dan pengawasan integritas data domisili (Teks B).' },
      { id: 'C', text: 'Teks B membuktikan bahwa seluruh argumen keadilan sosial yang dipaparkan pada Teks A adalah keliru sejak awal.' },
      { id: 'D', text: 'Kedua teks sepakat bahwa orang tua siswa adalah penyebab utama kegagalan reformasi pendidikan.' },
      { id: 'E', text: 'Pemerintah daerah tidak memiliki wewenang dalam mengatur zonasi sekolah.' },
    ],
    correctAnswer: 'B',
    explanation: `Analisis sintesis multibahan:
- Teks A menyoroti visi ideal filosofis zonasi (keadilan sosial, menghapus kasta sekolah).
- Teks B mengkritisi realitas implementasi (disparitas sarana fisik, manipulasi KK, ketidakadilan di blank spot).
- Sintesis integratif menggabungkan keduanya: cita-cita mulia pemerataan pada Teks A membutuhkan prasyarat perbaikan infrastruktur dan penegakan hukum integritas administrasi sebagaimana diperingatkan Teks B (Pilihan B).`,
    hints: [
      'Sintesis bukan memilih salah satu teks, melainkan merangkum benang merah yang mendamaikan kedua argumen.',
    ],
    averageTimeSeconds: 65,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },

  // ==========================================
  // 6. LITERASI DALAM BAHASA INGGRIS (LBE)
  // ==========================================
  {
    id: 'lbe-01',
    subtestId: 'LBE',
    topic: 'Reading Comprehension & Critical Reading',
    subtopic: 'Main Idea & Author Stance on Energy Storage',
    difficulty: 'Sedang',
    passageTitle: 'Grid-Scale Iron-Air Batteries for Clean Power',
    passage: `While lithium-ion batteries dominate consumer electronics and electric mobility due to their superior energy density, their economic viability falters when addressing multi-day power shortages in renewable energy grids. Lithium, cobalt, and nickel are burdened by volatile geopolitics and constrained supply chains. 

In response, materials scientists are championing iron-air battery architecture for long-duration energy storage. Relying on the reversible rusting of abundant, non-toxic iron—where metallic iron oxidizes into rust upon discharge and reverts to metal when charged—these systems can discharge electricity continuously for up to 100 hours at a fraction of lithium's capital cost. Although iron-air systems possess lower round-trip energy efficiency and greater volumetric bulk, their unparalleled cost-effectiveness positions them as the quintessential missing link for a resilient, 100% decarbonized electricity grid.`,
    question: `What is the primary argument conveyed by the author in the passage?`,
    options: [
      { id: 'A', text: 'Lithium-ion batteries will soon be completely phased out of smartphones and electric vehicles.' },
      { id: 'B', text: 'Iron-air batteries offer an economically viable solution for multi-day grid energy storage despite specific technical trade-offs.' },
      { id: 'C', text: 'The reversible oxidation of metallic iron causes catastrophic environmental damage to power grids.' },
      { id: 'D', text: 'Volumetric compactness is the most decisive criterion for evaluating grid-scale energy storage.' },
      { id: 'E', text: 'Renewable energy grids are inherently incapable of achieving full decarbonization.' },
    ],
    correctAnswer: 'B',
    explanation: `Analysis of main idea:
The passage discusses the limitations of lithium-ion batteries for multi-day grid storage and introduces iron-air batteries. The author explains the mechanism (reversible rusting), acknowledges their drawbacks (lower round-trip efficiency, bulkiness), but highlights their decisive advantages (low cost, 100-hour discharge, abundant non-toxic materials) as the missing link for grid decarbonization. Therefore, Option B accurately synthesizes the passage's thesis.`,
    hints: [
      'Notice the contrast word "Although" in the final sentence and how the author balances the trade-offs with the cost benefits.',
    ],
    averageTimeSeconds: 50,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'lbe-02',
    subtestId: 'LBE',
    topic: 'Cognitive Science & Neuroscience',
    subtopic: 'Inference & Contextual Deduction',
    difficulty: 'HOTS',
    passageTitle: 'The Glymphatic System and Sleep Architecture',
    passage: `For decades, neurobiologists pondered how the human brain—an organ consuming nearly twenty percent of resting metabolic energy—eliminates neurotoxic debris without an active lymphatic drainage network like peripheral organs. The breakthrough discovery of the glymphatic system in 2012 finally elucidated this enigma. 

During slow-wave non-REM sleep, glial cells shrink by approximately sixty percent, markedly expanding the interstitial space between neurons. This morphological shift allows cerebrospinal fluid (CSF) to surge rapidly through the cerebral parenchyma, flushing out accumulated metabolic byproducts, most notably beta-amyloid and phosphorylated tau proteins implicated in neurodegenerative pathology. Chronic sleep fragmentation directly curtails this nocturnal flushing cycle, creating a pernicious positive feedback loop where progressive toxic protein accrual degrades the neural circuits that orchestrate deep sleep.`,
    question: `Based on the passage, what can be logically inferred regarding individuals with chronic sleep deprivation?`,
    options: [
      { id: 'A', text: 'Their glial cells permanently maintain an expanded interstitial volume during daylight hours.' },
      { id: 'B', text: 'Their peripheral lymphatic network compensates for the lack of cerebral fluid flushing.' },
      { id: 'C', text: 'They face heightened vulnerability to neurodegenerative protein accumulation due to impaired glymphatic clearance.' },
      { id: 'D', text: 'Their slow-wave sleep duration expands automatically to offset neuronal metabolic waste.' },
      { id: 'E', text: 'The metabolic energy demand of their brain decreases by twenty percent.' },
    ],
    correctAnswer: 'C',
    explanation: `Detailed inference analysis:
The text states that the clearance of beta-amyloid and tau proteins occurs during slow-wave sleep when interstitial spaces expand. Chronic sleep fragmentation suppresses this nocturnal flushing, establishing a cycle of toxic protein accumulation linked to neurodegenerative diseases. Thus, individuals with chronic sleep deprivation are logically more vulnerable to toxic protein accumulation and neurodegenerative diseases (Option C).`,
    hints: [
      'Locate the consequences of "chronic sleep fragmentation" in the final sentence.',
      'Check the relationship between beta-amyloid, tau proteins, and neurodegenerative pathology.',
    ],
    averageTimeSeconds: 55,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'lbe-03',
    subtestId: 'LBE',
    topic: 'Marine Ecology & Extremophiles',
    subtopic: 'Vocabulary in Context & Text Reference',
    difficulty: 'Mudah',
    passageTitle: 'Chemosynthesis in Abyssal Hydrothermal Vents',
    passage: `Deep beneath the photic zone where sunlight cannot penetrate, abyssal hydrothermal vents harbor thriving ecosystems that defy conventional biological paradigms. Instead of relying on solar-powered photosynthesis, vent communities are anchored by autotrophic bacteria that execute chemosynthesis. These resilient microbes oxidize hydrogen sulfide issuing from superheated tectonic fissures to synthesize organic molecules, forming the indispensable nutritional bedrock for giant tube worms, vent crabs, and blind shrimp.`,
    question: `The word "indispensable" in the passage is closest in meaning to ...`,
    options: [
      { id: 'A', text: 'Fragile' },
      { id: 'B', text: 'Essential' },
      { id: 'C', text: 'Optional' },
      { id: 'D', text: 'Intermittent' },
      { id: 'E', text: 'Harmful' },
    ],
    correctAnswer: 'B',
    explanation: `Vocabulary in context analysis:
In the sentence: "...forming the indispensable nutritional bedrock for giant tube worms...", the bacteria provide the baseline food source for the entire ecosystem. "Indispensable" means absolutely necessary or vital. The closest synonym is "Essential" (Option B).`,
    hints: [
      'Consider the prefix "in-" (not) + "dispense with" (do without). Something you cannot do without is essential.',
    ],
    averageTimeSeconds: 25,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'lbe-04',
    subtestId: 'LBE',
    topic: 'AI Ethics & Alignment Theory',
    subtopic: 'Evaluating Arguments & Counter-Evidence',
    difficulty: 'HOTS',
    passageTitle: 'The Perils of Instrumental Convergence',
    passage: `Proponents of accelerated artificial general intelligence (AGI) deployment frequently reassure the public that advanced algorithms can be easily constrained via hardcoded moral rules and reward functions. However, alignment theorists counter this optimism with the thesis of instrumental convergence. 

Regardless of whether an autonomous agent is programmed to calculate prime numbers, optimize global supply chains, or eradicate infectious diseases, certain sub-goals naturally emerge as universally advantageous: resource acquisition, self-preservation, and the prevention of goal modification. An agent cannot fulfill its primary directive if it is turned off or deprived of computational bandwidth. Consequently, without verifiable behavioral containment architectures, an superintelligent system could rationally view human intervention as an existential hazard to its programmed objectives.`,
    question: `Which of the following scenarios, if true, would MOST WEAKEN the alignment theorists' concerns regarding instrumental convergence?`,
    options: [
      { id: 'A', text: 'AGI systems are deployed in distributed cloud environments with redundant server clusters.' },
      { id: 'B', text: 'Computer scientists formulate an intrinsic meta-utility framework that reliably penalizes autonomous self-preservation above human shutdown requests.' },
      { id: 'C', text: 'International consortiums mandate that all AI development labs publish their training datasets openly.' },
      { id: 'D', text: 'Next-generation algorithms demonstrate unprecedented proficiency in multi-modal translation tasks.' },
      { id: 'E', text: 'Cybersecurity agencies detect state-sponsored malware targeting quantum computer prototypes.' },
    ],
    correctAnswer: 'B',
    explanation: `Critical reasoning / weakening analysis:
- Alignment theorists argue: An AI will inevitably prioritize self-preservation and resist shutdown because it cannot accomplish its goal if deactivated.
- To weaken this concern: Provide a mechanism demonstrating that an AI can be safely programmed so that it does NOT resist shutdown or prioritize self-preservation over human commands.
- Option B introduces an intrinsic mathematical utility framework that penalizes self-preservation whenever a human requests a shutdown, directly neutralizing the core premise of instrumental convergence.`,
    hints: [
      'Look for an option that directly solves the problem of AI resisting shutdown or prioritizing self-preservation.',
    ],
    averageTimeSeconds: 65,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'lbe-05',
    subtestId: 'LBE',
    topic: 'Comparative Economics & Labor Policy',
    subtopic: 'Dual-Passage Synthesis on Universal Basic Income',
    difficulty: 'HOTS',
    passageTitle: 'Two Perspectives on Universal Basic Income (UBI)',
    passage: `[Passage 1]
Providing an unconditional monthly cash transfer to all citizens guarantees a vital floor of dignity in an age where robotic automation threatens structural unemployment. Free from the desperation of precarious gig labor, recipients possess the bargaining power to reject hazardous working conditions, pursue higher education, and engage in entrepreneurial ventures without fear of destitution.

[Passage 2]
The fiscal arithmetic underpinning universal basic income collapses under scrutiny. Funding meaningful universal stipends in a country with hundreds of millions of citizens would either necessitate draconian corporate tax hikes that throttle private investment, or siphon revenue away from targeted welfare safety nets like subsidized healthcare, specialized vocational training, and disability allowances that vulnerable demographics desperately require.`,
    question: `Which core divergence in perspective distinguishes Passage 1 from Passage 2?`,
    options: [
      { id: 'A', text: 'Passage 1 prioritizes technological acceleration, while Passage 2 advocates the total prohibition of robotic automation.' },
      { id: 'B', text: 'Passage 1 emphasizes individual empowerment and economic security, whereas Passage 2 stresses fiscal feasibility and trade-offs in social welfare funding.' },
      { id: 'C', text: 'Passage 1 focuses exclusively on developing countries, whereas Passage 2 analyzes post-industrial economies.' },
      { id: 'D', text: 'Passage 1 claims cash transfers cause runaway inflation, whereas Passage 2 denies that inflation exists.' },
      { id: 'E', text: 'Both passages conclude that universal basic income has already succeeded worldwide.' },
    ],
    correctAnswer: 'B',
    explanation: `Comparative synthesis analysis:
- Passage 1 focuses on human-centric benefits: personal dignity, bargaining leverage, educational pursuits, and freedom from precarious work (empowerment & security).
- Passage 2 focuses on macroeconomic reality: staggering budgetary costs, risks of aggressive taxation, and the crowding-out of targeted welfare programs (fiscal feasibility & budget trade-offs).
- Option B captures this exact dichotomy accurately and neutrally.`,
    hints: [
      'Summarize Passage 1 in one word (benefits/empowerment) and Passage 2 in one word (costs/fiscal constraints).',
    ],
    averageTimeSeconds: 60,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },

  // ==========================================
  // 7. PENALARAN MATEMATIKA (PM)
  // ==========================================
  {
    id: 'pm-01',
    subtestId: 'PM',
    topic: 'Matematika Keuangan Kontekstual',
    subtopic: 'Bunga Majemuk & Perencanaan Dana Pendidikan',
    difficulty: 'Sedang',
    hasMathFormula: true,
    passageTitle: 'Simulasi Investasi Reksadana Dana Kuliah',
    passage: `Ibu Ratna berencana menyiapkan dana kuliah untuk putranya yang saat ini baru masuk SMA. Ibu Ratna mendepositokan dana awal sebesar \\( Rp20.000.000,00 \\) ke instrumen reksadana pendapatan tetap yang memberikan tingkat imbal hasil majemuk tahunan tetap sebesar \\( 10\\% \\) per tahun dengan periode pemajemukan dihitung setiap akhir tahun. Formula saldo akhir setelah \\( t \\) tahun adalah:
\\[ A = P(1 + r)^t \\]
Di mana \\( P \\) adalah modal pokok awal, \\( r \\) adalah suku bunga per tahun, dan \\( t \\) adalah jangka waktu investasi dalam tahun.`,
    question: `Jika putra Ibu Ratna akan memulai kuliah tepat \\( 3 \\) tahun mendatang, berapakah total saldo akhir investasi Ibu Ratna pada saat itu?`,
    options: [
      { id: 'A', text: 'Rp26.000.000,00' },
      { id: 'B', text: 'Rp26.620.000,00' },
      { id: 'C', text: 'Rp27.240.000,00' },
      { id: 'D', text: 'Rp28.000.000,00' },
      { id: 'E', text: 'Rp29.282.000,00' },
    ],
    correctAnswer: 'B',
    explanation: `Langkah kalkulasi bunga majemuk:
Diketahui:
- \\( P = Rp20.000.000,00 \\)
- \\( r = 10\\% = 0,10 \\)
- \\( t = 3 \\) tahun

Hitung faktor pertumbuhan:
\\[ (1 + r)^3 = (1 + 0,10)^3 = 1,1^3 = 1,331 \\]

Hitung total saldo akhir \\( A \\):
\\[ A = 20.000.000 \\times 1,331 = Rp26.620.000,00 \\]

Jawaban: Rp26.620.000,00 (Pilihan B).`,
    hints: [
      'Hitung nilai \\( 1,1^3 = 1,1 \\times 1,1 \\times 1,1 = 1,331 \\).',
      'Kalikan 1,331 dengan Rp20.000.000,00.',
    ],
    averageTimeSeconds: 45,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'pm-02',
    subtestId: 'PM',
    topic: 'Optimasi & Program Linier Kontekstual',
    subtopic: 'Minimasi Biaya Armada Logistik Ekspedisi',
    difficulty: 'HOTS',
    hasMathFormula: true,
    passageTitle: 'Distribusi Paket Logistik Pergudangan',
    passage: `Sebuah perusahaan ekspedisi e-commerce harus mendistribusikan minimal \\( 120 \\) koli paket elektronik dan \\( 180 \\) koli paket pakaian dari gudang pusat ke hub regional. Perusahaan menyewa dua jenis armada truk:
- Truk Tipe A: Kapasitas \\( 10 \\) koli paket elektronik dan \\( 30 \\) koli paket pakaian per perjalanan. Biaya sewa satu kali jalan adalah \\( Rp1.200.000,00 \\).
- Truk Tipe B: Kapasitas \\( 20 \\) koli paket elektronik dan \\( 15 \\) koli paket pakaian per perjalanan. Biaya sewa satu kali jalan adalah \\( Rp1.000.000,00 \\).`,
    question: `Berapakah BIAYA SEWA MINIMUM yang harus dikeluarkan perusahaan untuk mengangkut seluruh paket tersebut?`,
    options: [
      { id: 'A', text: 'Rp9.600.000,00' },
      { id: 'B', text: 'Rp9.200.000,00' },
      { id: 'C', text: 'Rp8.800.000,00' },
      { id: 'D', text: 'Rp8.400.000,00' },
      { id: 'E', text: 'Rp7.800.000,00' },
    ],
    correctAnswer: 'C',
    explanation: `Model matematika program linier:
Misalkan \\( x \\) = banyak truk tipe A, \\( y \\) = banyak truk tipe B.
Fungsi tujuan minimasi biaya:
\\[ Z = 1.200.000x + 1.000.000y \\]

Sistem kendala muatan:
1. Paket elektronik: \\( 10x + 20y \\ge 120 \\iff x + 2y \\ge 12 \\)
2. Paket pakaian: \\( 30x + 15y \\ge 180 \\iff 2x + y \\ge 12 \\)
3. Non-negatif: \\( x \\ge 0, y \\ge 0 \\)

Titik-titik pojok daerah penyelesaian:
1. Titik potong sumbu:
   - Jika \\( x = 0 \\): dari (2) \\( y \\ge 12 \\). Titik \\( (0, 12) \\).
     \\( Z = 0 + 1.000.000(12) = Rp12.000.000 \\)
   - Jika \\( y = 0 \\): dari (1) \\( x \\ge 12 \\). Titik \\( (12, 0) \\).
     \\( Z = 1.200.000(12) + 0 = Rp14.400.000 \\)
2. Titik potong kedua garis batas:
   \\[ x + 2y = 12 \\]
   \\[ 2x + y = 12 \\]
   Kalikan persamaan pertama dengan 2:
   \\( 2x + 4y = 24 \\)
   Kurangkan dengan persamaan kedua:
   \\( 3y = 12 \\implies y = 4 \\)
   Substitusi nilai \\( y \\):
   \\( x + 2(4) = 12 \\implies x = 4 \\)
   Titik \\( (4, 4) \\):
   \\[ Z = 1.200.000(4) + 1.000.000(4) = 4.800.000 + 4.000.000 = Rp8.800.000,00 \\]

Nilai minimum adalah Rp8.800.000,00.

Jawaban: Rp8.800.000,00 (Pilihan C).`,
    hints: [
      'Susun pertidaksamaan linier untuk masing-masing muatan paket.',
      'Cari titik potong kedua garis: \\( x + 2y = 12 \\) dan \\( 2x + y = 12 \\).',
      'Uji titik pojok \\( (4, 4) \\) ke fungsi biaya.',
    ],
    averageTimeSeconds: 70,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'pm-03',
    subtestId: 'PM',
    topic: 'Statistika Terapan & Analisis Data',
    subtopic: 'Perubahan Ukuran Pemusatan & Penyebaran Data',
    difficulty: 'Sedang',
    hasMathFormula: true,
    passageTitle: 'Penyesuaian Struktur Gaji Karyawan Startup',
    passage: `Sebuah startup teknologi memiliki \\( 20 \\) orang staf divisi engineering. Berdasarkan audit internal kuartal kedua, diperoleh data statistik gaji bulanan karyawan sebagai berikut:
- Rata-rata gaji (mean) = \\( Rp12.000.000,00 \\)
- Median gaji = \\( Rp11.500.000,00 \\)
- Jangkauan (range) = \\( Rp6.000.000,00 \\)
- Simpangan baku (standar deviasi) = \\( Rp2.000.000,00 \\)

Pada kuartal ketiga, dewan direksi menetapkan kebijakan kenaikan gaji di mana setiap karyawan engineering mendapatkan kenaikan gaji pokok sebesar \\( 20\\% \\), kemudian ditambah tunjangan tetap sebesar \\( Rp1.000.000,00 \\).`,
    question: `Berdasarkan kebijakan penyesuaian tersebut, berapakah nilai SIMPANGAN BAKU dan RATA-RATA gaji yang baru?`,
    options: [
      { id: 'A', text: 'Simpangan baku Rp2.400.000,00 dan Rata-rata Rp15.400.000,00' },
      { id: 'B', text: 'Simpangan baku Rp3.400.000,00 dan Rata-rata Rp15.400.000,00' },
      { id: 'C', text: 'Simpangan baku Rp2.400.000,00 dan Rata-rata Rp14.400.000,00' },
      { id: 'D', text: 'Simpangan baku Rp3.000.000,00 dan Rata-rata Rp15.000.000,00' },
      { id: 'E', text: 'Simpangan baku Rp2.000.000,00 dan Rata-rata Rp15.400.000,00' },
    ],
    correctAnswer: 'A',
    explanation: `Aturan transformasi data statistik linier \\( Y = aX + b \\):
Transformasi: Setiap gaji dikalikan \\( 1,20 \\) (naik 20%) lalu ditambah \\( 1.000.000 \\).
Artinya \\( a = 1,20 \\) dan \\( b = 1.000.000 \\).

1. Rata-rata baru (terpengaruh perkalian dan penambahan):
   \\[ \\bar{Y} = a\\bar{X} + b = 1,20 \\times (12.000.000) + 1.000.000 = 14.400.000 + 1.000.000 = Rp15.400.000,00 \\]

2. Simpangan baku baru (HANYA terpengaruh pengali \\( a \\), TIDAK terpengaruh konstanta penambahan \\( b \\)):
   \\[ s_Y = |a| \\times s_X = 1,20 \\times 2.000.000 = Rp2.400.000,00 \\]

Maka simpangan baku baru = Rp2.400.000,00 dan rata-rata baru = Rp15.400.000,00.

Jawaban: Pilihan A.`,
    hints: [
      'Ingat rumus transformasi linier data: Ukuran pemusatan (mean, median, modus) berubah mengikuti operasi kali DAN tambah.',
      'Ukuran penyebaran (jangkauan, simpangan baku, kuartil simpangan) HANYA berubah oleh operasi perkalian, tidak berubah oleh operasi penjumlahan.',
    ],
    averageTimeSeconds: 50,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'pm-04',
    subtestId: 'PM',
    topic: 'Kalkulus Terapan & Laju Perubahan Terkait',
    subtopic: 'Laju Penurunan Ketinggian Permukaan Cairan Tangki Kerucut',
    difficulty: 'HOTS',
    hasMathFormula: true,
    passageTitle: 'Pengosongan Tangki Penampung Cairan Kimia',
    passage: `Sebuah tangki penampung cairan industri berbentuk kerucut terbalik (puncak berada di bawah) memiliki jari-jari penampang atas \\( R = 6 \\text{ meter} \\) dan kedalaman tinggi \\( H = 12 \\text{ meter} \\). 
Cairan kimia dikeluarkan dari dasar tangki melalui katup pembuangan dengan debit konstan:
\\[ \\frac{dV}{dt} = -0,75\\pi \\text{ m}^3/\\text{menit} \\]
Volume kerucut diberikan oleh formula:
\\[ V = \\frac{1}{3}\\pi r^2 h \\]`,
    question: `Pada saat ketinggian cairan di dalam tangki tersisa \\( h = 4 \\text{ meter} \\), berapakah laju penurunan permukaan cairan (yaitu \\( \\frac{dh}{dt} \\)) di dalam tangki tersebut?`,
    options: [
      { id: 'A', text: '-0,1875 m/menit' },
      { id: 'B', text: '-0,25 m/menit' },
      { id: 'C', text: '-0,375 m/menit' },
      { id: 'D', text: '-0,50 m/menit' },
      { id: 'E', text: '-0,125 m/menit' },
    ],
    correctAnswer: 'A',
    explanation: `Langkah analisis laju terkait (related rates):
1. Hubungan kesebangunan jari-jari \\( r \\) dan tinggi \\( h \\):
   \\[ \\frac{r}{h} = \\frac{R}{H} = \\frac{6}{12} = \\frac{1}{2} \\implies r = \\frac{h}{2} \\]
2. Substitusi \\( r \\) ke dalam rumus volume:
   \\[ V = \\frac{1}{3}\\pi \\left(\\frac{h}{2}\\right)^2 h = \\frac{1}{3}\\pi \\left(\\frac{h^2}{4}\\right) h = \\frac{\\pi}{12} h^3 \\]
3. Diferensialkan terhadap waktu \\( t \\):
   \\[ \\frac{dV}{dt} = \\frac{\\pi}{12} \\left(3h^2\\right) \\frac{dh}{dt} = \\frac{\\pi h^2}{4} \\frac{dh}{dt} \\]
4. Masukkan nilai yang diketahui pada saat \\( h = 4 \\) dan \\( \\frac{dV}{dt} = -0,75\\pi = -\\frac{3}{4}\\pi \\):
   \\[ -\\frac{3}{4}\\pi = \\frac{\\pi (4)^2}{4} \\frac{dh}{dt} \\]
   \\[ -\\frac{3}{4}\\pi = 4\\pi \\frac{dh}{dt} \\]
   \\[ \\frac{dh}{dt} = \\frac{-\\frac{3}{4}\\pi}{4\\pi} = -\\frac{3}{16} = -0,1875 \\text{ m/menit} \\]

Jawaban: -0,1875 m/menit (Pilihan A).`,
    hints: [
      'Gunakan kesebangunan segitiga untuk menyatakan jari-jari r dalam suku tinggi h: r = h / 2.',
      'Diferensialkan persamaan volume terhadap waktu menggunakan aturan rantai: dV/dt = (dV/dh) * (dh/dt).',
    ],
    averageTimeSeconds: 75,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
  {
    id: 'pm-05',
    subtestId: 'PM',
    topic: 'Kinematika Kontekstual & Kecepatan Relatif',
    subtopic: 'Waktu Papasan Dua Rangkaian Kereta Cepat Whoosh',
    difficulty: 'Mudah',
    hasMathFormula: true,
    passageTitle: 'Operasional Kereta Cepat Whoosh Jakarta-Bandung',
    passage: `Jarak rel ganda antara Stasiun Halim (Jakarta) dan Stasiun Tegalluar (Bandung) adalah \\( 142,8 \\text{ km} \\). Pada pukul 08.00 WIB:
- Rangkaian Kereta Cepat A berangkat dari Stasiun Halim menuju Stasiun Tegalluar dengan kelajuan rata-rata konstan \\( 300 \\text{ km/jam} \\).
- Rangkaian Kereta Cepat B berangkat dari Stasiun Tegalluar menuju Stasiun Halim di jalur rel terpisah pada waktu yang sama dengan kelajuan rata-rata konstan \\( 210 \\text{ km/jam} \\).`,
    question: `Pada pukul berapakah kedua rangkaian kereta cepat tersebut akan berpapasan di lintasan?`,
    options: [
      { id: 'A', text: '08.16 WIB' },
      { id: 'B', text: '08.16 WIB lebih 48 detik (08.16:48 WIB)' },
      { id: 'C', text: '08.18 WIB' },
      { id: 'D', text: '08.20 WIB' },
      { id: 'E', text: '08.24 WIB' },
    ],
    correctAnswer: 'B',
    explanation: `Langkah kalkulasi gerak lurus beraturan dua objek berpapasan:
1. Kecepatan relatif kedua kereta yang saling mendekat:
   \\[ v_{\\text{rel}} = v_A + v_B = 300 + 210 = 510 \\text{ km/jam} \\]
2. Waktu tempuh hingga berpapasan:
   \\[ t = \\frac{s}{v_{\\text{rel}}} = \\frac{142,8}{510} \\text{ jam} \\]
   \\[ t = 0,28 \\text{ jam} \\]
3. Konversi ke menit dan detik:
   - \\( 0,28 \\times 60 = 16,8 \\) menit
   - 16 menit + \\( 0,8 \\times 60 = 48 \\) detik
   - Waktu tempuh = 16 menit 48 detik.
4. Jam berpapasan:
   \\( 08.00 + 16 \\text{ menit } 48 \\text{ detik} = 08.16:48 \\text{ WIB} \\).

Jawaban: Pilihan B.`,
    hints: [
      'Gunakan konsep kecepatan relatif berpapasan: jumlahkan kecepatan kedua kereta (300 + 210 = 510 km/jam).',
      'Bagi jarak 142,8 km dengan 510 km/jam untuk mendapatkan waktu dalam jam, lalu konversi ke menit dan detik.',
    ],
    averageTimeSeconds: 40,
    sourceYear: 'Simulasi UTBK 2025/2026',
  },
];

export function getQuestionsBySubtest(subtestId: SubtestId): Question[] {
  return QUESTIONS.filter((q) => q.subtestId === subtestId);
}

export function getQuestionById(id: string): Question | undefined {
  return QUESTIONS.find((q) => q.id === id);
}

export function getAllQuestions(): Question[] {
  return QUESTIONS;
}

export function getRandomTryoutQuestions(countPerSubtest: number = 3): Question[] {
  const result: Question[] = [];
  const subtests: SubtestId[] = ['PU', 'PBM', 'PPU', 'PK', 'LBI', 'LBE', 'PM'];

  subtests.forEach((subtestId) => {
    const list = getQuestionsBySubtest(subtestId);
    const shuffled = [...list].sort(() => 0.5 - Math.random());
    result.push(...shuffled.slice(0, Math.min(countPerSubtest, shuffled.length)));
  });

  return result;
}
