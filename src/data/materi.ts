import { Material, SubtestId, QuestionDifficulty } from "@/types";

export interface ConceptQuiz {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DetailedMaterial extends Material {
  keyConcepts: string[];
  conceptQuizzes: ConceptQuiz[];
}

export const MATERIALS_DATA: DetailedMaterial[] = [
  // 1. TPS - Penalaran Umum (PU)
  {
    id: "materi-pu",
    subtestId: "PU",
    title: "Logika Penalaran Deduktif & Induktif SNBT",
    slug: "penalaran-umum",
    summary: "Kuasai hukum silogisme, modus ponens, modus tollens, hukum ekuivalensi De Morgan, serta teknik membaca tren data grafik/tabel secara presisi tanpa terjebak opini liar.",
    estimatedReadTimeMinutes: 18,
    difficulty: "Sedang",
    tags: ["Silogisme", "Modus Ponens", "Grafik & Tren", "Hukum De Morgan", "Simpulan Logis"],
    keyConcepts: [
      "Hukum Modus Ponens: Jika $p \\rightarrow q$ benar dan $p$ terjadi, maka $q$ pasti terjadi.",
      "Hukum Modus Tollens: Jika $p \\rightarrow q$ benar dan $\\sim q$ terjadi, maka $\\sim p$ pasti terjadi.",
      "Kontraposisi: Pernyataan implikasi $p \\rightarrow q$ bernilai setara tepat dengan $\\sim q \\rightarrow \\sim p$.",
      "Kuantor: Ingkaran dari 'Semua A adalah B' adalah 'Ada beberapa A yang bukan B'.",
      "Analisis Tren: Selalu perhatikan sumbu data, selisih pertumbuhan absolut vs pertumbuhan persentase."
    ],
    sections: [
      {
        id: "pu-sec-1",
        title: "1. Logika Implikasi dan Silogisme",
        content: `Dalam UTBK SNBT, penalaran deduktif menuntut penarikan simpulan mutlak berdasarkan premis yang diberikan, bukan berdasarkan pengetahuan umum di luar teks.

Aturan fundamental yang sering diuji:
1. **Modus Ponens**:
   - Premis 1: $p \\rightarrow q$ (Jika hujan deras, maka jalanan licin)
   - Premis 2: $p$ (Hujan deras)
   - Simpulan mutlak: $q$ (Jalanan licin)

2. **Modus Tollens**:
   - Premis 1: $p \\rightarrow q$ (Jika siswa belajar konsisten, maka nilai tryout meningkat)
   - Premis 2: $\\sim q$ (Nilai tryout tidak meningkat)
   - Simpulan mutlak: $\\sim p$ (Siswa tidak belajar konsisten)

3. **Silogisme Hipotetis**:
   - Premis 1: $p \\rightarrow q$
   - Premis 2: $q \\rightarrow r$
   - Simpulan: $p \\rightarrow r$

> **Jebakan Klasik UTBK**:
> Bila diketahui $p \\rightarrow q$ dan diketahui $q$ terjadi, TIDAK DAPAT DISIMPULKAN bahwa $p$ terjadi (Kekeliruan Menegaskan Konsekuen). Contoh: "Jika lampu mati, rumah gelap. Rumah gelap, maka lampu mati." (Salah, bisa saja memang malam hari dan dimatikan sengaja).`,
        examples: [
          {
            problem: "Semua atlet pelatnas memiliki daya tahan fisik prima. Sebagian mahasiswa kedokteran adalah atlet pelatnas. Simpulan yang benar adalah...",
            options: [
              "Semua mahasiswa kedokteran memiliki daya tahan fisik prima",
              "Sebagian mahasiswa kedokteran memiliki daya tahan fisik prima",
              "Semua atlet pelatnas adalah mahasiswa kedokteran",
              "Daya tahan fisik prima hanya dimiliki mahasiswa kedokteran",
              "Sebagian atlet pelatnas tidak memiliki daya tahan fisik prima"
            ],
            solution: "B",
            explanation: "Karena 'Sebagian mahasiswa kedokteran adalah atlet pelatnas' dan seluruh himpunan atlet pelatnas masuk dalam himpunan orang yang berdaya tahan fisik prima, maka irisan mahasiswa kedokteran tersebut pasti memiliki daya tahan fisik prima.",
            tip: "Gunakan diagram Venn 3 lingkaran (Kedokteran, Atlet Pelatnas, Daya Tahan Prima) untuk memverifikasi dalam waktu kurang dari 30 detik."
          }
        ]
      },
      {
        id: "pu-sec-2",
        title: "2. Ekuivalensi & Ingkaran Pernyataan Majemuk",
        content: `Sering kali pilihan jawaban UTBK mengubah redaksi kalimat menggunakan rumus ekuivalensi logika:

1. **Ekuivalensi Implikasi**:
   $$p \\rightarrow q \\equiv \\sim p \\lor q \\equiv \\sim q \\rightarrow \\sim p$$
   Kalimat: "Jika kamu berusaha keras, maka kamu akan lulus PTN" setara dengan "Kamu tidak berusaha keras ATAU kamu lulus PTN", dan setara pula dengan "Jika kamu tidak lulus PTN, maka kamu tidak berusaha keras".

2. **Hukum De Morgan (Ingkaran Konjungsi & Disjungsi)**:
   $$\\sim(p \\land q) \\equiv \\sim p \\lor \\sim q$$
   $$\\sim(p \\lor q) \\equiv \\sim p \\land \\sim q$$

3. **Ingkaran Implikasi**:
   $$\\sim(p \\rightarrow q) \\equiv p \\land \\sim q$$
   Ingkaran dari "Jika hujan, maka jalanan basah" BUKAN "Jika tidak hujan, maka jalan tidak basah", melainkan "Hujan terjadi DAN jalanan tidak basah".`,
      },
      {
        id: "pu-sec-3",
        title: "3. Penalaran Induktif & Interpretasi Data Grafik",
        content: `Soal penalaran induktif menguji kemampuan menarik kesimpulan kecenderungan (tren) yang paling mungkin benar.
Kunci praktis membaca grafik di SNBT:
- **Perhatikan Sumbu Y**: Apakah skala dimulai dari 0 atau dipotong (*truncated graph*)?
- **Bedakan Pertumbuhan**: Pertumbuhan nominal (selisih angka absolut) berbeda dengan laju pertumbuhan persentase ($\\Delta \\% = \\frac{Y_2 - Y_1}{Y_1} \\times 100\\%$).
- **Hindari Ekstrapolasi Berlebihan**: Jangan menyimpulkan kondisi masa depan di luar titik batas data kecuali ditanyakan 'proyeksi tren linier'.`
      }
    ],
    keyFormulas: [
      {
        name: "Kontraposisi Ekuivalen",
        formula: "p \\rightarrow q \\iff \\sim q \\rightarrow \\sim p",
        description: "Suatu implikasi ekuivalen logis dengan kontraposisinya."
      },
      {
        name: "Hukum De Morgan",
        formula: "\\sim(p \\land q) \\equiv \\sim p \\lor \\sim q",
        description: "Negasi dari pernyataan 'dan' berubah menjadi 'atau' untuk masing-masing ingkarannya."
      },
      {
        name: "Laju Perubahan Persentase",
        formula: "\\text{Laju Tren } \\% = \\frac{X_{akhir} - X_{awal}}{X_{awal}} \\times 100\\%",
        description: "Menghitung lonjakan atau penurunan data numerik pada soal diagram grafik UTBK."
      }
    ],
    cheatsheetTips: [
      "Jika menemukan kata 'semua' + 'beberapa', simpulan hampir selalu mengandung kata 'beberapa / sebagian'.",
      "Perhatikan negasi terselubung seperti kata 'jarang', 'mustahil', 'hanya jika'.",
      "Pada soal grafik, baca pertanyaan terlebih dahulu sebelum membaca seluruh tabel atau legenda data."
    ],
    conceptQuizzes: [
      {
        id: "quiz-pu-1",
        question: "Ingkaran dari kalimat: 'Jika cuaca mendung, maka Adi membawa payung' adalah...",
        options: [
          "Jika cuaca cerah, maka Adi tidak membawa payung",
          "Cuaca mendung dan Adi tidak membawa payung",
          "Cuaca mendung atau Adi membawa payung",
          "Jika Adi tidak membawa payung, cuaca cerah",
          "Cuaca tidak mendung dan Adi membawa payung"
        ],
        correctIndex: 1,
        explanation: "Ingkaran dari implikasi $p \\rightarrow q$ adalah $p \\land \\sim q$. Jadi premis pertama tetap terjadi ('Cuaca mendung') DAN kesimpulan diingkari ('Adi tidak membawa payung')."
      },
      {
        id: "quiz-pu-2",
        question: "Premis 1: Jika ekspor manufaktur meningkat, maka cadangan devisa bertambah.\nPremis 2: Cadangan devisa tidak bertambah.\nSimpulan logis yang sah adalah...",
        options: [
          "Ekspor manufaktur meningkat",
          "Cadangan devisa tetap stabil",
          "Ekspor manufaktur tidak meningkat",
          "Pemerintah menaikkan pajak ekspor",
          "Tidak dapat ditarik simpulan"
        ],
        correctIndex: 2,
        explanation: "Berdasarkan aturan Modus Tollens: $p \\rightarrow q$ dan $\\sim q$, maka kesimpulannya adalah $\\sim p$ (Ekspor manufaktur tidak meningkat)."
      }
    ],
    relatedQuestionIds: ["pu-01", "pu-02", "pu-03"]
  },

  // 2. TPS - Pemahaman Bacaan dan Menulis (PBM)
  {
    id: "materi-pbm",
    subtestId: "PBM",
    title: "Bedah Tuntas EYD V, Kalimat Efektif & Kohesi Paragraf",
    slug: "pemahaman-bacaan-menulis",
    summary: "Pelajari kaidah Ejaan Yang Disempurnakan Edisi V (EYD V), struktur SPOK wajib kalimat baku, tanda baca krusial (titik dua, titik koma), serta konjungsi intrakalimat vs antarkalimat.",
    estimatedReadTimeMinutes: 20,
    difficulty: "Sedang",
    tags: ["EYD V", "Kalimat Efektif", "Tanda Baca", "Konjungsi", "Kepaduan Paragraf"],
    keyConcepts: [
      "Struktur Wajib Kalimat: Minimal memiliki Subjek (S) dan Predikat (P) yang jelas tanpa diawali preposisi di posisi subjek.",
      "Tanda Titik Dua (:): Hanya dipakai di akhir pernyataan lengkap yang diikuti perincian, BUKAN langsung setelah kata kerja / predikat.",
      "Tanda Titik Koma (;): Pengganti konjungsi penghubung kalimat setara, atau pemisah rincian klausa majemuk kompleks.",
      "Konjungsi Antarkalimat: Wajib diawali huruf kapital dan diikuti tanda koma (Contoh: *Oleh karena itu,*, *Namun,*, *Selain itu,*).",
      "Kata Hubung Intrakalimat: Tidak boleh mengawali kalimat tunggal (Contoh salah: 'Sehingga proyek tersebut mangkrak')."
    ],
    sections: [
      {
        id: "pbm-sec-1",
        title: "1. Syarat Mutlak Kalimat Efektif",
        content: `Banyak soal PBM meminta menemukan kalimat yang TIDAK efektif atau memperbaiki struktur kalimat rancu.

Ciri-ciri Kalimat Efektif:
1. **Kesepadanan Struktur**:
   - Subjek tidak boleh didahului preposisi (*bagi, untuk, dalam, kepada*).
   - *Salah*: *Dalam penelitian ini membuktikan bahwa...* (Tidak ada Subjek!)
   - *Benar*: *Penelitian ini membuktikan bahwa...* ATAU *Dalam penelitian ini, peneliti membuktikan bahwa...*
2. **Keparalelan Bentuk (Kesejajaran)**:
   - Jika rincian pertama berbentuk verba *me-*, rincian berikutnya harus verba *me-*.
   - *Salah*: *Tugas panitia adalah merencanakan acara, pengawasan dana, dan evaluasi hasil.*
   - *Benar*: *Tugas panitia adalah merencanakan acara, mengawasi dana, dan mengevaluasi hasil.*
3. **Kehematan Kata**:
   - Menghindari pleonasme (pengulangan makna sama): *demi untuk* (salah), *agar supaya* (salah), *para hadirin sekalian* (salah).
4. **Ketegasan & Kelogisan**:
   - *Salah*: *Waktu dan tempat kami persilakan.* (Waktu dan tempat tidak bisa dipersilakan).
   - *Benar*: *Bapak Rektor kami persilakan.*`
      },
      {
        id: "pbm-sec-2",
        title: "2. Kaidah EYD V & Tanda Baca Krusial",
        content: `Poin krusial tanda baca menurut Pedoman Umum EYD V:
- **Tanda Koma Sebelum Konjungsi Pertentangan**: Wajib ada tanda koma sebelum *tetapi, melainkan, sedangkan*.
  Contoh: *Saya ingin hadir, tetapi hujan sangat lebat.*
- **Anak Kalimat Mendahului Induk Kalimat**: Wajib menggunakan koma.
  Contoh: *Karena terlambat bangun tidur, Budi tertinggal kereta pagi.*
  (Tetapi jika induk mendahului anak: *Budi tertinggal kereta pagi karena terlambat bangun tidur* -> tanpa koma!)
- **Tanda Titik Dua (:)**:
  *Salah*: *Fakultas ini membuka prodi: Kedokteran, Farmasi, dan Gigi.* (Langsung setelah predikat).
  *Benar*: *Fakultas ini membuka tiga prodi unggulan: Kedokteran, Farmasi, dan Gigi.*`
      }
    ],
    keyFormulas: [
      {
        name: "Format Kalimat Baku Minimal",
        formula: "\\text{Kalimat} = \\text{Subjek (S)} + \\text{Predikat (P)} + (\\text{Objek/Keterangan})",
        description: "Kalimat wajib memiliki S dan P mandiri tanpa didahului preposisi pengabur subjek."
      },
      {
        name: "Struktur Konjungsi Antarkalimat",
        formula: "\\text{[Kalimat 1]}. \\text{ [Konjungsi]}, \\text{ [Klausa Kalimat 2]}.",
        description: "Konjungsi antarkalimat selalu diawali huruf kapital dan diakhiri tanda koma."
      }
    ],
    cheatsheetTips: [
      "Cari kata kerja berimbuhan 'me-' atau 'ber-' untuk mengidentifikasi Predikat dengan cepat.",
      "Kata 'di mana' hanya untuk keterangan tempat fisik, tidak boleh dipakai sebagai kata ganti relative pengganti 'yang'.",
      "Perhatikan kata hubung berpasangan: *bukan... melainkan...*, *tidak... tetapi...*, *antara... dan...* (bukan *antara... dengan...*)."
    ],
    conceptQuizzes: [
      {
        id: "quiz-pbm-1",
        question: "Manakah kalimat berikut yang paling memenuhi kaidah kalimat efektif?",
        options: [
          "Bagi mahasiswa yang belum membayar UKT tidak diperkenankan mengikuti ujian.",
          "Penelitian ini bertujuan untuk mengetahui dampak polusi dan mengevaluasi kebijakan lingkungan.",
          "Di dalam rapat tersebut memutuskan anggaran tahunan organisasi.",
          "Para hadirin semua dimohon untuk berdiri dengan tenang.",
          "Karena sakit demam berdarah sehingga ia dirawat di rumah sakit."
        ],
        correctIndex: 1,
        explanation: "Pilihan B memiliki struktur SPOK sepadan dan paralel ('mengetahui dampak' dan 'mengevaluasi kebijakan'). Pilihan A dan C kehilangan subjek karena diawali preposisi ('Bagi...', 'Di dalam...'). Pilihan D pleonastis ('Para hadirin semua'). Pilihan E rancu karena ada dua konjungsi ('Karena... sehingga...')."
      }
    ],
    relatedQuestionIds: ["pbm-01", "pbm-02"]
  },

  // 3. TPS - Pengetahuan dan Pemahaman Umum (PPU)
  {
    id: "materi-ppu",
    subtestId: "PPU",
    title: "Kosakata Ilmiah, Makna Kontekstual & Hubungan Semantik",
    slug: "pengetahuan-pemahaman-umum",
    summary: "Perkaya perbendaharaan kata serapan baku, pemaknaan idiom/metafora, relasi semantik (hiponim, hipernim, antonim), serta klasifikasi fungsi semantik frasa.",
    estimatedReadTimeMinutes: 16,
    difficulty: "Mudah",
    tags: ["Sinonim & Antonim", "Makna Kontekstual", "Kosakata Serapan", "Frasa & Diksi", "Kelogisan Wacana"],
    keyConcepts: [
      "Makna Konotatif vs Denotatif: Tentukan makna kata berlandaskan situasi konteks bacaan, bukan arti kamus kaku semata.",
      "Hubungan Hipernim - Hiponim: Hipernim adalah kata umum (payung), sedangkan hiponim adalah kata khusus bagian dari genus tersebut.",
      "Frasa Endosentris: Frasa yang memiliki unsur inti (distribusinya setara dengan salah satu unsurnya).",
      "Afiksasi Makna: Pahami variasi arti awalan *pe-*, *me-*, dan konfiks *ke-...-an* (menyatakan hal, keadaan, atau ketidaksengajaan)."
    ],
    sections: [
      {
        id: "ppu-sec-1",
        title: "1. Makna Kontekstual & Analisis Diksi",
        content: `Soal PPU sering menguji arti kata sulit atau kata serapan ilmiah dalam wacana sains/teknologi/ekonomi.

Langkah menentukan makna kata kontekstual:
1. **Analisis Kalimat Pendukung**: Amati petunjuk di kalimat sebelum dan sesudah (*context clue*).
2. **Identifikasi Gaya Teks**: Apakah teks berkarakter deskriptif ilmiah, advokasi kritis, atau narasi sastra?
3. **Uji Substitusi**: Ganti kata yang digarisbawahi dengan opsi pilihan jawaban. Pilihan jawaban yang tepat tidak akan mengubah nuansa dan maksud asli paragraf.`
      },
      {
        id: "ppu-sec-2",
        title: "2. Pembentukan Frasa & Kata Turunan",
        content: `Pola pembentukan kata turunan:
- **Konfiks *ke-...-an***:
  1. Menyatakan keadaan/tempat: *kementerian, kedutaan*
  2. Menyatakan terkena/mengalami: *kehujanan, ketinggalan*
  3. Menyatakan hal yang bersifat: *keberanian, keadilan*
- **Frasa Idiomatis**: Ungkapan dengan makna kiasan utuh yang tidak bisa diterjemahkan kata per kata (misal: *kambing hitam*, *naik pitam*, *anak emas*).`
      }
    ],
    keyFormulas: [
      {
        name: "Pola Diterangkan-Menerangkan (DM)",
        formula: "\\text{Frasa B. Indo} = \\text{Unsur Diterangkan (D)} + \\text{Unsur Menerangkan (M)}",
        description: "Kaidah susunan frasa bahasa Indonesia baku mendahulukan unsur inti baru penjelasnya."
      }
    ],
    cheatsheetTips: [
      "Jika diminta mencari lawan kata (antonim), waspadai kata yang justru merupakan sinonimnya di opsi awal.",
      "Perhatikan ejaan kata serapan: *efektivitas* (bukan efektifitas), *kegiatan* (bukan aktifitas), *analisis* (bukan analisa)."
    ],
    conceptQuizzes: [
      {
        id: "quiz-ppu-1",
        question: "Kata 'degradasi' dalam kalimat: 'Alih fungsi lahan gambut memicu degradasi lingkungan yang parah' bermakna paling dekat dengan...",
        options: [
          "Kemunduran atau penurunan mutu",
          "Peningkatan produktivitas",
          "Stabilitas ekosistem",
          "Pemusnahan total secara buatan",
          "Keseimbangan alamiah"
        ],
        correctIndex: 0,
        explanation: "Dalam konteks lingkungan, 'degradasi' berarti kemerosotan atau penurunan mutu lingkungan hidup akibat aktivitas atau bencana."
      }
    ],
    relatedQuestionIds: ["ppu-01", "ppu-02"]
  },

  // 4. TPS - Pengetahuan Kuantitatif (PK)
  {
    id: "materi-pk",
    subtestId: "PK",
    title: "Aljabar, Geometri Analitik & Logika Kuantitatif P vs Q",
    slug: "pengetahuan-kuantitatif",
    summary: "Kuasai trik kilat pemfaktoran aljabar, sistem persamaan, geometri bangun datar & ruang, teori peluang & kombinatorika, serta strategi menjawab tipe soal P vs Q dan kecukupan data.",
    estimatedReadTimeMinutes: 25,
    difficulty: "HOTS",
    tags: ["Aljabar", "Geometri", "Peluang & Kombinatorika", "Kuantitas P vs Q", "Kecukupan Data"],
    keyConcepts: [
      "Faktorisasi Aljabar Cepat: Hafalkan identitas kuadrat $a^2 - b^2 = (a-b)(a+b)$ dan $(a+b)^2 = a^2 + 2ab + b^2$.",
      "Strategi P vs Q: Uji nilai ekstrem ($x = 0$, $x = 1$, $x = -1$, bilangan pecahan $x = \\frac{1}{2}$) untuk memastikan konsistensi hubungan.",
      "Kecukupan Data: Pilihan A (Pernyataan (1) SAJA cukup), B ((2) SAJA cukup), C (Keduanya BERSAMA cukup), D (Masing-masing SAJA cukup), E (Keduanya TIDAK cukup).",
      "Kombinasi vs Permutasi: Gunakan Kombinasi $C(n, r)$ jika urutan tidak diperhatikan; gunakan Permutasi $P(n, r)$ jika urutan krusial (ketua, sekretaris)."
    ],
    sections: [
      {
        id: "pk-sec-1",
        title: "1. Identitas Aljabar & Trik Bilangan",
        content: `Soal aljabar di UTBK sering kali tampak rumit tetapi dapat diselesaikan dalam 15 detik dengan identitas aljabar:

Identitas Wajib Hafal:
1. $$a^2 - b^2 = (a - b)(a + b)$$
2. $$(a + b)^2 = a^2 + 2ab + b^2$$
3. $$(a - b)^2 = a^2 - 2ab + b^2$$
4. $$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$$
5. $$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$$

Jika diketahui $x + \\frac{1}{x} = k$, maka:
$$x^2 + \\frac{1}{x^2} = k^2 - 2$$
$$x^3 + \\frac{1}{x^3} = k^3 - 3k$$`
      },
      {
        id: "pk-sec-2",
        title: "2. Geometri, Sudut, & Teorema Pythagoras",
        content: `Geometri di PK menguji pemahaman sifat poligon, luas daerah terarsir, dan koordinat Cartesius:
- **Jumlah Sudut Segi-$n$**:
  $$S = (n - 2) \\times 180^\\circ$$
- **Jarak Dua Titik** $(x_1, y_1)$ dan $(x_2, y_2)$:
  $$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$
- **Gradien Garis Tegak Lurus**:
  $$m_1 \\times m_2 = -1$$`
      },
      {
        id: "pk-sec-3",
        title: "3. Tipe Soal Evaluasi Kecukupan Data (Data Sufficiency)",
        content: `Format opsi baku SNBT:
- **(A)** Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.
- **(B)** Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.
- **(C)** DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.
- **(D)** Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.
- **(E)** Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.

*Tips Utama*: Jangan hitung sampai akhir jika sudah dipastikan menghasilkan solusi tunggal yang pasti.`
      }
    ],
    keyFormulas: [
      {
        name: "Kombinasi $r$ dari $n$",
        formula: "C(n, r) = \\frac{n!}{r!(n - r)!}",
        description: "Menghitung banyak cara memilih tanpa memperhatikan urutan pengambilan."
      },
      {
        name: "Identitas Invers Aljabar Kuadrat",
        formula: "x^2 + \\frac{1}{x^2} = \\left(x + \\frac{1}{x}\\right)^2 - 2",
        description: "Trik cepat menyelesaikan soal aljabar bentuk simetris invers."
      },
      {
        name: "Persamaan Garis Lurus Melalui Titik",
        formula: "y - y_1 = m(x - x_1)",
        description: "Persamaan garis lurus dengan gradien $m$ melalui koordinat $(x_1, y_1)$."
      }
    ],
    cheatsheetTips: [
      "Ketika menguji variabel pada P vs Q, jangan hanya menguji bilangan bulat positif. Uji bilangan negatif dan pecahan di antara 0 dan 1.",
      "Jika ada perbandingan rasio, kalikan dengan variabel pengali $k$ (misal rasio $2:3:5$ menjadi $2k, 3k, 5k$).",
      "Pada segitiga siku-siku, hafalkan tripel Pythagoras populer: $(3,4,5)$, $(5,12,13)$, $(7,24,25)$, $(8,15,17)$."
    ],
    conceptQuizzes: [
      {
        id: "quiz-pk-1",
        question: "Jika $x + \\frac{1}{x} = 5$, maka nilai dari $x^2 + \\frac{1}{x^2}$ adalah...",
        options: ["23", "25", "27", "21", "29"],
        correctIndex: 0,
        explanation: "Kuadratkan kedua ruas: $(x + 1/x)^2 = x^2 + 2 + 1/x^2 = 25$. Sehingga $x^2 + 1/x^2 = 25 - 2 = 23$."
      },
      {
        id: "quiz-pk-2",
        question: "Diberikan $P = x^2 - 4x + 5$ dan $Q = 0$. Hubungan yang benar untuk setiap $x \\in \\mathbb{R}$ adalah...",
        options: [
          "P > Q",
          "P < Q",
          "P = Q",
          "Informasi tidak cukup untuk menentukan hubungan P dan Q"
        ],
        correctIndex: 0,
        explanation: "Faktorkan dengan melengkapi kuadrat sempurna: $P = (x - 2)^2 + 1$. Karena kuadrat bilangan riil $(x-2)^2 \\ge 0$, maka nilai minimum $P$ adalah $0 + 1 = 1$. Karena $P \\ge 1 > 0$, maka $P > Q$ selalu benar."
      }
    ],
    relatedQuestionIds: ["pk-01", "pk-02", "pk-03"]
  },

  // 5. Literasi dalam Bahasa Indonesia (LBI)
  {
    id: "materi-lbi",
    subtestId: "LBI",
    title: "Analisis Wacana Kritis, Ide Pokok & Inferensi Logis",
    slug: "literasi-bahasa-indonesia",
    summary: "Bedah struktur wacana panjang esai akademik, temukan gagasan utama tersirat, kenali bias dan sikap penulis (skeptis, suportif, netral), serta uji validitas bukti penalaran.",
    estimatedReadTimeMinutes: 22,
    difficulty: "HOTS",
    tags: ["Wacana Panjang", "Ide Pokok", "Sikap Penulis", "Inferensi Tersirat", "Evaluasi Argumen"],
    keyConcepts: [
      "Gagasan Utama vs Gagasan Penjelas: Gagasan utama bersifat umum dan memayungi seluruh kalimat dalam paragraf.",
      "Inferensi Valid: Kesimpulan yang ditarik harus didukung langsung oleh fakta eksplisit teks tanpa asumsi eksternal.",
      "Tone & Sikap Penulis: Amati pemilihan kata sifat emotif (apakah objektif, kritis, prihatin, atau optimis).",
      "Teknik Skimming & Scanning: Baca cepat paragraf pertama dan terakhir untuk menangkap tesis utama bacaan."
    ],
    sections: [
      {
        id: "lbi-sec-1",
        title: "1. Menentukan Gagasan Utama Teks Panjang",
        content: `Teks Literasi Bahasa Indonesia memiliki panjang berkisar antara 400 - 800 kata dengan topik sains, sosiologi, filsafat, atau kebijakan publik.

Pola Letak Ide Pokok Paragraf:
- **Deduktif**: Terletak di awal paragraf (kalimat 1 atau 2). Pola: Pernyataan Umum $\\rightarrow$ Penjelasan Rinci.
- **Induktif**: Terletak di akhir paragraf. Pola: Rangkaian Fakta $\\rightarrow$ Kesimpulan Menyeluruh.
- **Campuran**: Di awal dan ditegaskan kembali di akhir dengan sinonim atau parafrasa.

*Trik Khusus*: Gagasan utama sebuah bacaan utuh biasanya merupakan rangkuman dari benang merah tesis yang diajukan di paragraf pembuka dan dipertegas di paragraf penutup.`
      },
      {
        id: "lbi-sec-2",
        title: "2. Menilai Sikap Penulis (Author's Stance & Tone)",
        content: `Soal tipe ini menanyakan: "Sikap penulis dalam teks di atas adalah..."
Pilihan jawaban biasanya meliputi:
- **Objektif / Netral**: Menyajikan data berimbang dari dua sisi tanpa memihak.
- **Kritis / Skeptis**: Mempertanyakan klaim populer dan menunjukkan kelemahan metodologi atau kebijakan.
- **Suportif / Optimis**: Mendukung inisiatif atau inovasi dengan menyoroti manfaat potensial.
- **Khawatir / Prihatin**: Menyoroti dampak negatif mendesak dari krisis sosial atau lingkungan.`
      }
    ],
    keyFormulas: [
      {
        name: "Rumus Inferensi Sah Teks",
        formula: "\\text{Fakta Teks A} + \\text{Fakta Teks B} \\Longrightarrow \\text{Inferensi Mutlak C}",
        description: "Inferensi yang sah tidak pernah menyimpang atau menambahkan asumsi yang bertentangan dengan teks."
      }
    ],
    cheatsheetTips: [
      "Hati-hati dengan pilihan jawaban yang menggunakan kata mutlak seperti 'seluruhnya', 'selalu', 'pasti tidak', kecuali teks memang menyatakannya demikian.",
      "Pilihan jawaban yang benar sering berupa parafrasa (penyampaian makna yang sama dengan kata-kata berbeda).",
      "Gunakan penanda transisi seperti 'namun demikian', 'sebaliknya', 'akibatnya' untuk memahami pergeseran alur argumen."
    ],
    conceptQuizzes: [
      {
        id: "quiz-lbi-1",
        question: "Jika sebuah teks menyajikan data riset dari kedua belah pihak pro dan kontra tanpa memberikan penghakiman sepihak, maka nada penulis teks tersebut tergolong...",
        options: [
          "Sinister dan provokatif",
          "Objektif dan netral",
          "Skeptis dan meragukan",
          "Subjektif dan emosional",
          "Sinis dan menghakimi"
        ],
        correctIndex: 1,
        explanation: "Penulis yang memaparkan fakta dari kedua perspektif secara berimbang tanpa menyisipkan keberpihakan personal menunjukkan sikap objektif dan netral."
      }
    ],
    relatedQuestionIds: ["lbi-01", "lbi-02"]
  },

  // 6. Literasi dalam Bahasa Inggris (LBE)
  {
    id: "materi-lbe",
    subtestId: "LBE",
    title: "Academic Reading Mastery, Rhetoric & Contextual Inferences",
    slug: "literasi-bahasa-inggris",
    summary: "Master English academic reading techniques: pinpointing main idea and author's purpose, determining rhetorical structure, tone detection, and cracking contextual vocabulary with ease.",
    estimatedReadTimeMinutes: 20,
    difficulty: "Sedang",
    tags: ["Reading Comprehension", "Main Idea", "Author Purpose", "Tone & Attitude", "Context Clues"],
    keyConcepts: [
      "Primary Purpose: What is the author trying to achieve? (e.g., to argue, to illustrate, to critique, to reconcile conflicting views).",
      "Tone & Attitude: Objective, critical, skeptical, approving, informative, pessimistic, or cautionary.",
      "Rhetorical Transition Words: Contrast (however, whereas), Cause/Effect (consequently, hence), Addition (furthermore, moreover).",
      "Context Clues: Use appositives, contrasts, and synonyms within surrounding sentences to decode unfamiliar vocab."
    ],
    sections: [
      {
        id: "lbe-sec-1",
        title: "1. Tackling 'Main Idea' and 'Primary Purpose'",
        content: `Questions regarding the main idea are the core of English Literacy tests.

Formula to distinguish **Main Idea** vs **Topic**:
- **Topic**: The general subject matter (e.g., *Artificial Intelligence in Healthcare*).
- **Main Idea**: Topic + Author's specific argument or claim about the topic (e.g., *While AI significantly expedites medical diagnosis, ethical dilemmas regarding patient data privacy remain an unresolved hurdle*).

*How to locate it*:
Focus on the first 2 sentences of the introductory paragraph and the closing sentence of the final paragraph.`
      },
      {
        id: "lbe-sec-2",
        title: "2. Author's Tone and Rhetorical Function",
        content: `Common tone words in UTBK SNBT:
- **Cautionary / Wary**: Giving warning about potential risks.
- **Skeptical / Incredulous**: Doubting the validity of recent assertions.
- **Pragmatic**: Focusing on realistic, practical solutions rather than abstract theories.
- **Appreciative / Commendatory**: Praising progress or positive outcomes.`
      }
    ],
    keyFormulas: [
      {
        name: "Main Idea Formulation",
        formula: "\\text{Main Idea} = \\text{Topic} + \\text{Author's Specific Perspective/Controlling Idea}",
        description: "The core assertion that summarizes the author's primary communicative message."
      }
    ],
    cheatsheetTips: [
      "Avoid answer choices that are too narrow (mentioning only one supporting detail from a single paragraph).",
      "Avoid choices that are too broad (overgeneralizing beyond the text's actual scope).",
      "Beware of deceptive options that reuse verbatim words from the passage but distort the logical relationship."
    ],
    conceptQuizzes: [
      {
        id: "quiz-lbe-1",
        question: "Which transition phrase signals that the author is about to present a concession or conflicting evidence?",
        options: [
          "Furthermore",
          "Notwithstanding this",
          "In addition to",
          "Consequently",
          "Similarly"
        ],
        correctIndex: 1,
        explanation: "'Notwithstanding this' functions identically to 'despite this' or 'however', indicating a concession or contrasting viewpoint."
      }
    ],
    relatedQuestionIds: ["lbe-01", "lbe-02"]
  },

  // 7. Penalaran Matematika (PM)
  {
    id: "materi-pm",
    subtestId: "PM",
    title: "Pemodelan Matematika Kontekstual, Aritmetika & Optimasi",
    slug: "penalaran-matematika",
    summary: "Pahami strategi pemecahan masalah matematika aplikatif dunia nyata: model fungsi biaya dan pendapatan, perhitungan suku bunga tunggal & majemuk, laju debit fluida, dan statistika parametrik.",
    estimatedReadTimeMinutes: 24,
    difficulty: "HOTS",
    tags: ["Pemodelan Fungsi", "Aritmetika Sosial", "Bunga Majemuk", "Optimasi & Biaya", "Statistika Terapan"],
    keyConcepts: [
      "Translasi Soal Cerita ke Model Matematika: Ubah setiap variabel verbal menjadi simbol aljabar ($x, y$) secara sistematis.",
      "Aritmetika Keuangan: Bunga tunggal $B = M \\cdot i \\cdot t$, Bunga majemuk $M_n = M_0 (1 + i)^n$.",
      "Laju Bersama / Pekerja Bersama: $\\frac{1}{t_{total}} = \\frac{1}{t_A} + \\frac{1}{t_B}$.",
      "Statistika Data Gabungan: Rata-rata gabungan $\\bar{x}_{gab} = \\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2}$."
    ],
    sections: [
      {
        id: "pm-sec-1",
        title: "1. Pemodelan Fungsi dan Masalah Optimasi Biaya",
        content: `Soal Penalaran Matematika menyajikan skenario praktis seperti perusahaan pengiriman, tarif progresif listrik, atau kapasitas tangki air.

Langkah Pemodelan:
1. **Definisikan Variabel**: Tentukan besaran variabel bebas ($x$) dan variabel terikat ($y$).
2. **Bentuk Persamaan**:
   Fungsi Laba:
   $$\\text{Laba}(x) = \\text{Pendapatan}(x) - \\text{Biaya}(x) = R(x) - C(x)$$
3. **Titik Ekstrem (Puncak Kuadratik)**:
   Jika persamaan laba berbentuk parabola kuadrat $f(x) = ax^2 + bx + c$ dengan $a < 0$, maka laba maksimum tercapai saat:
   $$x_{puncak} = -\\frac{b}{2a}$$
   Nilai maksimumnya adalah $f(x_{puncak})$ atau $-\\frac{D}{4a}$.`
      },
      {
        id: "pm-sec-2",
        title: "2. Masalah Waktu, Kecepatan & Laju Pekerjaan",
        content: `Kasus laju pengisian air atau pengerjaan proyek bersama:
Jika mesin A menyelesaikan pekerjaan dalam $t_A$ jam dan mesin B dalam $t_B$ jam, maka laju bersama dalam 1 jam:
$$\\text{Laju Bersama} = \\frac{1}{t_A} + \\frac{1}{t_B}$$
Waktu total yang dibutuhkan saat bekerja simultan:
$$t_{bersama} = \\frac{t_A \\cdot t_B}{t_A + t_B}$$`
      }
    ],
    keyFormulas: [
      {
        name: "Laba Maksimum Fungsi Kuadrat",
        formula: "x_{optimum} = -\\frac{b}{2a}, \\quad Y_{maks} = -\\frac{b^2 - 4ac}{4a}",
        description: "Menentukan jumlah unit barang untuk menghasilkan profit maksimum."
      },
      {
        name: "Rumus Nilai Akhir Bunga Majemuk",
        formula: "M_n = M_0 \\left(1 + i\\right)^n",
        description: "Menghitung akumulasi simpanan modal $M_0$ dengan suku bunga periodik $i$ selama $n$ periode."
      },
      {
        name: "Rata-rata Terbobot / Gabungan",
        formula: "\\bar{x}_{gab} = \\frac{\\sum (n_i \\cdot \\bar{x}_i)}{\\sum n_i}",
        description: "Menghitung nilai rata-rata keseluruhan dari beberapa kelompok sampel data."
      }
    ],
    cheatsheetTips: [
      "Selalu samakan satuan waktu (jam vs menit) dan satuan volume (liter vs $m^3$) sebelum menghitung.",
      "Dalam soal grafik laba-rugi, titik impas (*break-even point*) terjadi ketika Pendapatan = Biaya ($R(x) = C(x)$).",
      "Gunakan rasio perbandingan terbalik untuk soal pekerja: semakin banyak pekerja, semakin sedikit waktu yang diperlukan."
    ],
    conceptQuizzes: [
      {
        id: "quiz-pm-1",
        question: "Pipa A dapat mengisi penuh kolam dalam 4 jam, sedangkan pipa B memerlukan waktu 6 jam. Jika kedua pipa dibuka bersamaan, berapa jam kolam terisi penuh?",
        options: [
          "2,0 jam",
          "2,4 jam",
          "2,5 jam",
          "5,0 jam",
          "1,5 jam"
        ],
        correctIndex: 1,
        explanation: "Gunakan rumus laju bersama: $t = \\frac{t_A \\cdot t_B}{t_A + t_B} = \\frac{4 \\times 6}{4 + 6} = \\frac{24}{10} = 2,4$ jam (2 jam 24 menit)."
      }
    ],
    relatedQuestionIds: ["pm-01", "pm-02"]
  }
];

export function getMaterialBySubtestId(subtestId: string): DetailedMaterial | undefined {
  const norm = subtestId.toUpperCase();
  return MATERIALS_DATA.find(
    (m) => m.subtestId.toUpperCase() === norm || m.slug.toLowerCase() === subtestId.toLowerCase()
  );
}
