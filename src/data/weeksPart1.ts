import type { WeekEntry } from '../types';

export const WEEKS_MILESTONE_1: WeekEntry[] = [
  {
    week: 1,
    code: 'M01',
    milestoneId: 1,
    spineTitle: 'Onboarding & Stack',
    title: 'Orientasi Interlace Studies Bali & Pembekalan Teknologi',
    subtitle: 'Pengenalan perusahaan, alur kerja Agile, pengembangan produk, hingga Docker',
    dateRange: '3 – 7 Agustus 2026',
    shortDate: '3–7 Agu',
    theme: 'navy',
    spineHeight: 0.9,
    summary:
      'Minggu pertama difokuskan pada orientasi menyeluruh di Interlace Studies Bali. Selain mengenal unit bisnis perusahaan dan metode kerja Agile beserta teknik pemecahan tugas, saya mengikuti pembekalan teknis lintas bidang mulai dari konsep Minimum Viable Product, pengujian kualitas, React dan TypeScript, optimasi basis data, pengambilan data web, dasar machine learning, hingga pengelolaan lingkungan kerja menggunakan Docker.',
    reflection:
      'Pembekalan awal lintas divisi ini membuka wawasan bahwa membangun aplikasi bukan semata menulis kode, melainkan memahami alur bisnis, standar kualitas, dan kesiapan lingkungan server sejak hari pertama.',
    focusAreas: ['Orientasi Perusahaan', 'Alur Kerja Agile', 'React & TypeScript', 'Scraping & Docker'],
    techTags: ['Agile Workflow', 'React & TypeScript', 'Docker', 'Web Scraping', 'QA'],
    stats: { myCommits: 0, teamCommits: 0, ocrCommits: 0 },
    dailyLog: [
      {
        no: 1,
        dayLabel: 'Senin',
        dateLabel: '03 Agustus 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Mengikuti kegiatan onboarding dan pengenalan umum mengenai Interlace Studies Bali, digital marketing, call center, IT Australia & Genuine Solutions, serta pengenalan project management dan Agile workflow.',
      },
      {
        no: 2,
        dayLabel: 'Selasa',
        dateLabel: '04 Agustus 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Mempelajari proses pengembangan produk, konsep Minimum Viable Product (MVP), alur kerja CRM dan QA, serta pengenalan React dan TypeScript sebagai bagian dari teknologi pengembangan aplikasi.',
      },
      {
        no: 3,
        dayLabel: 'Rabu',
        dateLabel: '05 Agustus 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Mempelajari admission dashboard, optimasi query, technical brief, praktik terbaik UI slicing, serta pengenalan otomasi AI dalam mendukung proses pengembangan produk.',
      },
      {
        no: 4,
        dayLabel: 'Kamis',
        dateLabel: '06 Agustus 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Mengikuti pengenalan teknik web scraping dan data collection, migration dashboard, konsep dasar machine learning, serta pengenalan DevOps dan penggunaan Docker dalam pengelolaan lingkungan aplikasi.',
      },
      {
        no: 5,
        dayLabel: 'Jumat',
        dateLabel: '07 Agustus 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Mempelajari sistem pengelolaan proyek, pemecahan tugas (task splitting), internship roadmap, serta mengikuti sesi berbagi pengalaman mengenai strategi menghadapi tantangan pengembangan proyek.',
      },
    ],
    personalHighlights: [
      {
        title: 'Pemahaman Budaya & Standar Kerja',
        detail: 'Mempelajari alur manajemen proyek Agile, cara memecah fitur menjadi tugas terukur, dan kolaborasi antar-peran.',
      },
      {
        title: 'Pembekalan Teknis Menyeluruh',
        detail: 'Menyerap dasar React/TypeScript, optimasi query basis data, praktik antarmuka, web scraping, hingga kontainerisasi Docker.',
      },
    ],
    teamOverview:
      'Pada tahap orientasi awal ini, seluruh peserta magang mengikuti rangkaian sesi pelatihan bersama mentor dan tim teknis Interlace Studies Bali sebelum dibagi ke dalam proyek inti.',
    teamHighlights: [
      {
        title: 'Penyelarasan Peta Jalan Magang',
        detail: 'Seluruh peserta dan mentor menyepakati target belajar serta metode evaluasi berkala selama periode magang.',
      },
    ],
  },
  {
    week: 2,
    code: 'M02',
    milestoneId: 1,
    spineTitle: 'Kickoff & Scraping',
    title: 'Inisiasi LawGates & Eksperimen Pengambilan Data Portal Hukum',
    subtitle: 'Rapat pembuka proyek, pemetaan portal JDIH, dan uji coba ekstraksi metadata regulasi',
    dateRange: '10 – 14 Agustus 2026',
    shortDate: '10–14 Agu',
    theme: 'slate',
    spineHeight: 0.93,
    summary:
      'Proyek LawGates resmi dimulai melalui rapat inisiasi tim untuk merumuskan visi platform, ruang lingkup fitur, serta target pengembangan aplikasi web. Sepanjang pekan, saya mengeksplorasi portal resmi peraturan perundang-undangan Indonesia seperti JDIH dan peraturan.go.id untuk memetakan struktur metadata dan perbedaan format antarjenis regulasi, lalu melakukan eksperimen awal skrip pengambilan data.',
    reflection:
      'Meneliti langsung portal hukum pemerintah menunjukkan bahwa format dokumen regulasi Indonesia sangat beragam antar instansi, sehingga pemahaman struktur data di awal sangat menentukan keberhasilan tahap pembangunan sistem.',
    focusAreas: ['Inisiasi LawGates', 'Eksplorasi JDIH', 'Pemetaan Metadata', 'Eksperimen Pengambilan Data'],
    techTags: ['Web Scraping', 'Metadata Regulasi', 'Portal JDIH', 'Python'],
    stats: { myCommits: 0, teamCommits: 0, ocrCommits: 0 },
    dailyLog: [
      {
        no: 6,
        dayLabel: 'Senin',
        dateLabel: '10 Agustus 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Memulai proyek LawGates melalui rapat inisiasi bersama tim untuk membahas konsep platform, ruang lingkup fitur, serta target pengembangan aplikasi web ke depan.',
      },
      {
        no: 7,
        dayLabel: 'Selasa',
        dateLabel: '11 Agustus 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan eksplorasi berbagai portal resmi peraturan perundang-undangan Indonesia (seperti JDIH dan peraturan.go.id) untuk mengidentifikasi struktur metadata, format dokumen, dan fitur rujukan bagi LawGates.',
      },
      {
        no: 8,
        dayLabel: 'Rabu',
        dateLabel: '12 Agustus 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melanjutkan eksplorasi mendalam terhadap struktur berkas peraturan perundang-undangan serta memetakan perbedaan format antarjenis regulasi di portal resmi pemerintah.',
      },
      {
        no: 9,
        dayLabel: 'Kamis',
        dateLabel: '13 Agustus 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan eksperimen awal pengambilan data (web scraping) terhadap sampel dokumen peraturan perundang-undangan dari portal resmi pemerintah.',
      },
      {
        no: 10,
        dayLabel: 'Jumat',
        dateLabel: '14 Agustus 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melanjutkan pengujian dan penyempurnaan skrip pengambilan data peraturan serta mengevaluasi kelengkapan atribut metadata yang berhasil diekstraksi.',
      },
    ],
    personalHighlights: [
      {
        title: 'Pemetaan Sumber Regulasi Nasional',
        detail: 'Menginventarisasi atribut metadata, nomor peraturan, status keberlakuan, dan tautan dokumen pada portal JDIH serta peraturan.go.id.',
      },
      {
        title: 'Prototipe Skrip Pengambilan Data',
        detail: 'Membangun dan menyempurnakan skrip eksperimen pengambilan data sekaligus mengevaluasi kelengkapan hasil ekstraksinya.',
      },
    ],
    teamOverview:
      'Tim bersama-sama merumuskan konsep produk LawGates, mengidentifikasi sumber data hukum resmi pemerintah, dan menguji kelayakan teknis pengumpulan dokumen peraturan secara terotomasi.',
    teamHighlights: [
      {
        title: 'Kesepakatan Konsep Produk LawGates',
        detail: 'Menetapkan arah awal LawGates sebagai platform terpadu untuk pencarian, pembacaan, dan penelusuran keterkaitan peraturan Indonesia.',
      },
    ],
  },
  {
    week: 3,
    code: 'M03',
    milestoneId: 1,
    spineTitle: 'Riset OCR & Alur',
    title: 'Riset Teknologi OCR Dokumen Pindaian & Alur Pengolahan Data',
    subtitle: 'Menghadapi pembatasan situs sumber, uji akurasi pembacaan pasal, dan diagram alur',
    dateRange: '17 – 21 Agustus 2026',
    shortDate: '17–21 Agu',
    theme: 'petrol',
    spineHeight: 0.89,
    summary:
      'Setelah libur Hari Kemerdekaan, kegiatan berlanjut pada evaluasi kendala nyata pengambilan data seperti struktur halaman yang tidak seragam dan pembatasan akses dari situs sumber. Atas arahan Project Manager, saya melakukan riset serta uji coba teknologi Optical Character Recognition (OCR) untuk membaca berkas PDF peraturan hasil pindaian, lalu merancang diagram alur pengolahan data dan navigasi sistem.',
    reflection:
      'Banyak dokumen peraturan lama hanya tersedia sebagai gambar hasil pindaian. Pengujian OCR pada contoh pasal menyadarkan tim bahwa sistem kelak memerlukan mekanisme koreksi hasil impor oleh admin.',
    focusAreas: ['Kendala Pengambilan Data', 'Riset OCR PDF', 'Evaluasi Struktur Pasal', 'Diagram Alur Sistem'],
    techTags: ['OCR', 'Ekstraksi PDF', 'Diagram Alur', 'Analisis Data Hukum'],
    stats: { myCommits: 0, teamCommits: 0, ocrCommits: 0 },
    dailyLog: [
      {
        no: 11,
        dayLabel: 'Senin',
        dateLabel: '17 Agustus 2026',
        hours: 'LIBUR',
        status: 'libur',
        activity: 'Hari Kemerdekaan Republik Indonesia.',
      },
      {
        no: 12,
        dayLabel: 'Selasa',
        dateLabel: '18 Agustus 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melanjutkan proses pengambilan data regulasi serta mengamati kendala teknis seperti variasi struktur HTML dan pembatasan akses (rate limiting) pada situs sumber.',
      },
      {
        no: 13,
        dayLabel: 'Rabu',
        dateLabel: '19 Agustus 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan riset teknologi Optical Character Recognition (OCR) atas arahan Project Manager untuk mengekstraksi teks dari dokumen hukum berformat PDF hasil pindaian.',
      },
      {
        no: 14,
        dayLabel: 'Kamis',
        dateLabel: '20 Agustus 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan uji coba ekstraksi teks menggunakan pustaka OCR pada sampel berkas PDF peraturan perundang-undangan untuk mengevaluasi tingkat akurasi pembacaan struktur pasal.',
      },
      {
        no: 15,
        dayLabel: 'Jumat',
        dateLabel: '21 Agustus 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Menyusun rancangan diagram alur (flowchart) sederhana mengenai alur pengolahan data dan navigasi sistem berdasarkan hasil eksplorasi portal hukum.',
      },
    ],
    personalHighlights: [
      {
        title: 'Evaluasi Akurasi OCR pada Pasal Hukum',
        detail: 'Menguji pustaka OCR terhadap berkas PDF hasil pindaian untuk melihat ketepatan pembacaan bab, pasal, dan ayat.',
      },
      {
        title: 'Perancangan Diagram Alur Data',
        detail: 'Menyusun alur perjalanan dokumen mulai dari pengambilan sumber hingga siap ditelusuri di aplikasi.',
      },
    ],
    teamOverview:
      'Tim mengevaluasi pembagian antara jalur pengambilan data langsung dan jalur pengolahan OCR PDF. Temuan minggu ini menjadi dasar pembentukan jalur pengolahan data OCR terpisah di bulan berikutnya.',
    teamHighlights: [
      {
        title: 'Pemetaan Kendala Teknis Sumber Data',
        detail: 'Mengidentifikasi pola pembatasan akses dan dokumen pindaian yang kelak ditangani oleh tim pengolahan data.',
      },
    ],
  },
  {
    week: 4,
    code: 'M04',
    milestoneId: 1,
    spineTitle: 'UML & Peran Backend',
    title: 'Penugasan Resmi Divisi Backend, Diagram UML & Prioritas Fitur',
    subtitle: 'Serah terima modul backend LawGates serta perumusan solusi dari riset pengguna',
    dateRange: '24 – 28 Agustus 2026',
    shortDate: '24–28 Agu',
    theme: 'indigo',
    spineHeight: 0.91,
    summary:
      'Minggu transisi penting dari tahap eksplorasi menuju perancangan sistem secara resmi. Dimulai dari analisis penyebab galat ekstraksi pada berbagai jenis peraturan, saya menerima serah terima tanggung jawab modul backend serta penugasan resmi di divisi pengembangan LawGates, menyusun diagram UML sistem, dan mengelompokkan prioritas fitur berdasarkan hasil riset pengguna.',
    reflection:
      'Pembagian tanggung jawab yang jelas membantu saya memusatkan perhatian pada perancangan sisi server yang rapi dan siap menghadapi kompleksitas dokumen hukum Indonesia.',
    focusAreas: ['Analisis Galat Ekstraksi', 'Tanggung Jawab Backend', 'Diagram UML', 'Prioritas Fitur'],
    techTags: ['Diagram UML', 'Perancangan Sistem', 'Arsitektur Backend', 'Riset Pengguna'],
    stats: { myCommits: 0, teamCommits: 0, ocrCommits: 0 },
    dailyLog: [
      {
        no: 16,
        dayLabel: 'Senin',
        dateLabel: '24 Agustus 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Menganalisis variasi jenis-jenis peraturan perundang-undangan untuk mengidentifikasi penyebab galat (error) pada hasil ekstraksi dan penarikan data.',
      },
      {
        no: 17,
        dayLabel: 'Selasa',
        dateLabel: '25 Agustus 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan pembagian dan serah terima tanggung jawab modul backend pada tim pengembang LawGates serta menyepakati target pengerjaan awal.',
      },
      {
        no: 18,
        dayLabel: 'Rabu',
        dateLabel: '26 Agustus 2026',
        hours: 'IJIN',
        status: 'ijin',
        activity: 'Berhalangan hadir ke tempat magang dikarenakan kondisi kesehatan yang kurang baik.',
      },
      {
        no: 19,
        dayLabel: 'Kamis',
        dateLabel: '27 Agustus 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Menerima penugasan resmi pada divisi pengembangan LawGates untuk membangun platform regulasi hukum berbasis AI, meninjau cakupan data peraturan Indonesia, serta menyusun diagram UML sistem LawGates.',
      },
      {
        no: 20,
        dayLabel: 'Jumat',
        dateLabel: '28 Agustus 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan pengelompokan dan penentuan prioritas fitur berdasarkan kebutuhan pengguna serta membahas fitur solusi atas permasalahan utama hasil user research.',
      },
    ],
    personalHighlights: [
      {
        title: 'Serah Terima Modul Backend LawGates',
        detail: 'Resmi mengemban tanggung jawab pengembangan sisi server sekaligus menyepakati target awal pengerjaan bersama tim.',
      },
      {
        title: 'Penyusunan Diagram UML & Prioritas Fitur',
        detail: 'Memodelkan alur aktor serta kebutuhan fitur utama hasil riset pengguna agar pembangunan aplikasi terarah.',
      },
    ],
    teamOverview:
      'Tim resmi membagi jalur kerja antara pengembangan backend, perancangan antarmuka, dan pengolahan data OCR, serta menyusun daftar prioritas fitur sebagai acuan tahap pembangunan awal di September.',
    teamHighlights: [
      {
        title: 'Pembentukan Struktur Tim Pengembang',
        detail: 'Menyelaraskan pembagian peran lintas divisi dan menyepakati fitur prioritas tahap pertama.',
      },
    ],
  },
  {
    week: 5,
    code: 'M05',
    milestoneId: 1,
    spineTitle: 'PostgreSQL & Init',
    title: 'Perancangan Basis Data 7 Hierarki Regulasi & Awal Pembangunan',
    subtitle: 'Pemodelan PostgreSQL, pemilihan arsitektur Laravel–React, dan inisialisasi kode proyek',
    dateRange: '31 Agustus – 4 September 2026',
    shortDate: '31 Agu–4 Sep',
    theme: 'oxford',
    spineHeight: 0.95,
    summary:
      'Pekan peralihan dari rancangan ke pembangunan kode nyata. Setelah memetakan kebutuhan fungsional sisi publik dan administrator, saya menginisialisasi basis data PostgreSQL yang mampu menampung 7 tingkatan hierarki peraturan Indonesia (UUD, TAP MPR, UU, PP, Perpres, Perda Provinsi, hingga Perda Kabupaten/Kota), berdiskusi strategi penyimpanan volume data besar, serta mulai bergabung dalam kode proyek utama.',
    reflection:
      'Volume peraturan Indonesia sangat besar dengan struktur pasal bertingkat. Merancang fondasi basis data yang tepat di minggu ini mencegah perubahan struktur besar di tengah jalan.',
    focusAreas: ['Analisis Kebutuhan', 'Skema PostgreSQL', '7 Hierarki Regulasi', 'Inisialisasi Proyek'],
    techTags: ['PostgreSQL', 'Laravel', 'React', 'Pemodelan Basis Data'],
    stats: { myCommits: 1, teamCommits: 9, ocrCommits: 0 },
    dailyLog: [
      {
        no: 21,
        dayLabel: 'Senin',
        dateLabel: '31 Agustus 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan analisis kebutuhan sistem secara rinci dengan memetakan daftar fitur fungsional yang diperlukan pada sisi pengguna publik maupun administrator.',
      },
      {
        no: 22,
        dayLabel: 'Selasa',
        dateLabel: '01 September 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Menyusun rancangan skema basis data serta mengeksplorasi arsitektur dan perangkat pengembangan (tech stack) yang optimal untuk proyek LawGates.',
      },
      {
        no: 23,
        dayLabel: 'Rabu',
        dateLabel: '02 September 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan inisialisasi awal basis data PostgreSQL dan merancang tabel serta kolom untuk mengakomodasi 7 tingkatan hierarki peraturan Indonesia (UUD, TAP MPR, UU, PP, Perpres, Perda Provinsi, dan Perda Kabupaten/Kota).',
      },
      {
        no: 24,
        dayLabel: 'Kamis',
        dateLabel: '03 September 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Berkoordinasi dan berdiskusi intensif bersama tim terkait volume data peraturan yang besar dan kompleksitas struktur dokumen untuk menentukan strategi pemodelan serta penyimpanan data yang tepat.',
      },
      {
        no: 25,
        dayLabel: 'Jumat',
        dateLabel: '04 September 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Membantu evaluasi pengambilan data berbasis BeautifulSoup dan OCR, mengidentifikasi kendala akurasi teks serta pemblokiran situs sumber, melakukan inisialisasi repositori proyek, dan mengikuti rapat mingguan.',
      },
    ],
    personalHighlights: [
      {
        title: 'Inisialisasi Skema PostgreSQL 7 Hierarki Hukum',
        detail: 'Merancang tabel dan atribut untuk mengakomodasi seluruh tingkatan regulasi Indonesia dari UUD hingga Perda Kabupaten/Kota.',
      },
      {
        title: 'Kontribusi Awal pada Proyek Web LawGates',
        detail: 'Menyiapkan lingkungan pengembangan lokal, menyelaraskan struktur proyek, dan mengevaluasi akurasi pengambilan data bersama tim.',
      },
    ],
    teamOverview:
      'Rekan tim menyiapkan fondasi aplikasi web utama menggunakan kerangka Laravel dan React, lengkap dengan dokumentasi gambaran umum proyek serta standar kolaborasi pengembangan.',
    teamHighlights: [
      {
        title: 'Penyiapan Kerangka Laravel & React',
        detail: 'Menyiapkan struktur aplikasi dasar, paket antarmuka awal, serta konfigurasi pengembangan bersama.',
      },
      {
        title: 'Dokumentasi Gambaran Proyek LawGates',
        detail: 'Menyusun panduan proyek dan standar alur kerja agar seluruh anggota tim dapat langsung berkolaborasi.',
      },
    ],
  },
  {
    week: 6,
    code: 'M06',
    milestoneId: 1,
    spineTitle: 'API, Auth & MinIO',
    title: 'Layanan Pencarian, Autentikasi Admin, API Detail & Awal MinIO',
    subtitle: 'Pembangunan layanan backend inti berjalan paralel dengan perancangan halaman depan',
    dateRange: '7 – 11 September 2026',
    shortDate: '7–11 Sep',
    theme: 'prussian',
    spineHeight: 0.97,
    summary:
      'Pekan pembangunan backend inti pertama dengan ritme kolaborasi yang mulai padat. Saya membenahi konfigurasi PostgreSQL, migrasi tabel perubahan pasal, dan data awal; membangun layanan pencarian regulasi, sistem masuk beserta penetapan hak akses administrator, serta layanan API rincian peraturan dan relasi tabelnya. Di akhir pekan, konfigurasi awal penyimpanan berkas MinIO disiapkan sambil memetakan hasil wawancara dengan mahasiswa hukum.',
    reflection:
      'Mewawancarai langsung mahasiswa hukum di tengah proses pengembangan membuat desain API pencarian dan detail peraturan jauh lebih relevan dengan cara praktisi hukum mencari regulasi di dunia nyata.',
    focusAreas: ['Basis Data & Migrasi', 'Layanan Pencarian', 'Autentikasi & Hak Akses', 'API Detail & MinIO'],
    techTags: ['Laravel', 'PostgreSQL', 'REST API', 'MinIO Object Storage', 'Autentikasi'],
    stats: { myCommits: 11, teamCommits: 46, ocrCommits: 0 },
    dailyLog: [
      {
        no: 26,
        dayLabel: 'Senin',
        dateLabel: '07 September 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Menyusun diagram alur (flowchart) fitur inti untuk sisi pengguna publik dan administrator sebagai acuan implementasi alur backend.',
      },
      {
        no: 27,
        dayLabel: 'Selasa',
        dateLabel: '08 September 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Memperbaiki konfigurasi PostgreSQL, migrasi tabel pasal perubahan, dan pengisian data awal, serta melakukan riset bersama tim mengenai penggunaan Object Storage untuk menyimpan berkas PDF regulasi secara skalabel.',
      },
      {
        no: 28,
        dayLabel: 'Rabu',
        dateLabel: '09 September 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Mengembangkan dan memperbaiki layanan pencarian regulasi, membangun modul autentikasi masuk beserta penetapan hak akses administrator, serta mengonfigurasi lingkungan kerja pengembangan baru.',
      },
      {
        no: 29,
        dayLabel: 'Kamis',
        dateLabel: '10 September 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Membangun layanan API pengambilan rincian peraturan, memperbaiki relasi antar-tabel basis data, serta melakukan eksplorasi fitur lanjutan melalui wawancara singkat bersama mahasiswa hukum mengenai kendala pencarian regulasi.',
      },
      {
        no: 30,
        dayLabel: 'Jumat',
        dateLabel: '11 September 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan pembaruan struktur basis data, memulai konfigurasi awal layanan penyimpanan objek MinIO, serta memetakan hasil wawancara pengguna ke dalam daftar kebutuhan fitur.',
      },
    ],
    personalHighlights: [
      {
        title: 'Pembenahan PostgreSQL, Migrasi & Data Awal',
        detail: 'Memastikan struktur tabel pasal perubahan dan pengisian data contoh berjalan konsisten untuk seluruh tim.',
      },
      {
        title: 'Layanan Pencarian & Autentikasi Administrator',
        detail: 'Membangun kontroler pencarian regulasi serta alur masuk sistem dengan pembagian hak akses administrator.',
      },
      {
        title: 'Layanan Detail Peraturan & Riset Penyimpanan PDF',
        detail: 'Menyediakan API detail peraturan beserta relasi tabelnya dan memulai penyiapan penyimpanan objek MinIO.',
      },
    ],
    teamOverview:
      'Berjalan paralel dengan layanan backend, tim antarmuka mulai membangun tampilan halaman utama LawGates beserta standar warna desain dan tata letak awal panel administrator, sementara koordinator tim meninjau penggabungan seluruh modul perdana.',
    teamHighlights: [
      {
        title: 'Pembangunan Antarmuka Halaman Depan',
        detail: 'Membangun bagian utama halaman depan, kolom pencarian, ringkasan statistik, daftar peraturan terbaru, dan kartu hierarki regulasi.',
      },
      {
        title: 'Tata Letak Awal Panel Administrator',
        detail: 'Menyiapkan struktur navigasi admin, komponen modal, serta halaman awal pengelolaan dan impor dokumen hukum.',
      },
    ],
  },
];
