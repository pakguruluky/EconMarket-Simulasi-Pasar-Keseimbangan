import { ProductPreset, LearningObjective, GlossaryItem } from '../types';

export const PRESET_PRODUCTS: ProductPreset[] = [
  {
    id: 'sepatu-sekolah',
    name: 'Sepatu Sekolah Trendy',
    category: 'Fashion & Perlengkapan Sekolah',
    unit: 'Pasang',
    baseDemand: { a: 1200, b: 0.003 }, // Qd = 1200 - 0.003 P
    baseSupply: { c: 300, d: 0.002 },   // Qs = -300 + 0.002 P
    defaultPrice: 300000,
    minPrice: 100000,
    maxPrice: 500000,
    priceStep: 10000,
    description: 'Permintaan sepatu sekolah menjelang tahun ajaran baru SMA.',
  },
  {
    id: 'boba-drink',
    name: 'Minuman Kopi Boba Kekinian',
    category: 'Kuliner & Minuman',
    unit: 'Cup',
    baseDemand: { a: 800, b: 0.02 },  // Qd = 800 - 0.02 P
    baseSupply: { c: 200, d: 0.03 },  // Qs = -200 + 0.03 P
    defaultPrice: 20000,
    minPrice: 5000,
    maxPrice: 40000,
    priceStep: 1000,
    description: 'Pasar jajanan favorit siswa SMA di sekitar lingkungan sekolah.',
  },
  {
    id: 'smartphone-student',
    name: 'Smartphone Student Edition',
    category: 'Elektronik & Gadget',
    unit: 'Unit',
    baseDemand: { a: 500, b: 0.00015 }, // Qd = 500 - 0.00015 P
    baseSupply: { c: 100, d: 0.0001 },  // Qs = -100 + 0.0001 P
    defaultPrice: 2400000,
    minPrice: 1000000,
    maxPrice: 3500000,
    priceStep: 50000,
    description: 'Gadget belajar online untuk mendukung pembelajaran digital.',
  },
  {
    id: 'buku-modul',
    name: 'Buku Paket & Modul UTBK SMA',
    category: 'Pendidikan',
    unit: 'Eksamplar',
    baseDemand: { a: 600, b: 0.004 }, // Qd = 600 - 0.004 P
    baseSupply: { c: 150, d: 0.0035 }, // Qs = -150 + 0.0035 P
    defaultPrice: 100000,
    minPrice: 30000,
    maxPrice: 180000,
    priceStep: 5000,
    description: 'Kebutuhan modul persiapan ujian dan seleksi PTN bagi siswa kelas XII.',
  },
];

export const LEARNING_OBJECTIVES: LearningObjective[] = [
  {
    id: 'obj-1',
    code: 'TP 1.1',
    title: 'Analisis Hukum Permintaan & Penawaran',
    description: 'Menganalisis hubungan sebab-akibat antara perubahan tingkat harga dengan jumlah barang yang diminta (Qd) dan ditawarkan (Qs) berdasarkan asumsi Ceteris Paribus.',
    iconName: 'TrendingUp',
  },
  {
    id: 'obj-2',
    code: 'TP 1.2',
    title: 'Penentuan Keseimbangan Pasar (Equilibrium)',
    description: 'Menentukan titik keseimbangan pasar (Equilibrium Price & Quantity) secara sistematis baik melalui persamaan matematis maupun grafik kurva pemotongan Qd dan Qs.',
    iconName: 'Scale',
  },
  {
    id: 'obj-3',
    code: 'TP 1.3',
    title: 'Evaluasi Surplus dan Shortage Pasar',
    description: 'Menganalisis kondisi ketidakseimbangan pasar berupa Surplus (Kelebihan Penawaran) dan Shortage (Kelebihan Permintaan) akibat penetapan harga di atas atau di bawah keseimbangan.',
    iconName: 'AlertTriangle',
  },
  {
    id: 'obj-4',
    code: 'TP 1.4',
    title: 'Analisis Faktor Pergeseran Kurva (Shift Factors)',
    description: 'Mengidentifikasi dan mensimulasikan pengaruh faktor non-harga (pendapatan, selera, biaya produksi, teknologi, dan pajak/subsidi) terhadap pergeseran posisi kurva.',
    iconName: 'Sliders',
  },
];

export const MATERI_MODULES = [
  {
    id: 'materi-1',
    title: '1. Teori & Hukum Permintaan (Demand)',
    icon: 'ShoppingCart',
    summary: 'Permintaan adalah jumlah barang atau jasa yang ingin dan mampu dibeli oleh konsumen pada berbagai tingkat harga dalam periode waktu tertentu.',
    content: [
      {
        subTitle: 'A. Bunyi Hukum Permintaan',
        text: '“Semakin tinggi harga suatu barang, semakin sedikit jumlah barang yang diminta. Sebaliknya, semakin rendah harga suatu barang, semakin banyak jumlah barang yang diminta, dengan asumsi Ceteris Paribus (faktor lain dianggap tetap).”',
      },
      {
        subTitle: 'B. Fungsi Permintaan Linear',
        text: 'Secara matematis, fungsi permintaan dituliskan dalam bentuk:\nQd = a - bP  atau  P = (a/b) - (1/b)Qd\n\nKeterangan:\n• Qd = Jumlah barang yang diminta\n• P = Harga barang per unit\n• a = Konstanta (jumlah permintaan saat P = 0)\n• b = Kemiringan/gradiens kurva (bernilai negatif karena hubungan berlawanan arah).',
      },
      {
        subTitle: 'C. Faktor-Faktor Memengaruhi Permintaan (Pergeseran Kurva D)',
        text: 'Kurva permintaan dapat bergeser ke kanan (meningkat) atau ke kiri (menurun) disebabkan oleh faktor non-harga:\n1. Pendapatan Konsumen: Kenaikan pendapatan meningkatkan permintaan barang normal.\n2. Selera & Tren: Tren positif menggeser kurva ke kanan.\n3. Harga Barang Lain: Barang substitusi (pengganti) dan komplementer (pelengkap).\n4. Jumlah Penduduk/Pembeli: Semakin banyak pembeli, permintaan semakin tinggi.\n5. Ekspektasi Harga Masa Depan: Dugaan kenaikan harga esok hari membuat permintaan hari ini melonjak.',
      },
    ],
  },
  {
    id: 'materi-2',
    title: '2. Teori & Hukum Penawaran (Supply)',
    icon: 'Package',
    summary: 'Penawaran adalah kuantitas barang atau jasa yang bersedia diproduksi dan dijual oleh produsen/penjual pada berbagai tingkat harga tertentu.',
    content: [
      {
        subTitle: 'A. Bunyi Hukum Penawaran',
        text: '“Semakin tinggi harga suatu barang, semakin banyak jumlah barang yang ditawarkan oleh produsen. Sebaliknya, semakin rendah harga suatu barang, semakin sedikit jumlah barang yang ditawarkan, dengan asumsi Ceteris Paribus.”',
      },
      {
        subTitle: 'B. Fungsi Penawaran Linear',
        text: 'Secara matematis, fungsi penawaran dituliskan dalam bentuk:\nQs = -c + dP  atau  P = (c/d) + (1/d)Qs\n\nKeterangan:\n• Qs = Jumlah barang yang ditawarkan\n• P = Harga barang per unit\n• -c = Konstanta penawaran\n• d = Kemiringan/gradient kurva (bernilai positif karena berbanding lurus dengan harga).',
      },
      {
        subTitle: 'C. Faktor-Faktor Memengaruhi Penawaran (Pergeseran Kurva S)',
        text: '1. Biaya Produksi: Kenaikan harga bahan baku/upah menggeser kurva penawaran ke kiri (menurun).\n2. Kemajuan Teknologi: Teknologi modern meningkatkan efisiensi dan menggeser kurva ke kanan.\n3. Pajak dan Subsidi: Pajak menambah biaya (kurva geser kiri), sedangkan subsidi mengurangi beban produksi (kurva geser kanan).\n4. Jumlah Produsen: Bertambahnya penjual di pasar meningkatkan total penawaran.',
      },
    ],
  },
  {
    id: 'materi-3',
    title: '3. Keseimbangan Pasar (Equilibrium) & Mekanisme Bebas',
    icon: 'Scale',
    summary: 'Keseimbangan pasar terjadi ketika jumlah barang yang diminta oleh konsumen tepat sama dengan jumlah barang yang ditawarkan oleh produsen pada tingkat harga tertentu.',
    content: [
      {
        subTitle: 'A. Syarat Titik Keseimbangan',
        text: 'Kondisi Keseimbangan Pasar dicapai apabila:\nQd = Qs   atau   Pd = Ps\n\nTitik potong antara Kurva Permintaan (D) dan Kurva Penawaran (S) menghasilkan:\n• Pe = Harga Keseimbangan (Equilibrium Price)\n• Qe = Jumlah Keseimbangan (Equilibrium Quantity)',
      },
      {
        subTitle: 'B. Keadaan Ketidakseimbangan Pasar',
        text: '1. SURPLUS (Kelebihan Penawaran):\nTerjadi apabila Harga Pasar di atas Harga Keseimbangan (P > Pe). Pada kondisi ini Qs > Qd. Produsen menumpuk stok barang berlebih. Untuk menghabiskan stok, produsen secara bertahap akan MENURUNKAN HARGA kembali ke arah Pe.\n\n2. SHORTAGE (Kelebihan Permintaan / Kelangkaan):\nTerjadi apabila Harga Pasar di bawah Harga Keseimbangan (P < Pe). Pada kondisi ini Qd > Qs. Pembeli berebut barang dan terjadi antrean/kelangkaan. Konsumen bersedia membayar lebih mahal, mendorong harga MENINGKAT kembali ke arah Pe.',
      },
      {
        subTitle: 'C. Kebijakan Intervensi Pemerintah',
        text: '• Price Ceiling (Harga Eceran Tertinggi / HET): Pemerintah menetapkan harga maksimum di bawah Pe untuk melindungi konsumen (memicu Shortage).\n• Price Floor (Harga Eceran Terendah): Pemerintah menetapkan harga minimum di atas Pe untuk melindungi produsen/petani (memicu Surplus).',
      },
    ],
  },
];

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: 'Ceteris Paribus',
    category: 'Equilibrium',
    definition: 'Asumsi dalam ilmu ekonomi bahwa faktor-faktor lain selain harga dianggap tetap atau konstan.',
    example: 'Saat menganalisis hukum permintaan baju, asumsi ceteris paribus berarti selera dan pendapatan pembeli dianggap tidak berubah.',
  },
  {
    term: 'Equilibrium Price (Pe)',
    category: 'Equilibrium',
    definition: 'Tingkat harga yang disepakati oleh penjual dan pembeli sehingga jumlah barang yang diminta sama dengan jumlah yang ditawarkan.',
    example: 'Harga keseimbangan sepatu sekolah tercapai pada Rp 250.000 per pasang.',
  },
  {
    term: 'Surplus (Excess Supply)',
    category: 'Supply',
    definition: 'Kondisi di mana jumlah barang yang ditawarkan produsen melebihi jumlah barang yang diminta konsumen (Qs > Qd).',
    example: 'Saat harga boba dijual Rp 35.000, hanya 100 orang membeli padahal penjual menyediakan 500 cup, sehingga terjadi surplus 400 cup.',
  },
  {
    term: 'Shortage (Excess Demand)',
    category: 'Demand',
    definition: 'Kondisi kelangkaan di mana jumlah barang yang diminta konsumen melebihi jumlah barang yang ditawarkan produsen (Qd > Qs).',
    example: 'Saat harga masker kesehatan diturunkan menjadi Rp 5.000, pembeli memesan 1.000 kotak sementara pabrik hanya menyediakan 200 kotak.',
  },
  {
    term: 'Price Ceiling (Harga Ceiling)',
    category: 'Market Policy',
    definition: 'Batas harga tertinggi yang ditetapkan pemerintah secara legal di bawah harga keseimbangan pasar.',
    example: 'Penetapan HET Minyak Goreng oleh pemerintah agar terjangkau oleh masyarakat.',
  },
  {
    term: 'Price Floor (Harga Floor)',
    category: 'Market Policy',
    definition: 'Batas harga terendah yang ditetapkan pemerintah secara legal di atas harga keseimbangan pasar.',
    example: 'Penetapan Harga Pembelian Pemerintah (HPP) untuk gabah petani agar petani tidak merugi.',
  },
  {
    term: 'Barang Substitusi',
    category: 'Demand',
    definition: 'Barang pengganti yang memiliki fungsi saling menggantikan.',
    example: 'Jika harga beras naik, konsumen beralih membeli jagung atau singkong.',
  },
  {
    term: 'Barang Komplementer',
    category: 'Demand',
    definition: 'Barang pelengkap yang digunakan secara bersama-sama.',
    example: 'Bensin dan sepeda motor, atau pulsa data dan smartphone.',
  },
];

export const REFERENCES_LIST = [
  {
    title: 'Buku Teks Utama: Ekonomi untuk SMA/MA Kelas XI (Kurikulum Merdeka)',
    author: 'Alam S. & Endang S.',
    publisher: 'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi (Kemendikbudristek)',
    year: '2022',
    description: 'Panduan standar kurikulum nasional mengenai struktur pasar, mekanisme harga, dan keseimbangan pasar.',
  },
  {
    title: 'Pengantar Teori Mikroekonomi (Edisi Ketiga)',
    author: 'Prof. Sadono Sukirno',
    publisher: 'PT RajaGrafindo Persada, Jakarta',
    year: '2016',
    description: 'Buku rujukan akademis klasik mengenai teori fungsi permintaan, penawaran, serta interaksi pembentukan keseimbangan pasar.',
  },
  {
    title: 'Principles of Microeconomics (9th Edition)',
    author: 'N. Gregory Mankiw',
    publisher: 'Cengage Learning',
    year: '2020',
    description: 'Sumber pustaka internasional standar perguruan tinggi mengenai sepuluh prinsip ekonomi, surplus konsumen/produsen, dan elastisitas.',
  },
];

export const LKPD_PRACTICE_PROBLEMS = {
  problem1: {
    title: 'Soal 1: Perhitungan Matematis Keseimbangan Pasar',
    description: 'Diketahui fungsi permintaan suatu produk makanan di kantin SMA adalah Qd = 200 - 2P dan fungsi penawarannya adalah Qs = -40 + 4P (di mana P dalam ribuan Rupiah).',
    correctPe: '40',
    correctQe: '120',
    stepByStep: 'Langkah Penyelesaian:\n1. Syarat Keseimbangan: Qd = Qs\n2. 200 - 2P = -40 + 4P\n3. 200 + 40 = 4P + 2P  => 240 = 6P\n4. P = 240 / 6 = 40 (Harga Keseimbangan Rp 40.000)\n5. Subtitusi P = 40 ke Qd = 200 - 2(40) = 200 - 80 = 120 unit (Jumlah Keseimbangan).',
  },
  problem2: {
    title: 'Soal 2: Analisis Kebijakan Harga',
    description: 'Jika harga pasar ditetapkan sebesar P = 50 (Rp 50.000) pada fungsi di atas (Qd = 200 - 2P dan Qs = -40 + 4P):',
    correctCondition: 'surplus',
    correctAmount: '60',
    explanation: 'Hitungan: Qd = 200 - 2(50) = 100 unit. Qs = -40 + 4(50) = 160 unit. Karena Qs (160) > Qd (100), terjadi SURPLUS (Kelebihan Penawaran) sebesar 160 - 100 = 60 unit.',
  },
};
