import type { WeekEntry } from '../types';

export const WEEKS_MILESTONE_2: WeekEntry[] = [
  {
    week: 7,
    code: 'M07',
    milestoneId: 2,
    spineTitle: 'Inertia, OAuth & OCR',
    title: 'Integrasi Laravel–React, Google OAuth & Modul Impor Dokumen OCR',
    subtitle: 'Menyatukan backend dan antarmuka secara utuh beserta penyimpanan berkas PDF di MinIO',
    dateRange: '14 – 18 September 2026',
    shortDate: '14–18 Sep',
    theme: 'emerald',
    spineHeight: 0.96,
    summary:
      'Pekan integrasi besar ketika sisi server Laravel dan antarmuka React resmi terhubung melalui Inertia.js. Saya membangun sistem autentikasi lengkap termasuk masuk menggunakan akun Google, pengaturan peran pengguna, registrasi, halaman rincian peraturan, perintah impor data JSON hasil OCR, integrasi penyimpanan PDF MinIO, serta modul manajemen Dokumen Hukum untuk administrator.',
    reflection:
      'Menghubungkan alur dari berkas hasil pembacaan OCR hingga tampil utuh di halaman Detail Peraturan dan layar koreksi admin menjadi titik balik ketika LawGates mulai berfungsi dari ujung ke ujung.',
    focusAreas: ['Integrasi Inertia.js', 'Google OAuth & Peran', 'Impor JSON OCR', 'MinIO & Admin Dokumen'],
    techTags: ['Inertia.js', 'Google OAuth', 'MinIO', 'Laravel Artisan', 'React'],
    stats: { myCommits: 13, teamCommits: 82, ocrCommits: 2 },
    dailyLog: [
      {
        no: 31,
        dayLabel: 'Senin',
        dateLabel: '14 September 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Berkoordinasi dengan UI/UX Designer dalam pemetaan elemen antarmuka dan kesesuaian data yang ditampilkan, serta melakukan penyelarasan kode pengembangan bersama tim.',
      },
      {
        no: 32,
        dayLabel: 'Selasa',
        dateLabel: '15 September 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Mengintegrasikan jalur komunikasi antara backend Laravel dan antarmuka frontend React melalui arsitektur Inertia.js.',
      },
      {
        no: 33,
        dayLabel: 'Rabu',
        dateLabel: '16 September 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Mengimplementasikan fitur autentikasi pengguna, integrasi Google OAuth Login, pengaturan hak akses berbasis peran, dan halaman antarmuka terkait, serta menelaah perbedaan struktur dokumen Peraturan dan Putusan Pengadilan.',
      },
      {
        no: 34,
        dayLabel: 'Kamis',
        dateLabel: '17 September 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Berdiskusi bersama tim data dan General Manager terkait pemetaan struktur dokumen hukum; mengimplementasikan halaman Detail Peraturan, perintah otomatis impor JSON hasil OCR, serta halaman manajemen dokumen dan koreksi impor admin.',
      },
      {
        no: 35,
        dayLabel: 'Jumat',
        dateLabel: '18 September 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Mengintegrasikan MinIO Object Storage untuk pengelolaan berkas PDF hukum, membangun modul admin Dokumen Hukum dengan pencarian dan filter, mengimplementasikan fitur registrasi pengguna, serta memindahkan penyimpanan sesi dan cache ke basis data.',
      },
    ],
    personalHighlights: [
      {
        title: 'Penghubungan Backend–Frontend & Autentikasi Penuh',
        detail: 'Mengintegrasikan Laravel dengan React via Inertia.js sekaligus menghadirkan login reguler, Google OAuth, registrasi, dan pembatasan peran.',
      },
      {
        title: 'Halaman Detail Peraturan & Perintah Impor OCR',
        detail: 'Membangun tampilan struktur isi peraturan dan utilitas impor data JSON hasil OCR beserta layar koreksi bagi administrator.',
      },
      {
        title: 'Integrasi MinIO & Pengelolaan Dokumen Admin',
        detail: 'Menghubungkan penyimpanan berkas PDF ke MinIO, melengkapi filter/pencarian dokumen admin, serta memindahkan manajemen sesi ke basis data.',
      },
    ],
    teamOverview:
      'Aktivitas tim meningkat pesat pada pekan ini: tim antarmuka merapikan komponen sistem desain, layar autentikasi, dasbor admin, dan tampilan koreksi impor, sementara koordinasi penggabungan fitur berlangsung intensif.',
    teamHighlights: [
      {
        title: 'Standarisasi Komponen Antarmuka & Layar Autentikasi',
        detail: 'Membangun komponen formulir, notifikasi, lencana status, dasbor admin, serta layar masuk, daftar, dan lupa kata sandi berbahasa Indonesia.',
      },
      {
        title: 'Penyempurnaan Antarmuka Koreksi Impor',
        detail: 'Menambahkan linimasa koreksi dokumen, pemilih tanggal, dan penyuntingan identitas standar dokumen di panel admin.',
      },
    ],
    ocrNote:
      'Tim data secara resmi menginisialisasi sistem pengambilan data dan ekstraksi OCR terpisah yang terhubung dengan penyimpanan objek MinIO untuk memasok data peraturan ke LawGates.',
  },
  {
    week: 8,
    code: 'M08',
    milestoneId: 2,
    spineTitle: 'Bandingkan & PDF',
    title: 'Perbandingan Peraturan, Silsilah Perubahan & Streaming PDF MinIO',
    subtitle: 'Membangun fitur bandingkan dokumen, penampil PDF interaktif, dan optimasi cache berkas',
    dateRange: '21 – 25 September 2026',
    shortDate: '21–25 Sep',
    theme: 'forest',
    spineHeight: 0.94,
    summary:
      'Fokus pengembangan beralih ke fitur unggulan LawGates: perbandingan peraturan dan riwayat silsilah perubahan. Setelah memperbaiki kendala pembacaan pasal perubahan dari hasil OCR, saya membangun logika perbandingan dokumen, menghapus data tiruan, serta mengembangkan layanan penyimpanan sementara MinIO dan komponen penampil dokumen PDF agar proses membaca regulasi berjalan lancar.',
    reflection:
      'Membandingkan peraturan yang saling mengubah menuntut ketelitian pada urutan pasal dan kecepatan pengiriman berkas PDF. Penerapan caching dari MinIO membuat pembacaan dokumen terasa jauh lebih ringan.',
    focusAreas: ['Pemetaan Pasal Perubahan', 'Perbandingan & Silsilah', 'Caching PDF MinIO', 'Penampil Dokumen'],
    techTags: ['Laravel', 'React', 'MinIO Caching', 'PDF Viewer', 'PostgreSQL'],
    stats: { myCommits: 13, teamCommits: 77, ocrCommits: 1 },
    dailyLog: [
      {
        no: 36,
        dayLabel: 'Senin',
        dateLabel: '21 September 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Menganalisis dan memperbaiki kendala pemetaan hasil OCR pada struktur pasal perubahan yang belum terbaca agar sistem dapat mengenali ketentuan perubahan, penjelasan, dan relasi antarperaturan.',
      },
      {
        no: 37,
        dayLabel: 'Selasa',
        dateLabel: '22 September 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Mengimplementasikan fitur awal perbandingan peraturan dan riwayat silsilah perubahan mencakup layanan backend perbandingan, migrasi urutan struktur dokumen, serta antarmuka Bandingkan dan penampil dokumen.',
      },
      {
        no: 38,
        dayLabel: 'Rabu',
        dateLabel: '23 September 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Menelaah kebutuhan lanjutan fitur perbandingan pasal perundang-undangan, menghapus data tiruan perbandingan, serta menyelaraskan fitur perbandingan ke jalur pengembangan utama.',
      },
      {
        no: 39,
        dayLabel: 'Kamis',
        dateLabel: '24 September 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Mengembangkan layanan pengelolaan peraturan, caching MinIO, dan komponen penampil dokumen untuk penanganan berkas PDF, serta melengkapi halaman Pencarian, Detail Peraturan, dan linimasa perbandingan.',
      },
      {
        no: 40,
        dayLabel: 'Jumat',
        dateLabel: '25 September 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan pengujian performa streaming berkas PDF dari MinIO menuju penampil dokumen di sisi klien serta menyempurnakan tata letak navigasi katalog peraturan.',
      },
    ],
    personalHighlights: [
      {
        title: 'Fitur Perbandingan & Silsilah Peraturan',
        detail: 'Membangun logika perbandingan antar-regulasi, migrasi urutan pasal, serta antarmuka linimasa perubahan berbasis data nyata.',
      },
      {
        title: 'Penampil Dokumen & Caching Streaming PDF',
        detail: 'Menambahkan mekanisme caching berkas PDF dari MinIO dan menguji kecepatan pemuatannya langsung pada halaman klien.',
      },
      {
        title: 'Kelengkapan Halaman Pencarian & Detail',
        detail: 'Menyempurnakan model data peraturan, navigasi katalog, serta kesesuaian tampilan halaman pencarian dan rincian regulasi.',
      },
    ],
    teamOverview:
      'Tim antarmuka memperbarui identitas logo timbangan emas LawGates, membangun halaman manajemen tim administrator, serta alur penyimpanan draf dan publikasi impor OCR; anggota tim lain ikut memperkaya fitur perbandingan.',
    teamHighlights: [
      {
        title: 'Identitas Visual & Modul Manajemen Tim Admin',
        detail: 'Memperbarui logo vektor aplikasi serta membangun halaman pengelolaan anggota tim dengan tab status.',
      },
      {
        title: 'Alur Draf Dokumen Hukum',
        detail: 'Menghadirkan mekanisme penyimpanan sementara draf peraturan sebelum dipublikasikan dari hasil impor OCR.',
      },
    ],
    ocrNote:
      'Tim pengolahan data memperluas cakupan ekstraksi dengan menambahkan dukungan konfigurasi untuk kategori Peraturan Pemerintah Pengganti Undang-Undang (Perppu).',
  },
  {
    week: 9,
    code: 'M09',
    milestoneId: 2,
    spineTitle: 'Graf Neo4j & Auth',
    title: 'Integrasi Basis Data Graf Neo4j & Fitur Pemulihan Kata Sandi',
    subtitle: 'Pemetaan relasi hukum multi-tingkat dengan query Cypher dan visualisasi peta keterkaitan',
    dateRange: '28 September – 2 Oktober 2026',
    shortDate: '28 Sep–2 Okt',
    theme: 'teal',
    spineHeight: 0.99,
    summary:
      'Salah satu tonggak arsitektur terpenting selama magang: mengintegrasikan basis data graf Neo4j ke dalam sistem Laravel beserta perintah sinkronisasi dan komponen visualisasi peta keterkaitan regulasi. Dengan Neo4j, hubungan mencabut, mengubah, diubah oleh, dan peraturan turunan dapat ditelusuri lintas beberapa tingkat secara cepat. Di pekan yang sama, alur pemulihan kata sandi beserta notifikasi email selesai dibangun.',
    reflection:
      'Menggabungkan basis data relasional PostgreSQL dengan basis data graf Neo4j membuktikan bahwa struktur keterkaitan peraturan yang saling bercabang jauh lebih alami dan cepat ditelusuri menggunakan model graf.',
    focusAreas: ['Integrasi Neo4j', 'Query Cypher Multi-Tingkat', 'Visualisasi Peta Relasi', 'Pemulihan Kata Sandi'],
    techTags: ['Neo4j', 'Cypher', 'Visualisasi Graf', 'Laravel', 'Notifikasi Email'],
    stats: { myCommits: 11, teamCommits: 85, ocrCommits: 0 },
    dailyLog: [
      {
        no: 41,
        dayLabel: 'Senin',
        dateLabel: '28 September 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Mengintegrasikan basis data graf Neo4j ke dalam ekosistem Laravel melalui layanan graf, perintah sinkronisasi data, endpoint API graf, serta membangun komponen visualisasi peta relasi regulasi.',
      },
      {
        no: 42,
        dayLabel: 'Selasa',
        dateLabel: '29 September 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan pemetaan relasi keterkaitan hukum pada Neo4j (hubungan mencabut, mengubah, diubah oleh, dan peraturan turunan) serta menguji query Cypher untuk penelusuran relasi multi-tingkat.',
      },
      {
        no: 43,
        dayLabel: 'Rabu',
        dateLabel: '30 September 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Menyempurnakan halaman dan API visualisasi peta relasi grafik regulasi, serta mengimplementasikan fitur keamanan autentikasi lupa dan atur ulang kata sandi beserta template email notifikasi.',
      },
      {
        no: 44,
        dayLabel: 'Kamis',
        dateLabel: '01 Oktober 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan evaluasi integrasi modul graf relasi regulasi dan alur atur ulang kata sandi, serta meninjau konsistensi relasi tabel pada modul manajemen dokumen hukum.',
      },
      {
        no: 45,
        dayLabel: 'Jumat',
        dateLabel: '02 Oktober 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan perbaikan skema relasi tabel dokumen hukum dan penyesuaian keterkaitan data untuk mendukung kestabilan visualisasi graf.',
      },
    ],
    personalHighlights: [
      {
        title: 'Integrasi Basis Data Graf Neo4j',
        detail: 'Membangun layanan penghubung Neo4j, mekanisme sinkronisasi dari PostgreSQL, dan pengujian penelusuran relasi hukum multi-tingkat.',
      },
      {
        title: 'Visualisasi Peta Relasi Regulasi',
        detail: 'Menghadirkan antarmuka graf interaktif yang menampilkan hubungan mencabut, mengubah, dan peraturan turunan.',
      },
      {
        title: 'Alur Lupa & Atur Ulang Kata Sandi',
        detail: 'Mengimplementasikan pengiriman email pemulihan kata sandi serta membenahi konsistensi relasi tabel dokumen hukum.',
      },
    ],
    teamOverview:
      'Tim frontend bergerak cepat menambahkan halaman Detail Kategori dengan hitungan dinamis serta memulai peta interaktif 38 provinsi Indonesia berbasis Leaflet, sembari membantu penyempurnaan tampilan graf relasi.',
    teamHighlights: [
      {
        title: 'Halaman Kategori Regulasi Dinamis',
        detail: 'Menghubungkan kartu hierarki peraturan di halaman depan ke jumlah data riil dan halaman filter kategori.',
      },
      {
        title: 'Inisiasi Peta Regulasi 38 Provinsi',
        detail: 'Mengintegrasikan data geografis Indonesia dan komponen peta interaktif pada halaman utama LawGates.',
      },
    ],
  },
  {
    week: 10,
    code: 'M10',
    milestoneId: 2,
    spineTitle: 'Kategori & Map API',
    title: 'Kategori Regulasi, Unduh PDF & Arsitektur Backend Peta Wilayah',
    subtitle: 'Pekan dengan intensitas kontribusi tertinggi di Milestone II untuk memantapkan data riil',
    dateRange: '5 – 9 Oktober 2026',
    shortDate: '5–9 Okt',
    theme: 'pine',
    spineHeight: 1.0,
    summary:
      'Pekan kerja paling padat sepanjang Milestone II. Saya menuntaskan perbaikan pada peta graf relasi, melengkapi metadata halaman Detail Peraturan, membangun pengelompokan regulasi berbasis kategori, memperkuat otorisasi dan penyuntingan admin, memperbaiki unduhan berkas PDF resmi sembari membersihkan data statis lama, serta merancang arsitektur backend pencarian peraturan berbasis wilayah peta.',
    reflection:
      'Menghapus sisa data statis dan menggantinya dengan layanan backend riil untuk kategori, unduhan resmi, serta peta wilayah menandai peralihan LawGates dari purwarupa menuju sistem siap pakai.',
    focusAreas: ['Kategori Regulasi', 'Unduh Dokumen Resmi', 'Backend Peta Wilayah', 'Stabilisasi MinIO'],
    techTags: ['Laravel', 'PostgreSQL', 'MinIO', 'Backend Geografis', 'Otorisasi'],
    stats: { myCommits: 23, teamCommits: 110, ocrCommits: 1 },
    dailyLog: [
      {
        no: 46,
        dayLabel: 'Senin',
        dateLabel: '05 Oktober 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Menangani perbaikan pada modul graf relasi regulasi serta menambahkan rincian metadata komprehensif pada halaman Detail Peraturan.',
      },
      {
        no: 47,
        dayLabel: 'Selasa',
        dateLabel: '06 Oktober 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Mengimplementasikan fitur pengelompokan regulasi berbasis kategori, memperbaiki fitur penyuntingan peraturan admin, pembenahan sistem notifikasi, serta perbaikan otorisasi dan hak akses.',
      },
      {
        no: 48,
        dayLabel: 'Rabu',
        dateLabel: '07 Oktober 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Memperbaiki mekanisme unduh dokumen resmi peraturan serta membersihkan data regulasi statis yang sudah tidak diperlukan.',
      },
      {
        no: 49,
        dayLabel: 'Kamis',
        dateLabel: '08 Oktober 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Merancang dan mengimplementasikan arsitektur backend pencarian regulasi berbasis wilayah peta, perbaikan data geografis, serta penguatan integrasi fitur MinIO pada alur impor OCR.',
      },
      {
        no: 50,
        dayLabel: 'Jumat',
        dateLabel: '09 Oktober 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan stabilisasi konfigurasi penyimpanan MinIO dan penyelarasan alur impor OCR dengan jalur utama pengembangan.',
      },
    ],
    personalHighlights: [
      {
        title: 'Pengelompokan Kategori & Otorisasi Admin',
        detail: 'Membangun layanan pengelompokan regulasi per kategori, melengkapi metadata detail peraturan, serta memperketat hak akses penyuntingan admin.',
      },
      {
        title: 'Unduhan PDF Resmi & Pembersihan Data Statis',
        detail: 'Memperbaiki alur pengunduhan berkas PDF peraturan dari penyimpanan objek sekaligus menghapus data tiruan lama.',
      },
      {
        title: 'Arsitektur Backend Pencarian Berbasis Peta',
        detail: 'Merancang layanan server untuk melayani pencarian peraturan berdasarkan provinsi dan wilayah administratif secara akurat.',
      },
    ],
    teamOverview:
      'Seluruh tim bergerak sangat aktif pada pekan ini: tim antarmuka menyelesaikan responsivitas panel admin untuk perangkat seluler, dasbor statistik admin, serta mekanisme wajib masuk bagi fitur tertentu.',
    teamHighlights: [
      {
        title: 'Responsivitas Panel Admin & Dasbor Statistik',
        detail: 'Menambahkan menu geser seluler, paginasi ringkas, dan tata letak tabel responsif di seluruh halaman admin.',
      },
      {
        title: 'Penyempurnaan Navigasi Peta & Deteksi Kategori',
        detail: 'Menghubungkan klik kartu hierarki ke detail kategori serta menyempurnakan deteksi otomatis kategori saat dokumen baru ditambahkan.',
      },
    ],
    ocrNote: 'Tim data melakukan penataan berkas proyek pada sistem scraping dan OCR agar artefak sementara tidak mencemari lingkungan kerja.',
  },
  {
    week: 11,
    code: 'M11',
    milestoneId: 2,
    spineTitle: 'Peta & Eksplorasi AI',
    title: 'Peta Interaktif Indonesia, UX Pratinjau PDF & Awal AI Search',
    subtitle: 'Indikator muat berkas MinIO, deteksi tingkat Kabupaten/Kota, dan riset pencarian semantik',
    dateRange: '12 – 16 Oktober 2026',
    shortDate: '12–16 Okt',
    theme: 'moss',
    spineHeight: 0.93,
    summary:
      'Pekan ini memadukan peningkatan kenyamanan pengguna dengan perluasan pencarian geografis. Saya mengatasi kendala pemuatan berkas dari MinIO dengan indikator progres pemuatan PDF, memperbaiki gangguan rute API manajemen pengguna, lalu membangun komponen peta interaktif wilayah hukum Indonesia lengkap dengan deteksi otomatis pencarian tingkat Kabupaten/Kota, sekaligus memulai eksplorasi pencarian semantik berbasis AI.',
    reflection:
      'Menangani pencarian nama daerah Indonesia menuntut ketelitian membedakan tingkat provinsi dan kabupaten/kota yang sering memiliki kemiripan nama agar pengguna menemukan Perda yang tepat.',
    focusAreas: ['Indikator Muat PDF', 'Perbaikan API Pengguna', 'Deteksi Kabupaten/Kota', 'Eksplorasi Pencarian Semantik'],
    techTags: ['Peta Interaktif', 'Region API', 'MinIO UX', 'Pencarian Semantik', 'React'],
    stats: { myCommits: 10, teamCommits: 69, ocrCommits: 6 },
    dailyLog: [
      {
        no: 51,
        dayLabel: 'Senin',
        dateLabel: '12 Oktober 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Memperbaiki kendala pemuatan berkas dari MinIO serta mengoptimalkan pengalaman pengguna melalui penambahan dan perbaikan indikator loading progress bar saat memuat dokumen PDF.',
      },
      {
        no: 52,
        dayLabel: 'Selasa',
        dateLabel: '13 Oktober 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melanjutkan optimasi pengalaman pengguna pada proses pemuatan dokumen hukum dan pengujian stabilitas antarmuka pratinjau PDF.',
      },
      {
        no: 53,
        dayLabel: 'Rabu',
        dateLabel: '14 Oktober 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melanjutkan pengujian alur navigasi serta menelusuri kendala rute API pada modul manajemen pengguna dan katalog regulasi.',
      },
      {
        no: 54,
        dayLabel: 'Kamis',
        dateLabel: '15 Oktober 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan penelusuran dan perbaikan gangguan pada endpoint API manajemen pengguna.',
      },
      {
        no: 55,
        dayLabel: 'Jumat',
        dateLabel: '16 Oktober 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Membangun komponen peta interaktif wilayah hukum Indonesia, layanan API wilayah, algoritma deteksi otomatis pencarian tingkat administratif Kabupaten/Kota, serta inisiasi eksplorasi Semantic Search.',
      },
    ],
    personalHighlights: [
      {
        title: 'Optimasi Pratinjau PDF & Indikator Progres',
        detail: 'Memperbaiki kendala pengambilan berkas dari MinIO dan menghadirkan bilah progres agar pengguna mengetahui status pemuatan PDF berukuran besar.',
      },
      {
        title: 'Peta Wilayah Hukum & Deteksi Kabupaten/Kota',
        detail: 'Membangun layanan pencarian geografis dengan pengenalan otomatis tingkat administratif kabupaten dan kota.',
      },
      {
        title: 'Eksplorasi Awal Pencarian Semantik AI',
        detail: 'Memulai prototipe pencarian berbasis makna konteks untuk melengkapi pencarian kata kunci konvensional.',
      },
    ],
    teamOverview:
      'Tim menambahkan modul Subjek Peraturan beserta antarmuka tab ganda kategori/subjek, merampungkan halaman profil admin/pengguna dengan unggah foto, dan beralih ke manajer paket yang lebih cepat.',
    teamHighlights: [
      {
        title: 'Modul Subjek Peraturan & Filter Perda',
        detail: 'Menambahkan tabel dan pengelolaan subjek peraturan serta penyaringan berdasarkan rentang tahun dan urutan data.',
      },
      {
        title: 'Halaman Profil & Tata Letak Peta Penuh',
        detail: 'Meluncurkan halaman pengaturan profil beserta unggah avatar serta tata letak penuh peta Indonesia pada menu Regulasi.',
      },
    ],
    ocrNote:
      'Tim data melakukan pembaruan besar pada sistem scraping dan OCR: penyempurnaan struktur pengambilan data JDIH, pemecahan blok teks untuk dokumen panjang, serta penyesuaian konfigurasi memori 8GB.',
  },
  {
    week: 12,
    code: 'M12',
    milestoneId: 2,
    spineTitle: 'QA Graf & Stabilisasi',
    title: 'Stabilisasi MinIO, Email Pemulihan & Penyelesaian Uji Kualitas QA',
    subtitle: 'Menuntaskan temuan pengujian kualitas pada graf relasi, grid kategori, dan statistik katalog',
    dateRange: '19 – 23 Oktober 2026',
    shortDate: '19–23 Okt',
    theme: 'jade',
    spineHeight: 0.92,
    summary:
      'Pekan berfokus pada keandalan sistem dan penyelesaian laporan pengujian kualitas (QA). Setelah memverifikasi filter peta geografis dan memperbaiki gangguan koneksi MinIO beserta token kedaluwarsa email reset kata sandi, saya menuntaskan serangkaian kasus uji QA pada peta relasi graf, tampilan Grid Kategori, serta ketepatan metrik agregat pada halaman Tentang Kami.',
    reflection:
      'Menyelesaikan temuan uji QA secara sistematis mengajarkan kedisiplinan mereproduksi skenario pengguna secara persis agar setiap perbaikan benar-benar tuntas tanpa menimbulkan efek samping di halaman lain.',
    focusAreas: ['Verifikasi Filter Peta', 'Stabilitas MinIO & Email', 'Penyelesaian Kasus Uji QA', 'Evaluasi Performa Graf'],
    techTags: ['Quality Assurance', 'Neo4j Graph', 'MinIO', 'Email Auth', 'Stabilisasi'],
    stats: { myCommits: 14, teamCommits: 70, ocrCommits: 2 },
    dailyLog: [
      {
        no: 56,
        dayLabel: 'Senin',
        dateLabel: '19 Oktober 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan pengujian akurasi filter geografis pada peta hukum interaktif (pemisahan regulasi tingkat provinsi dan kabupaten/kota) serta mengevaluasi kebutuhan integrasi pencarian semantik.',
      },
      {
        no: 57,
        dayLabel: 'Selasa',
        dateLabel: '20 Oktober 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan investigasi kendala koneksi layanan penyimpanan objek MinIO dan penanganan token kedaluwarsa pada alur reset password melalui email.',
      },
      {
        no: 58,
        dayLabel: 'Rabu',
        dateLabel: '21 Oktober 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Menyelesaikan perbaikan layanan MinIO dan pengiriman email reset password, serta merapikan eksperimen awal semantic search sebelum implementasi arsitektur vektor final.',
      },
      {
        no: 59,
        dayLabel: 'Kamis',
        dateLabel: '22 Oktober 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Menyelesaikan serangkaian kasus uji QA: perbaikan identitas simpul dan tata letak graf, perbaikan tombol dan panel detail graf, serta perbaikan tampilan Grid Kategori.',
      },
      {
        no: 60,
        dayLabel: 'Jumat',
        dateLabel: '23 Oktober 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Menyelesaikan penyesuaian metrik dan statistik agregat data regulasi pada banner halaman "Tentang Kami" serta mengevaluasi performa graf relasi.',
      },
    ],
    personalHighlights: [
      {
        title: 'Pemulihan Layanan MinIO & Email Reset Kata Sandi',
        detail: 'Menuntaskan gangguan koneksi penyimpanan berkas dan memastikan alur email pemulihan kata sandi berjalan andal.',
      },
      {
        title: 'Perbaikan Kasus Uji QA Peta Graf & Kategori',
        detail: 'Memperbaiki identitas simpul, panel informasi graf, tombol navigasi, serta tata letak Grid Kategori sesuai laporan tim QA.',
      },
      {
        title: 'Akurasi Statistik Agregat Katalog',
        detail: 'Menyelaraskan angka statistik total regulasi pada halaman Tentang Kami dengan data aktual basis data.',
      },
    ],
    teamOverview:
      'Kolaborasi tim semakin solid: fitur folder koleksi bookmark lengkap dengan pengujian otomatis berhasil dibangun, sementara komponen graf dan halaman pencarian dirapikan menjadi modul-modul terpisah agar lebih mudah dirawat.',
    teamHighlights: [
      {
        title: 'Fitur Folder Koleksi Bookmark Pengguna',
        detail: 'Membangun skema koleksi simpanan peraturan, API pengelolaan folder, beserta 14 skenario pengujian otomatis.',
      },
      {
        title: 'Modularisasi Komponen Pencarian & Graf',
        detail: 'Memecah komponen besar halaman pencarian dan graf relasi menjadi bagian-bagian terstruktur serta menyempurnakan mode layar penuh graf.',
      },
    ],
    ocrNote: 'Tim data melakukan optimasi kecepatan dan perbaikan stabilitas pada skrip pengambil data peraturan.',
  },
  {
    week: 13,
    code: 'M13',
    milestoneId: 2,
    spineTitle: 'Semantic AI Search',
    title: 'Implementasi Pencarian Semantik AI Berbasis Vektor',
    subtitle: 'Menuntaskan QA Detail Peraturan lalu meluncurkan pencarian hukum kontekstual berbasis Qwen',
    dateRange: '26 – 30 Oktober 2026',
    shortDate: '26–30 Okt',
    theme: 'cedar',
    spineHeight: 1.0,
    summary:
      'Puncak pencapaian Milestone II. Awal pekan saya gunakan untuk menuntaskan sisa temuan QA pada Detail Peraturan, menghilangkan duplikasi tabel perubahan, memperbaiki ringkasan saat hover simpul graf, serta tampilan kartu tautan kedaluwarsa. Pada paruh kedua pekan, saya membangun penuh fitur Semantic AI Search — mulai dari fungsi perhitungan vektor di PostgreSQL, layanan embedding Qwen dan pemahaman niat pencarian, hingga integrasi dan pengujian akurasi pemeringkatan hasilnya.',
    reflection:
      'Membangun pencarian semantik dari lapisan vektor basis data hingga pemeringkatan relevansi memperlihatkan bagaimana kecerdasan buatan dapat membantu masyarakat menemukan pasal hukum meski tidak menghafal nomor undang-undangnya.',
    focusAreas: ['Penyelesaian QA Viewer', 'Fungsi Vektor PostgreSQL', 'Pipeline Embedding Qwen', 'Pencarian Semantik AI'],
    techTags: ['Qwen Embedding', 'PL/pgSQL Vector', 'AI Search', 'Laravel', 'PostgreSQL'],
    stats: { myCommits: 18, teamCommits: 85, ocrCommits: 0 },
    dailyLog: [
      {
        no: 61,
        dayLabel: 'Senin',
        dateLabel: '26 Oktober 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan perbaikan pada halaman Detail Peraturan, menghilangkan redundansi data pada tabel perubahan regulasi, serta menyelesaikan pemunculan ringkasan saat kursor diarahkan ke simpul peta relasi grafik.',
      },
      {
        no: 62,
        dayLabel: 'Selasa',
        dateLabel: '27 Oktober 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Memperbaiki perilaku simpul graf relasi serta menuntaskan serangkaian kasus uji QA pada modul Detail Peraturan dan penampil dokumen.',
      },
      {
        no: 63,
        dayLabel: 'Rabu',
        dateLabel: '28 Oktober 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Memperbaiki tampilan kartu tautan kedaluwarsa pada fitur Reset Password, serta merancang migrasi fungsi perhitungan vektor dan kolom embedding pada tabel pasal.',
      },
      {
        no: 64,
        dayLabel: 'Kamis',
        dateLabel: '29 Oktober 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Mengimplementasikan fitur Semantic AI Search mencakup layanan embedding Qwen, analisis maksud pencarian, layanan pencarian semantik, perintah pembangkitan vektor pasal, serta integrasinya pada halaman Pencarian.',
      },
      {
        no: 65,
        dayLabel: 'Jumat',
        dateLabel: '30 Oktober 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan pengujian akurasi hasil pencarian semantik berbasis AI, penyempurnaan logika pemeringkatan dan verifikasi istilah kontekstual, serta perbaikan alur kueri AI Search.',
      },
    ],
    personalHighlights: [
      {
        title: 'Penutupan Temuan QA Detail Peraturan & Graf',
        detail: 'Menghapus duplikasi tabel perubahan, menampilkan ringkasan simpul graf saat disorot, dan menuntaskan empat kasus uji pada penampil dokumen.',
      },
      {
        title: 'Arsitektur Vektor & Pencarian Semantik AI',
        detail: 'Membangun fungsi dot-product PL/pgSQL di PostgreSQL, layanan embedding Qwen, deteksi maksud kueri, dan integrasinya ke pencarian utama.',
      },
      {
        title: 'Kalibrasi Akurasi & Pemeringkatan Hasil AI',
        detail: 'Menguji beragam pertanyaan hukum kontekstual dan menyempurnakan bobot pemeringkatan agar pasal paling relevan muncul di urutan teratas.',
      },
    ],
    teamOverview:
      'Tim juga meluncurkan beberapa fitur penting: verifikasi email akun, API linimasa horizontal peraturan, manajemen bookmark responsif untuk seluler, serta riwayat pencarian terakhir.',
    teamHighlights: [
      {
        title: 'Verifikasi Email & Linimasa Peraturan Horizontal',
        detail: 'Mengaktifkan verifikasi email akun reguler/Google, membangun agregasi linimasa peraturan, serta peningkatan performa cache Redis.',
      },
      {
        title: 'Antarmuka Bookmark Instan & Riwayat Pencarian',
        detail: 'Menghadirkan panel kelola koleksi bookmark yang cepat di perangkat seluler beserta daftar pencarian terbaru.',
      },
    ],
  },
];
