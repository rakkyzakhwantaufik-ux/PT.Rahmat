export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  badge: string;
  description: string;
  features: string[];
  icon: string;
}

export interface NewsItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
  author: string;
  thumbnailUrl?: string;
}

export interface MatrixRow {
  parameter: string;
  detail: string;
  consumerRetail: string;
  enterpriseB2B: string;
  smartAutomation: string;
  maintenanceSla: string;
  highlight?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  client: string;
  year: string;
  description: string;
  stats: string;
}

export interface ProductItem {
  id: string;
  name: string;
  brand: string;
  category: string;
  unitPrice: number;
  depositAmount: number;
  specs: string[];
  stockStatus: "Ready Stock" | "Pre-Order";
  warranty: string;
  image: string;
  description: string;
}

export const siteConfig = {
  name: "PT. Rahmat",
  legalName: "PT. Rahmat Electronics Indonesia",
  tagline: "Enterprise Electronics & Solusi Ekosistem TI Terintegrasi",
  description:
    "Distributor resmi dan pusat layanan terpadu perangkat elektronik konsumen, peralatan kantor cerdas, dan integrasi audio-visual terdepan bergaransi resmi di Indonesia.",
  establishedYear: "1999",
  logo: "/images/logo.png",
  heroImage: "/images/hero-showroom.png",
  aboutImage: "/images/about-technician.png",
  qrisImage: "/images/qris-pt-rahmat.svg",

  orderPackages: [
    {
      id: "pkg-b2b-display",
      name: "Pengadaan Skala Korporat (B2B)",
      description: "Smart Commercial Display, Video Wall, Interactive Whiteboard",
      depositAmount: 500000,
      unitLabel: "Perangkat / Titik",
    },
    {
      id: "pkg-smart-office",
      name: "Integrasi Smart Office & IoT",
      description: "Sistem Otomasi Ruang Kerja, Smart Sensor, Digital Signage Terpusat",
      depositAmount: 500000,
      unitLabel: "Ruang / Lantai",
    },
    {
      id: "pkg-hvac-industrial",
      name: "Sistem Pendingin Industri (HVAC / VRF)",
      description: "Solusi Tata Udara Gedung, Ruang Server, dan Fasilitas Industri",
      depositAmount: 750000,
      unitLabel: "Sistem / Unit Outdoor",
    },
    {
      id: "pkg-maintenance-sla",
      name: "Kontrak Maintenance & Service SLA",
      description: "Jaminan Respon 4 Jam, On-site Engineer & Ketersediaan Unit Cadangan",
      depositAmount: 350000,
      unitLabel: "Fasilitas / Lokasi",
    },
    {
      id: "pkg-consultation",
      name: "Booking Survei Lapangan & Konsultasi Teknis",
      description: "Kunjungan Tim Engineer ke Lokasi Proyek & Penyusunan BoQ Resmi",
      depositAmount: 150000,
      unitLabel: "Sesi Kunjungan",
    },
  ],

  // Katalog Item & Perangkat Elektronik Resmi (Lengkap dengan Harga Unit & DP QRIS)
  products: [
    {
      id: "prod-samsung-flip-65",
      name: "Samsung Flip Pro 65\" 4K UHD Interactive Display",
      brand: "Samsung",
      category: "Commercial Display",
      unitPrice: 28500000,
      depositAmount: 500000,
      stockStatus: "Ready Stock",
      warranty: "3 Tahun Garansi Resmi Samsung ATPM",
      image: "/images/products/display-65.svg",
      description:
        "Layar sentuh interaktif cerdas 65 inch beresolusi 4K UHD dengan 20-point multi-touch, wireless mirroring, dan integrasi cloud meeting untuk ruang rapat eksekutif.",
      specs: [
        "Resolusi 4K UHD (3840 x 2160)",
        "20-Point Multi-Touch Simultan",
        "Built-in AirPlay 2 & SmartView+",
        "Garansi Resmi Samsung ATPM 3 Tahun",
      ],
    },
    {
      id: "prod-lg-videowall-55",
      name: "LG 55\" Extreme Ultra-Narrow Bezel Video Wall (0.88mm)",
      brand: "LG Electronics",
      category: "Commercial Display",
      unitPrice: 36000000,
      depositAmount: 500000,
      stockStatus: "Ready Stock",
      warranty: "3 Tahun Garansi Resmi LG Indonesia",
      image: "/images/products/videowall.svg",
      description:
        "Panel video wall 55 inch dengan bezel ultra tipis 0.88mm dan kecerahan 700 nits. Dirancang khusus untuk operasional nonstop 24/7 di Command Center dan Lobi Perusahaan.",
      specs: [
        "Bezel-to-Bezel 0.88mm Seamless",
        "Panel IPS 700 Nits Anti-Glare",
        "Operasional Nonstop 24 Jam / 7 Hari",
        "Garansi Resmi LG Indonesia 3 Tahun",
      ],
    },
    {
      id: "prod-daikin-vrf-10pk",
      name: "Daikin VRF Central Inverter Outdoor Unit 10 PK",
      brand: "Daikin",
      category: "HVAC & Tata Udara",
      unitPrice: 45000000,
      depositAmount: 750000,
      stockStatus: "Ready Stock",
      warranty: "5 Tahun Garansi Kompresor Daikin",
      image: "/images/products/hvac-vrf.svg",
      description:
        "Sistem pendingin multi-split cerdas untuk gedung perkantoran dan fasilitas industri. Efisiensi daya listrik inverter kelas atas dengan refrigerant ramah lingkungan R410A.",
      specs: [
        "Kapasitas Pendinginan 10 PK Inverter",
        "Dukungan Hingga 16 Unit Indoor",
        "Refrigerant Ramah Lingkungan R410A",
        "Garansi Kompresor Resmi 5 Tahun",
      ],
    },
    {
      id: "prod-sony-ptz-bar",
      name: "Sony 4K PTZ AI Video Conference Soundbar",
      brand: "Sony",
      category: "Audio-Visual Meeting",
      unitPrice: 18750000,
      depositAmount: 350000,
      stockStatus: "Ready Stock",
      warranty: "2 Tahun Garansi Resmi Sony Indonesia",
      image: "/images/products/conference-bar.svg",
      description:
        "Soundbar konferensi all-in-one dengan kamera 4K sensor Sony Exmor, AI speaker tracking, dan 6 beamforming microphone untuk ruang rapat hybrid modern.",
      specs: [
        "Kamera 4K Ultra HD AI Auto-Framing",
        "6 Beamforming Microphone Array (6 Meter)",
        "Speaker Hi-Fi Noise Cancellation",
        "Garansi Resmi Sony Indonesia 2 Tahun",
      ],
    },
    {
      id: "prod-bosch-dicentis",
      name: "Bosch Dicentis Wireless Conference Microphone Unit",
      brand: "Bosch",
      category: "Audio-Visual Meeting",
      unitPrice: 14500000,
      depositAmount: 300000,
      stockStatus: "Ready Stock",
      warranty: "2 Tahun Garansi Resmi Bosch Security",
      image: "/images/products/bosch-sound.svg",
      description:
        "Mikrofon rapat nirkabel enterprise dengan layar sentuh 4.3 inch untuk voting, identifikasi peserta NFC, dan transmisi audio bebas interferensi terenkripsi WPA2.",
      specs: [
        "Enkripsi WPA2 Wi-Fi Standard Bebas Interferensi",
        "Layar Sentuh 4.3\" Voting & Delegate",
        "Baterai Tahan Hingga 24 Jam Bicara",
        "Garansi Resmi Bosch Security 2 Tahun",
      ],
    },
    {
      id: "prod-panasonic-iot-hub",
      name: "Panasonic Smart IoT Building Automation Hub",
      brand: "Panasonic",
      category: "Smart Office & IoT",
      unitPrice: 12000000,
      depositAmount: 250000,
      stockStatus: "Ready Stock",
      warranty: "2 Tahun Garansi Resmi Panasonic",
      image: "/images/products/smart-iot.svg",
      description:
        "Sistem pengendali otomatisasi suhu, penerangan, dan konsumsi daya gedung perkantoran terintegrasi dengan pemantauan real-time melalui dashboard cloud.",
      specs: [
        "Kontrol Suhu & Pencahayaan Otomatis",
        "Penghematan Konsumsi Daya S/d 35%",
        "Integrasi Dashboard Cloud & Web",
        "Garansi Resmi Panasonic 2 Tahun",
      ],
    },
  ] as ProductItem[],

  contact: {
    address: "Kawasan Industri Delta Silicon 2, Jl. Pinang Blok F 17 No. 2, Cicau, Kec. Cikarang Pusat, Kabupaten Bekasi, Jawa Barat 17531",
    shortAddress: "Kawasan Industri Delta Silicon 2, Cikarang Pusat, Kab. Bekasi",
    phone: "+62 877-3282-4169",
    whatsapp: "+62 877-3282-4169",
    whatsappNumberOnly: "6287732824169",
    email: "halo@rahmat-elektronik.co.id",
    b2bEmail: "corporate@rahmat.co.id",
    operationalHours: "Senin – Sabtu: 08.30 – 18.00 WIB",
    mapsUrl: "https://maps.app.goo.gl/q9QRd7eUWu28LrTx8",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=-6.3602242,107.1449634&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },

  navItems: [
    { label: "Home", href: "#home" },
    { label: "Tentang Kami", href: "#about" },
    { label: "Layanan", href: "#services" },
    { label: "Kontak", href: "#contact" },
  ] as NavItem[],

  // Navigasi Sekunder Khusus yang Ditampilkan di Bawah Home
  subHomeNavItems: [
    {
      title: "Katalog & Harga Item",
      subtitle: "Daftar Perangkat & Tarif Unit",
      href: "#catalog",
      badge: "Katalog",
      icon: "ShoppingBag",
    },
    {
      title: "Pemesanan & QRIS",
      subtitle: "Booking Layanan & Bayar Instan",
      href: "/order",
      badge: "Pemesanan",
      icon: "QrCode",
    },
    {
      title: "Matriks Layanan & Garansi",
      subtitle: "Komparasi SLA & Garansi ATPM",
      href: "#specifications",
      badge: "Spesifikasi",
      icon: "TableProperties",
    },
    {
      title: "Portofolio Proyek",
      subtitle: "Studi Kasus & Klien Korporat",
      href: "#portfolio",
      badge: "Implementasi",
      icon: "FolderGit2",
    },
    {
      title: "Berita & Wawasan",
      subtitle: "Tren Teknologi & Pembaruan",
      href: "#news",
      badge: "Newsroom",
      icon: "Newspaper",
    },
    {
      title: "Tanya Jawab (FAQ)",
      subtitle: "Informasi Pengadaan & Bantuan",
      href: "#faq",
      badge: "Bantuan",
      icon: "HelpCircle",
    },
  ],

  stats: [
    { value: "25+", label: "Tahun Pengalaman", sublabel: "Pelopor distribusi elektronik sejak 1999" },
    { value: "100.000+", label: "Pelanggan Terlayani", sublabel: "Sektor korporasi, BUMN & perorangan" },
    { value: "50+", label: "Brand Global Resmi", sublabel: "Kemitraan prinsipal resmi tingkat utama" },
    { value: "99.4%", label: "Kepuasan Purna Jual", sublabel: "Standar SLA perbaikan teknis terdepan" },
  ],

  // Brand Partners Resmi
  partners: [
    { name: "Samsung", category: "Display & TV Pintar" },
    { name: "LG Electronics", category: "Commercial Display & AC" },
    { name: "Sony", category: "Audio-Visual & Kamera" },
    { name: "Panasonic", category: "Sistem Otomasi Kantor" },
    { name: "Daikin", category: "Sistem Pendingin Industri" },
    { name: "Philips", category: "Smart Lighting IoT" },
    { name: "Bosch", category: "Conference Sound System" },
    { name: "Honeywell", category: "Sensor Akses & Gedung" },
  ],

  services: [
    {
      id: "consumer-electronics",
      title: "Distribusi Elektronik Konsumen",
      badge: "Katalog Lengkap",
      description:
        "Penyediaan perangkat elektronik rumah tangga, smart TV, sistem tata udara, dan perlengkapan dapur premium bergaransi resmi.",
      features: ["100% Produk Original & Bergaransi", "Jaminan Suku Cadang Asli", "Pengiriman Aman Seluruh Indonesia"],
      icon: "Tv",
    },
    {
      id: "audiovisual-enterprise",
      title: "Audio-Visual & Display Enterprise",
      badge: "Solusi B2B",
      description:
        "Instalasi profesional videowall LED, sistem sound conference, proyektor laser, dan layar interaktif untuk ruang rapat korporat dan auditorium.",
      features: ["Desain Akustik Ruang", "Videowall Kalibrasi Tinggi", "Integrasi Ruang Kolaborasi Hybrid"],
      icon: "Projector",
    },
    {
      id: "smart-office-automation",
      title: "Smart Office & Otomasi Gedung",
      badge: "Teknologi Terpadu",
      description:
        "Solusi terpadu IoT untuk efisiensi energi kantor, manajemen akses pintu cerdas, sensor pencahayaan pintar, dan monitoring suhu ruangan.",
      features: ["Penghematan Energi hingga 35%", "Kontrol Terpusat Berbasis Cloud", "Dukungan Integrasi Multi-Vendor"],
      icon: "Building2",
    },
    {
      id: "maintenance-sla",
      title: "Pusat Servis & Kontrak SLA",
      badge: "Layanan Prioritas",
      description:
        "Pemeliharaan berkala preventif dan layanan perbaikan cepat didukung teknisi tersertifikasi prinsipal internasional dengan komitmen SLA ketat.",
      features: ["SLA Respon Maksimal 4 Jam", "Unit Pengganti Sementara", "Laboratorium Kalibrasi Mandiri"],
      icon: "Wrench",
    },
  ] as ServiceItem[],

  matrixComparison: [
    {
      parameter: "Jaminan & Garansi Resmi",
      detail: "Perlindungan garansi resmi prinsipal dan ketersediaan suku cadang asli",
      consumerRetail: "Garansi Resmi 1 – 2 Tahun",
      enterpriseB2B: "Garansi Korporat 2 – 3 Tahun",
      smartAutomation: "Garansi Sistem 2 Tahun Penuh",
      maintenanceSla: "Perpanjangan Garansi Berkelanjutan",
      highlight: true,
    },
    {
      parameter: "SLA Respon Penanganan Teknis",
      detail: "Kecepatan waktu respon tim teknisi saat terjadi kendala perangkat",
      consumerRetail: "Maksimal 2x24 Jam Kerja",
      enterpriseB2B: "Prioritas 1x24 Jam Kerja",
      smartAutomation: "Monitoring Otomatis 24/7",
      maintenanceSla: "Tanggap Darurat 2 – 4 Jam",
      highlight: false,
    },
    {
      parameter: "Kunjungan & Pemeriksaan On-Site",
      detail: "Layanan teknisi langsung datang ke lokasi showroom / gedung kantor",
      consumerRetail: "Sesuai Permintaan Khusus",
      enterpriseB2B: "Termasuk Inspeksi Berkala",
      smartAutomation: "Kalibrasi Rutin Sensor IoT",
      maintenanceSla: "Inspeksi Preventif Bulanan",
      highlight: false,
    },
    {
      parameter: "Unit Pengganti Sementara (Backup)",
      detail: "Penyediaan perangkat cadangan saat unit dalam proses perbaikan",
      consumerRetail: "Tidak Termasuk",
      enterpriseB2B: "Tersedia Sesuai Kontrak",
      smartAutomation: "Modul Kontrol Cadangan Siap",
      maintenanceSla: "100% Tersedia (Zero Downtime)",
      highlight: true,
    },
    {
      parameter: "Konsultasi Blueprint & Akustik",
      detail: "Studi kelayakan teknis, simulasi tata suara, dan desain jalur kabel",
      consumerRetail: "Konsultasi Showroom Gratis",
      enterpriseB2B: "Simulasi 3D & Akustik Lengkap",
      smartAutomation: "Audit Efisiensi Energi Gedung",
      maintenanceSla: "Audit Komprehensif Sistem Berkala",
      highlight: false,
    },
    {
      parameter: "Pelatihan Pengoperasian (Training)",
      detail: "Transfer ilmu dan sertifikasi penggunaan bagi operator atau tim IT internal",
      consumerRetail: "Buku Panduan Penggunaan",
      enterpriseB2B: "Workshop Hands-on Bersertifikat",
      smartAutomation: "Pelatihan Admin Pengelola Gedung",
      maintenanceSla: "Refreshment Training Tiap Semester",
      highlight: false,
    },
  ] as MatrixRow[],

  portfolio: [
    {
      id: "port-1",
      title: "Instalasi Curved Videowall LED & Command Center",
      category: "Audio-Visual Enterprise",
      client: "BUMN Sektor Energi - Jakarta Pusat",
      year: "2025",
      description:
        "Perancangan dan integrasi sistem display matriks 4K tanpa bezel dengan pemantauan server telemetri 24 jam non-stop.",
      stats: "32 Modul Panel • 0.9mm Pixel Pitch",
    },
    {
      id: "port-2",
      title: "Otomasi Smart Office & Manajemen Energi Terpadu",
      category: "Smart Office & IoT",
      client: "Kantor Pusat FinTech - SCBD Jakarta",
      year: "2025",
      description:
        "Penerapan 140+ sensor gerak pencahayaan cerdas, kontrol pendingin VRV berbasis jadwal otomatis, dan akses pintu biometrik.",
      stats: "Penghematan Listrik 32% • 8 Lantai",
    },
    {
      id: "port-3",
      title: "Modernisasi Ruang Rapat Hybrid & Conference Sound",
      category: "Audio-Visual Enterprise",
      client: "Perusahaan Logistik Multinasional",
      year: "2024",
      description:
        "Instalasi 6 ruang meeting kolaborasi dengan mikrofon array langit-langit berteknologi AI noise cancellation dan kamera auto-framing.",
      stats: "6 Ruang Kolaborasi • 100% Cloud Synced",
    },
    {
      id: "port-4",
      title: "Kontrak Pemeliharaan SLA Perangkat Elektronik Nasional",
      category: "Pusat Servis & SLA",
      client: "Jaringan Rumah Sakit Swasta Terbesar",
      year: "2024 - Sekarang",
      description:
        "Dukungan teknis preventif berkala dan ketersediaan unit cadangan pengganti dalam SLA 4 jam untuk monitor display & sistem tata udara.",
      stats: "18 Cabang Rumah Sakit • 99.8% Uptime",
    },
  ] as PortfolioItem[],

  faqs: [
    {
      question: "Apakah semua produk elektronik yang didistribusikan PT. Rahmat bergaransi resmi?",
      answer:
        "Ya, 100% produk yang kami sediakan berasal langsung dari Agen Tunggal Pemegang Merek (ATPM) dan prinsipal resmi internasional. Setiap unit dilengkapi kartu garansi resmi terdaftar dan nomor seri yang dapat divalidasi langsung.",
      category: "Keaslian & Garansi",
    },
    {
      question: "Bagaimana alur permintaan penawaran harga resmi (Quotation / Tender B2B)?",
      answer:
        "Anda dapat mengisi formulir konsultasi di bagian bawah halaman ini atau langsung menghubungi tim kami via WhatsApp. Tim Account Executive kami akan menghubungi Anda dalam waktu maksimal 1x24 jam kerja untuk mengirimkan proposal teknis dan penawaran resmi.",
      category: "Pengadaan B2B",
    },
    {
      question: "Berapa lama standar Service Level Agreement (SLA) perbaikan teknisi PT. Rahmat?",
      answer:
        "Untuk klien retail reguler, standar waktu penanganan maksimal 2x24 jam kerja. Bagi klien korporat dengan kontrak pemeliharaan SLA Prioritas, kami memberikan komitmen respon tanggap darurat teknisi di lokasi dalam waktu 2 hingga 4 jam kerja lengkap dengan unit pengganti sementara.",
      category: "Layanan Servis",
    },
    {
      question: "Apakah PT. Rahmat melayani pengiriman dan instalasi ke luar wilayah Jabodetabek?",
      answer:
        "Tentu saja. Kami memiliki jaringan logistik aman dan tim teknisi mitra tersertifikasi yang menjangkau seluruh kota besar di Indonesia, dari Sumatra hingga Papua.",
      category: "Distribusi & Pengiriman",
    },
    {
      question: "Apakah tersedia sesi pelatihan penggunaan bagi staf korporat setelah instalasi?",
      answer:
        "Ya, setiap proyek pengadaan audio-visual dan smart office enterprise selalu mencakup sesi 'Handover & User Training' komprehensif bagi operator dan departemen IT internal perusahaan klien tanpa biaya tambahan.",
      category: "Dukungan Teknis",
    },
  ] as FAQItem[],

  news: [
    {
      id: "news-1",
      title: "Transformasi Smart Office: Mengapa Layar Interaktif Menggantikan Proyektor Konvensional",
      slug: "transformasi-smart-office-layar-interaktif",
      category: "Tren Teknologi",
      date: "18 Mei 2026",
      readTime: "4 menit baca",
      author: "Tim Riset PT. Rahmat",
      excerpt:
        "Panduan komprehensif mengoptimalkan ruang kolaborasi bisnis masa kini dengan display multi-touch generasi terbaru, integrasi cloud meeting, dan efisiensi daya.",
      content:
        "Di era kerja hibrida, ruang pertemuan korporat membutuhkan perangkat yang responsif dan terhubung langsung dengan ekosistem digital. Layar sentuh interaktif tidak hanya menyajikan gambar yang tajam pada pencahayaan terang, namun juga memungkinkan anotasi waktu nyata dan sinkronisasi instan ke cloud.",
    },
    {
      id: "news-2",
      title: "5 Cara Memastikan Perangkat Elektronik Hemat Listrik & Awet hingga 10 Tahun",
      slug: "cara-memastikan-perangkat-elektronik-hemat-listrik",
      category: "Tips & Edukasi",
      date: "02 Mei 2026",
      readTime: "3 menit baca",
      author: "Kepala Teknisi PT. Rahmat",
      excerpt:
        "Tips praktis tentang manajemen fluktuasi tegangan listrik, penggunaan stabilizer pintar, dan jadwal pembersihan filter sistem pendingin.",
      content:
        "Sebagian besar kerusakan prematur pada alat elektronik di Indonesia disebabkan oleh ketidakstabilan pasokan listrik serta penumpukan debu pada ventilasi mesin pendingin. Melalui penerapan stabilizer berkualitas dan inspeksi berkala, umur pakai komponen daya dapat diperpanjang secara signifikan.",
    },
    {
      id: "news-3",
      title: "PT. Rahmat Perluas Jaringan Service Center di 5 Kota Besar Indonesia",
      slug: "ekspansi-service-center-5-kota",
      category: "Siaran Pers",
      date: "24 April 2026",
      readTime: "2 menit baca",
      author: "Humas Perusahaan",
      excerpt:
        "Peningkatan standar Service Level Agreement (SLA) untuk memastikan perbaikan perangkat tuntas dalam waktu maksimal 48 jam kerja bagi klien enterprise.",
      content:
        "Sebagai bukti komitmen terhadap kepuasan pelanggan korporat dan retail, PT. Rahmat meresmikan pembukaan cabang service center baru di Surabaya, Bandung, Medan, Semarang, dan Makassar, lengkap dengan teknisi tersertifikasi prinsipal.",
    },
  ] as NewsItem[],
};
