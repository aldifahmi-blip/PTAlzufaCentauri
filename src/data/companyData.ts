export type PageId = 'utama' | 'sejarah' | 'prestasi' | 'pendiri' | 'struktur';

export interface NavItem {
  id: PageId;
  label: string;
}

export interface MissionPoint {
  number: string;
  title: string;
  description: string;
}

export interface AchievementItem {
  id: string;
  year: string;
  fullDate: string;
  title: string;
  subtitle: string;
  location: string;
  signatories: { name: string; role: string }[];
  summary: string;
  imageUrl: string;
  accentTheme: 'blue-gold' | 'crimson-gold' | 'navy-gold' | 'emerald-gold' | 'gold-amber';
}

export interface FounderProfile {
  id: string;
  role: string;
  name: string;
  birthPlaceDate: string;
  email: string;
  phone: string;
  address: string;
  photoUrl: string | null;
  initials: string;
  education: {
    degree: string;
    institution: string;
    period: string;
  }[];
  bio: string;
}

export interface DivisionHead {
  no: string;
  name: string;
  roleTitle: string;
  division: string;
  shortName: string;
  education: string;
  university: string;
  graduationPeriod: string;
  birthPlaceDate: string;
  address: string;
  initials: string;
  avatarBg: string;
  photoUrl: string;
  jobSummary: string;
}

export const ASSETS = {
  logo: '/assets/aistudio/logo-azc_55d887c9.png',
  aldiPhoto: '/assets/aistudio/WhatsApp_Image_2026-12-03_at_21.29.04_964c9d2b.jpeg',
  zulfikarPhoto: '/assets/aistudio/image_5dc0e621.png',
} as const;

export const COMPANY_INFO = {
  name: 'PT Alzufa Centauri',
  shortCode: 'AZC',
  tagline: 'Solusi tata letak minimalis tetapi efektif',
  specialty: 'Konsultan Perancangan Tata Letak Fasilitas Industri',
  foundedDate: '16 Juli 2010',
  city: 'Kabupaten Bandung, Jawa Barat',
  address: 'Jalan Saung Bandrek, Kabupaten Bandung, Jawa Barat',
  phone: '085133599711',
  email: 'ptalzufacentauri@gmail.com',
  copyright: '© 2026 PT Alzufa Centauri. Hak Cipta Dilindungi Undang-Undang.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'utama', label: 'Utama' },
  { id: 'sejarah', label: 'Sejarah' },
  { id: 'prestasi', label: 'Prestasi' },
  { id: 'pendiri', label: 'Pendiri' },
  { id: 'struktur', label: 'Struktur Organisasi' },
];

export const HOME_CONTENT = {
  welcomeTitle: 'Selamat Datang di PT Alzufa Centauri',
  welcomeLead:
    'PT Alzufa Centauri adalah perusahaan konsultan yang berfokus pada pengembangan, perbaikan, dan perancangan tata letak fasilitas di bidang industri.',
  welcomeBody: [
    'Pemahaman terkait aliran kerja dan perbaikan ruang merupakan fondasi awal yang sangat utama dalam meningkatkan produktivitas. PT Alzufa Centauri hadir sebagai solusi bagi perusahaan yang membutuhkan penataan atau perbaikan fasilitas secara strategis, modern, dan berstandar tinggi.',
    'Dengan pendekatan analitis, desain berbasis data, serta pembuatan template 2D dan 3D secara khusus, kami menekankan optimalisasi area kerja, pengurangan ongkos material handling (OMH), serta peningkatan efisiensi proses produksi.',
  ],
  visionTitle: 'Visi Perusahaan',
  visionText:
    'Membangun fasilitas dengan minimasi biaya dan menjadi fondasi kepercayaan industri melalui solusi tata letak minimalis tetapi efektif.',
  missionTitle: 'Misi Perusahaan',
  missions: [
    {
      number: '01',
      title: 'Rancangan Tata Letak Optimal & Hemat Biaya',
      description:
        'Menghasilkan rancangan tata letak optimal yang memperlancar proses produksi, menekan ongkos material handling (OMH), serta meminimasi biaya operasional dan anggaran perusahaan secara signifikan.',
    },
    {
      number: '02',
      title: 'Sistem Fasilitas Pendukung Pertumbuhan Kapasitas',
      description:
        'Merancang sistem fasilitas terpadu beserta template 2D (AutoCAD) dan 3D (SketchUp) yang mendukung pertumbuhan kapasitas produksi dan rencana ekspansi klien.',
    },
    {
      number: '03',
      title: 'Layanan Terstruktur & Efisiensi Operasional',
      description:
        'Memberikan layanan konsultasi yang terstruktur dan tepercaya untuk menaikkan kualitas produk secara konsisten melalui pendekatan kerja sistematis dan terukur.',
    },
    {
      number: '04',
      title: 'Kemitraan Jangka Panjang & Nilai Tambah Nyata',
      description:
        'Menjalin kemitraan jangka panjang sebagai mitra stabil bagi klien untuk memperkuat posisi bisnis menghadapi tantangan pasar dan menghadirkan nilai tambah nyata.',
    },
  ] as MissionPoint[],
};

export const HISTORY_CONTENT = {
  foundedDate: '16 Juli 2010',
  location: 'Jalan Saung Bandrek, Bandung, Jawa Barat',
  openingSummary:
    'PT Alzufa Centauri berdiri pada tanggal 16 Juli 2010 di Jalan Saung Bandrek, Bandung, Jawa Barat, sebagai konsultan spesialis pengembangan, perbaikan, dan perancangan tata letak fasilitas industri.',
  earlyTeamStory: [
    'Berawal dari sebuah tim kecil yang berbekal ilmu dasar perancangan tata letak fasilitas dan pengalaman dalam menangani berbagai proyek tata letak, PT Alzufa Centauri berfokus menyelesaikan permasalahan industri terkait area kerja yang kurang optimal, ongkos material handling (OMH) yang membengkak, serta ketidakefisienan alur saat proses produksi berlangsung.',
    'Dari kantor awal di Jalan Saung Bandrek, Bandung, tim perintis ini membangun metodologi konsultasi berbasis data melalui analisis aliran proses, perhitungan luas lantai, hingga perancangan template 2D dan 3D yang siap diterapkan secara nyata di fasilitas produksi.',
    'Berbekal tata kelola perusahaan yang baik dan komitmen pada solusi tata letak minimalis tetapi efektif, PT Alzufa Centauri berkembang menjadi perusahaan konsultan profesional dengan delapan divisi spesialis serta meraih berbagai penghargaan di tingkat nasional.',
  ],
  namePhilosophy: {
    title: 'Filosofi Nama: Al + Zu + Alfa Centauri',
    intro:
      'Nama Alzufa Centauri dirancang bukan sekadar penghias atau pelengkap, melainkan memiliki makna dan filosofi mendalam bagi perusahaan yang berdiri sejak tahun 2010.',
    parts: [
      {
        token: 'Al',
        meaning: 'Aldi Fahmi',
        detail:
          'Diambil dari nama depan pendiri pertama, Aldi Fahmi. Bersama "Zu", membentuk kata "Alzufa" yang dalam makna bahasa Arab melambangkan titik awal yang baik dan terarah—seperti pembuka pada Al-Qur’an yaitu surah Al-Fatihah—serta menegaskan semangat perintis (pionir) dan persatuan yang kuat.',
      },
      {
        token: 'Zu',
        meaning: 'Zulfikar',
        detail:
          'Diambil dari nama depan pendiri kedua, Zulfikar. Perpaduan "Al" dan "Zu" menegaskan fondasi persatuan dua pendiri dalam memulai langkah yang mendalam, terstruktur, dan visioner di dunia konsultasi tata letak fasilitas industri.',
      },
      {
        token: 'Fa & Centauri',
        meaning: 'Alfa Centauri',
        detail:
          'Merupakan gabungan kata yang merujuk pada bintang yang paling terkenal bukan karena paling terang di tata surya, melainkan bintang yang paling dekat dengan tata surya. Hal ini mencerminkan harapan perusahaan untuk selalu hadir dekat, mempermudah kerja sama di dunia industri, dan memancarkan cahaya bagi tujuan visioner.',
      },
    ],
  },
  logoPhilosophy: {
    title: 'Filosofi Logo AZC',
    intro:
      'Logo PT Alzufa Centauri dibentuk untuk menunjukkan perpaduan antara kesan elegan, ketenangan struktur, dan ambisi perkembangan yang kuat.',
    elements: [
      {
        element: 'Inisial "AZC" Merah dalam Bingkai Biru',
        meaning:
          'Inisial AZC menjadi fokus utama dengan huruf tegas di dalam bingkai biru. Bagian ini menggambarkan "Alzufa" sebagai fondasi yang kokoh dengan font merah yang melambangkan ketegasan dan kekuatan dalam dinamika industri, serta "Centauri" sebagai simbol stabilitas dan kepercayaan.',
      },
      {
        element: 'Dua Panah Biru Vertikal ke Atas',
        meaning:
          'Kontras terlihat pada panah biru secara vertikal ke atas sebagai tanda perkembangan PT Alzufa Centauri yang melambangkan semangat tak terkalahkan karena mengarah ke puncak, sekaligus menunjukkan dinamika kemajuan berkelanjutan.',
      },
      {
        element: 'Kombinasi Warna Biru (#1F4BA5) dan Merah (#C8102E)',
        meaning:
          'Perpaduan warna biru yang tenang dan merah yang berenergi menegaskan bahwa perusahaan ini tidak hanya terstruktur dan dapat dipercaya, tetapi juga memiliki visi kuat serta dorongan untuk terus maju menghadapi tantangan.',
      },
    ],
  },
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'prestasi-1-2014',
    year: '2014',
    fullDate: '12 Januari 2014',
    title: 'Optimalisasi Sistem Material Handling Terbaik',
    subtitle: 'Sertifikat Penghargaan',
    location: 'Gowa, Sulawesi Selatan',
    signatories: [{ name: 'Morgan Oey', role: 'Ketua Penyelenggara' }],
    summary:
      'Apresiasi untuk perusahaan yang sukses menekan biaya material handling dan mempercepat aliran material melalui desain sistem pemindahan yang efisien.',
    imageUrl: '/assets/aistudio/image_c117fc83.png',
    accentTheme: 'blue-gold',
  },
  {
    id: 'prestasi-2-2015',
    year: '2015',
    fullDate: '26 Desember 2015',
    title: 'Best Industrial Engineering Consulting Service Award',
    subtitle: 'Sertifikat Penghargaan',
    location: 'Indonesia',
    signatories: [
      { name: 'Roma Irama', role: 'Direktur' },
      { name: 'Dodit', role: 'Ketua Panitia' },
    ],
    summary:
      'Penghargaan atas keunggulan layanan konsultasi teknik industri dalam perancangan tata letak fasilitas produksi yang terukur dan efisien.',
    imageUrl: '/assets/aistudio/sertifikat_merah_7ef1cb8d.png',
    accentTheme: 'crimson-gold',
  },
  {
    id: 'prestasi-3-2016',
    year: '2016',
    fullDate: '31 Desember 2016',
    title: 'Sektor Jasa Terbaik Desain Tata Letak Fasilitas',
    subtitle: 'Sertifikat Penghargaan',
    location: 'Seminyak, Bali',
    signatories: [
      { name: 'Bintang Emon', role: 'Direktur' },
      { name: 'Raditya Dika', role: 'Ketua Panitia' },
    ],
    summary:
      'Penghargaan kepada PT Alzufa Centauri atas capaian Sektor Jasa Terbaik Desain Tata Letak Fasilitas dan optimalisasi sistem material handling.',
    imageUrl: '/assets/aistudio/image_532668b8.png',
    accentTheme: 'navy-gold',
  },
  {
    id: 'prestasi-4-2019',
    year: '2019',
    fullDate: '30 Desember 2019',
    title: 'Optimalisasi Sistem Material Handling Terbaik',
    subtitle: 'Sertifikat Penghargaan',
    location: 'Gresik, Jawa Timur',
    signatories: [{ name: 'Morgan Oey', role: 'Ketua Penyelenggara' }],
    summary:
      'Apresiasi untuk perusahaan yang sukses menekan biaya material handling dan mempercepat aliran material melalui desain sistem pemindahan yang efisien.',
    imageUrl: '/assets/aistudio/sertifikat_hijau_652899b0.png',
    accentTheme: 'emerald-gold',
  },
  {
    id: 'prestasi-5-2025',
    year: '2025',
    fullDate: '25 September 2025',
    title: 'Best Material Flow Design Award',
    subtitle: 'Sertifikat Penghargaan',
    location: 'Kuningan, Jakarta',
    signatories: [
      { name: 'Baskara Mahendra', role: 'Direktur' },
      { name: 'Rio Dewanto', role: 'Ketua Pelaksana' },
    ],
    summary:
      'Penghargaan atas keberhasilan merancang aliran material dan tata letak fasilitas terpadu dengan tingkat efisiensi ongkos material handling yang unggul.',
    imageUrl: '/assets/aistudio/sertifikat_kuning_3e751bff.png',
    accentTheme: 'gold-amber',
  },
];

export const FOUNDERS: FounderProfile[] = [
  {
    id: 'aldi-fahmi',
    role: 'Direktur Utama',
    name: 'Aldi Fahmi, S.T., M.T',
    birthPlaceDate: 'Padang, 11 Mei 1980',
    email: 'aldifahmi3112@gmail.com',
    phone: '081214421352',
    address: 'Komplek Pesona Ciganitri Blok E 52',
    photoUrl: ASSETS.aldiPhoto,
    initials: 'AF',
    education: [
      {
        degree: 'S2 Teknik Industri',
        institution: 'Universitas Indonesia',
        period: '2007–2010',
      },
      {
        degree: 'S1 Teknik Industri',
        institution: 'Itenas Bandung',
        period: '2001–2005',
      },
    ],
    bio: 'Pendiri sekaligus Direktur Utama PT Alzufa Centauri yang memimpin arah strategis perusahaan, penetapan kebijakan jangka panjang, serta pengambilan keputusan strategis guna menjaga keunggulan perancangan tata letak fasilitas.',
  },
  {
    id: 'zulfikar',
    role: 'Wakil Direktur Utama',
    name: 'Zulfikar, S.T., M.T.',
    birthPlaceDate: 'Bandung, 20 Agustus 1978',
    email: '1@enzzu.com',
    phone: '081388711747',
    address: 'Komplek Cibereum Raya D24',
    photoUrl: ASSETS.zulfikarPhoto,
    initials: 'ZF',
    education: [
      {
        degree: 'S2 Magister Teknik Industri',
        institution: 'Universitas Indonesia',
        period: '2008–2012',
      },
      {
        degree: 'S1 Teknik Industri',
        institution: 'Itenas Bandung',
        period: '2001–2005',
      },
    ],
    bio: 'Pendiri sekaligus Wakil Direktur Utama PT Alzufa Centauri yang mengawasi dan mengoordinasikan operasional delapan divisi perusahaan agar seluruh proses konsultasi berjalan selaras dengan target mutu dan efisiensi klien.',
  },
];

export const DIVISION_HEADS: DivisionHead[] = [
  {
    no: '01',
    name: 'Arifianto Firmansyah',
    roleTitle: 'Kepala Divisi Finance',
    division: 'Divisi Finance',
    shortName: 'Arifianto F.',
    education: 'S-1 Teknik Industri',
    university: 'Institut Teknologi Nasional (Itenas) Bandung',
    graduationPeriod: '2013–2017',
    birthPlaceDate: 'Bandung, 14 Maret 1995',
    address: 'Komplek Buah Batu Regency Blok C12, Bandung',
    initials: 'AF',
    avatarBg: 'from-slate-800 to-slate-900',
    photoUrl: '/images/staff/staff-01.png',
    jobSummary:
      'Mengelola perencanaan keuangan, penyusunan anggaran (budgeting), arus kas, serta menyusun laporan dan analisis risiko finansial perusahaan.',
  },
  {
    no: '02',
    name: 'Adrian Wibowo',
    roleTitle: 'Kepala Divisi Compliance',
    division: 'Divisi Compliance',
    shortName: 'Adrian Wibowo',
    education: 'S-1 Teknik Industri',
    university: 'Universitas Indonesia',
    graduationPeriod: '2005–2009',
    birthPlaceDate: 'Jakarta, 22 Oktober 1987',
    address: 'Jalan Cigadung Raya Tengah No. 18, Bandung',
    initials: 'AW',
    avatarBg: 'from-[#1F4BA5] to-[#132F6B]',
    photoUrl: '/images/staff/staff-02.png',
    jobSummary:
      'Memastikan seluruh kegiatan operasional mematuhi regulasi pemerintah, hukum, standar industri, serta melakukan audit kepatuhan internal secara berkala.',
  },
  {
    no: '03',
    name: 'Adi Zulkarnaen',
    roleTitle: 'Kepala Divisi Facility Management',
    division: 'Divisi Facility Management',
    shortName: 'Adi Zulkarnaen',
    education: 'S-1 Teknik Industri',
    university: 'Universitas Telkom (Telkom University)',
    graduationPeriod: '2017–2021',
    birthPlaceDate: 'Cimahi, 07 Juni 1999',
    address: 'Perumahan Puri Cipageran Indah Blok B7, Cimahi',
    initials: 'AZ',
    avatarBg: 'from-emerald-800 to-emerald-950',
    photoUrl: '/images/staff/staff-03.png',
    jobSummary:
      'Mengelola pemeliharaan gedung dan fasilitas fisik, alokasi ruang kerja yang aman dan nyaman, serta penerapan standar keselamatan dan kesehatan kerja (K3).',
  },
  {
    no: '04',
    name: 'Mohamad Rizky Adnan',
    roleTitle: 'Kepala Divisi Business Development',
    division: 'Divisi Business Development',
    shortName: 'Mohamad Rizky A.',
    education: 'S-1 Administrasi Bisnis',
    university: 'Universitas Padjadjaran (Unpad)',
    graduationPeriod: '2018–2022',
    birthPlaceDate: 'Bandung, 19 November 2000',
    address: 'Jalan Setiabudi No. 142, Bandung',
    initials: 'MR',
    avatarBg: 'from-[#C8102E] to-[#7A091B]',
    photoUrl: '/images/staff/staff-04.png',
    jobSummary:
      'Mengidentifikasi peluang pasar baru, merancang strategi perluasan pasar dan pengembangan produk layanan, serta membangun hubungan kerja sama dengan klien dan mitra bisnis.',
  },
  {
    no: '05',
    name: 'Arif Wicaksono',
    roleTitle: 'Kepala Divisi Procurement',
    division: 'Divisi Procurement',
    shortName: 'Arif Wicaksono',
    education: 'S-1 Teknik Industri',
    university: 'Universitas Diponegoro (Undip)',
    graduationPeriod: '2003–2007',
    birthPlaceDate: 'Semarang, 03 Februari 1985',
    address: 'Komplek Antapani Mas Blok D9, Bandung',
    initials: 'AW',
    avatarBg: 'from-red-700 to-red-900',
    photoUrl: '/images/staff/staff-05.png',
    jobSummary:
      'Melaksanakan pengadaan barang, bahan baku, dan jasa operasional, melakukan negosiasi harga, mengelola kontrak vendor, serta mengevaluasi kinerja pemasok.',
  },
  {
    no: '06',
    name: 'Arlen Yusuf',
    roleTitle: 'Kepala Divisi Quality Assurance',
    division: 'Divisi Quality Assurance',
    shortName: 'Arlen Yusuf',
    education: 'S-1 Teknik Industri',
    university: 'Institut Teknologi Bandung (ITB)',
    graduationPeriod: '2010–2014',
    birthPlaceDate: 'Garut, 28 Juli 1992',
    address: 'Jalan Terusan Pasirkoja No. 64, Bandung',
    initials: 'AY',
    avatarBg: 'from-indigo-900 to-slate-900',
    photoUrl: '/images/staff/staff-06.png',
    jobSummary:
      'Menyusun standar mutu dan kriteria kontrol kualitas, melaksanakan inspeksi dan audit kualitas secara rutin, serta merekomendasikan tindakan perbaikan.',
  },
  {
    no: '07',
    name: 'Agus Subianto',
    roleTitle: 'Kepala Divisi Information Technology',
    division: 'Divisi Information Technology',
    shortName: 'Agus Subianto',
    education: 'S-1 Informatika',
    university: 'Institut Teknologi Sepuluh Nopember (ITS)',
    graduationPeriod: '2007–2011',
    birthPlaceDate: 'Surabaya, 16 Agustus 1989',
    address: 'Komplek Margahayu Raya Barat Blok F15, Bandung',
    initials: 'AS',
    avatarBg: 'from-rose-700 to-rose-950',
    photoUrl: '/images/staff/staff-07.png',
    jobSummary:
      'Mengelola infrastruktur jaringan, server, perangkat keras dan lunak, menjaga keamanan sistem informasi, serta menyediakan dukungan teknologi kerja.',
  },
  {
    no: '08',
    name: 'Andika Prakasa',
    roleTitle: 'Kepala Divisi Produksi',
    division: 'Divisi Produksi',
    shortName: 'Andika Prakasa',
    education: 'S-1 Teknik Industri',
    university: 'Universitas Gadjah Mada (UGM)',
    graduationPeriod: '2012–2016',
    birthPlaceDate: 'Yogyakarta, 09 April 1994',
    address: 'Jalan Soekarno-Hatta Komplek Metro Blok A4, Bandung',
    initials: 'AP',
    avatarBg: 'from-slate-700 to-slate-900',
    photoUrl: '/images/staff/staff-08.png',
    jobSummary:
      'Merencanakan dan mengendalikan jadwal eksekusi proyek tata letak, mengoptimalkan alur kerja dan penggunaan sumber daya agar operasional berjalan optimal.',
  },
];
