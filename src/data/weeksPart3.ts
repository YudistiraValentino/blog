import type { WeekEntry } from '../types';

export const WEEKS_MILESTONE_3: WeekEntry[] = [
  {
    week: 14,
    code: 'M14',
    milestoneId: 3,
    spineTitle: 'Kurasi OCR & Auto-Save',
    title: 'Penggabungan AI Search & Peningkatan Kurasi Impor OCR Admin',
    subtitle: 'Perbaikan struktur batang tubuh, pencegahan duplikasi draf, auto-save, dan pemulihan sesi',
    dateRange: '2 – 6 November 2026',
    shortDate: '2–6 Nov',
    theme: 'burgundy',
    spineHeight: 0.94,
    summary:
      'Memasuki Milestone III, fitur Pencarian Semantik AI resmi digabungkan ke jalur utama. Fokus saya pekan ini tertuju pada ketangguhan alat kerja administrator saat mengurasi hasil impor OCR: membenahi pemetaan struktur batang tubuh peraturan, mencegah duplikasi draf, serta menghadirkan penyimpanan otomatis saat halaman dimuat ulang, modal pemulihan sesi tertunda, dan perbaikan tampilan kurasi di perangkat seluler.',
    reflection:
      'Fitur seperti auto-save dan pemulihan sesi tampak sederhana, tetapi sangat krusial bagi admin yang mengoreksi dokumen ratusan pasal — kenyamanan alat internal berdampak langsung pada kualitas data publik.',
    focusAreas: ['Penggabungan AI Search', 'Struktur Batang Tubuh', 'Auto-Save & Pemulihan Sesi', 'UX Kurasi Seluler'],
    techTags: ['React', 'Laravel', 'Auto-Save UX', 'MinIO', 'Kurasi OCR'],
    stats: { myCommits: 13, teamCommits: 60, ocrCommits: 5 },
    dailyLog: [
      {
        no: 66,
        dayLabel: 'Senin',
        dateLabel: '02 November 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan sinkronisasi dan penggabungan fitur Semantic Search dengan cabang utama pengembangan, serta menganalisis kendala struktur hierarki dokumen hasil impor OCR.',
      },
      {
        no: 67,
        dayLabel: 'Selasa',
        dateLabel: '03 November 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Memperbaiki pemetaan struktur batang tubuh dokumen hukum, menstabilkan akses berkas MinIO, serta memperbaiki kendala duplikasi draf pada modul admin.',
      },
      {
        no: 68,
        dayLabel: 'Rabu',
        dateLabel: '04 November 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Merancang peningkatan keandalan antarmuka kurasi impor OCR admin, mencakup mekanisme penyimpanan draf otomatis (auto-save) dan pemulihan sesi impor dokumen yang tertunda.',
      },
      {
        no: 69,
        dayLabel: 'Kamis',
        dateLabel: '05 November 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Mengimplementasikan penyempurnaan modul kurasi impor admin: penambahan modal pemulihan sesi, fitur auto-save saat halaman dimuat ulang, pengguliran otomatis ke pasal baru pada perangkat seluler, perbaikan posisi pemilih tanggal, dan tata letak kartu daftar verifikasi.',
      },
      {
        no: 70,
        dayLabel: 'Jumat',
        dateLabel: '06 November 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan pengujian fungsional antarmuka kurasi impor OCR pada perangkat desktop dan seluler, serta menyusun rancangan integrasi backend modul Kontribusi Pengguna.',
      },
    ],
    personalHighlights: [
      {
        title: 'Pembenahan Struktur Batang Tubuh & Duplikasi Draf',
        detail: 'Memastikan hierarki bab dan pasal hasil impor OCR terbaca akurat tanpa menciptakan draf ganda di panel admin.',
      },
      {
        title: 'Penyimpanan Otomatis & Pemulihan Sesi Kurasi',
        detail: 'Menghadirkan auto-save saat halaman ter-refresh dan dialog pemulihan sesi agar koreksi panjang administrator tidak hilang.',
      },
      {
        title: 'Penyempurnaan Kurasi pada Perangkat Seluler',
        detail: 'Memperbaiki pengguliran otomatis ke pasal baru, posisi kalender pemilih tanggal, dan kerapian kartu daftar verifikasi.',
      },
    ],
    teamOverview:
      'Tim mulai merintis tampilan tabel keuangan Perda (APBD) beserta penampil PDF berbasis kanvas, alur tinjauan koreksi publik, serta pengarahan otomatis antara pencarian nama daerah dan topik hukum.',
    teamHighlights: [
      {
        title: 'Fondasi Tabel Keuangan APBD & Penampil PDF Kanvas',
        detail: 'Menambahkan struktur tabel standar Perda, perhitungan ringkas APBD, serta perender PDF interaktif baru.',
      },
      {
        title: 'Penghalusan Pencarian & Alur Koreksi Publik',
        detail: 'Mengarahkan kueri nama wilayah ke pencarian kata kunci dan topik hukum ke pencarian semantik AI, serta merapikan panel admin.',
      },
    ],
    ocrNote:
      'Tim data merilis pembaruan besar pada sistem OCR: ekstraksi semantik tabel kuantitatif untuk APBD, PDRD, dan BUMD, pengenalan relasi regulasi daerah, serta deteksi halaman lampiran secara presisi.',
  },
  {
    week: 15,
    code: 'M15',
    milestoneId: 3,
    spineTitle: 'Kontribusi & Security',
    title: 'Modul Kontribusi Pengguna, Audit Keamanan & Pengujian Otomatis',
    subtitle: 'Integrasi kontribusi publik, penutupan celah keamanan registrasi, dan awal perbandingan Perda',
    dateRange: '9 – 13 November 2026',
    shortDate: '9–13 Nov',
    theme: 'oxblood',
    spineHeight: 0.96,
    summary:
      'Pekan yang memadukan fitur kolaboratif, penguatan keamanan, dan pengujian perangkat lunak. Saya mengembangkan integrasi modul Kontribusi Pengguna agar masyarakat dapat mengusulkan dokumen hukum, memperbaiki pemuatan daftar dan detail Dokumen Hukum admin, menutup temuan audit keamanan pada endpoint pemeriksaan email dan telepon dengan pembatasan laju permintaan, serta memulai pengembangan perbandingan tabel Peraturan Daerah.',
    reflection:
      'Menutup temuan audit keamanan memberikan pelajaran nyata tentang perlindungan privasi akun: respons layanan publik yang terlalu rinci ternyata dapat disalahgunakan untuk menebak akun terdaftar jika tidak dibatasi dan disamarkan.',
    focusAreas: ['Modul Kontribusi Pengguna', 'Penutupan Audit Keamanan', 'Pemuatan Dokumen Admin', 'Awal Perbandingan Perda'],
    techTags: ['Keamanan Aplikasi', 'Rate Limiting', 'Laravel', 'Vitest', 'Pengujian Otomatis'],
    stats: { myCommits: 16, teamCommits: 37, ocrCommits: 8 },
    dailyLog: [
      {
        no: 71,
        dayLabel: 'Senin',
        dateLabel: '09 November 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Mengembangkan dan mengintegrasikan modul Kontribusi Pengguna mencakup layanan kontribusi publik, kontribusi dokumen pengguna, dan moderasi kiriman dokumen administrator.',
      },
      {
        no: 72,
        dayLabel: 'Selasa',
        dateLabel: '10 November 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan sinkronisasi jalur pengembangan ingesti OCR terkendali serta menelusuri kendala pemuatan halaman daftar dan detail Dokumen Hukum admin.',
      },
      {
        no: 73,
        dayLabel: 'Rabu',
        dateLabel: '11 November 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Memperbaiki pemuatan daftar dan detail Dokumen Hukum admin, serta menutup temuan Security Audit pada endpoint cek email dan nomor telepon registrasi dengan pembatasan request, pencegahan kebocoran status akun terdaftar, dan pengujian keamanan otomatis.',
      },
      {
        no: 74,
        dayLabel: 'Kamis',
        dateLabel: '12 November 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Menginisiasi kerangka pengujian otomatis frontend menggunakan Vitest, menyusun unit tests untuk komponen dan hooks utama, serta memperbarui versi Node.js pada alur integrasi otomatis.',
      },
      {
        no: 75,
        dayLabel: 'Jumat',
        dateLabel: '13 November 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Memulai pengembangan fitur perbandingan tabel peraturan daerah serta menyelaraskan struktur respons API perbandingan.',
      },
    ],
    personalHighlights: [
      {
        title: 'Integrasi Modul Kontribusi Pengguna',
        detail: 'Membangun layanan pengiriman usulan dokumen hukum dari pengguna publik beserta dasbor pemantauan dan moderasinya di sisi admin.',
      },
      {
        title: 'Penutupan Celah Audit Keamanan Registrasi',
        detail: 'Menerapkan pembatasan frekuensi permintaan dan mencegah kebocoran informasi status email/telepon terdaftar disertai pengujian keamanan.',
      },
      {
        title: 'Stabilitas Dokumen Admin & Awal Perbandingan Perda',
        detail: 'Mengatasi kendala pemuatan halaman Dokumen Hukum admin serta merintis layanan perbandingan tabel Peraturan Daerah.',
      },
    ],
    teamOverview:
      'Seluruh lini tim berkembang serempak: tabel keuangan Perda (APBD, PDRD, BUMD, dan RPJMD) dimodularisasi, tim pengujian melengkapi suite uji komponen Vitest, dan tim DevOps menyiapkan alur deployment Docker & Ansible.',
    teamHighlights: [
      {
        title: 'Perluasan Modul Tabel Keuangan Daerah & RPJMD',
        detail: 'Memisahkan komponen tabel APBD, PDRD, BUMD, dan menyempurnakan penyunting tabel RPJMD di panel admin.',
      },
      {
        title: 'Pengujian Otomatis Frontend & Otomasi Deployment',
        detail: 'Menambahkan cakupan uji unit komponen antarmuka sekaligus menyiapkan alur kerja Docker dan otomasi server.',
      },
    ],
    ocrNote:
      'Pekan rilis besar pada sistem scraping dan OCR: finalisasi 4 standar tabel kuantitatif daerah, penggabungan PDF multi-bagian, skrip audit kualitas, serta dukungan deteksi otomatis GPU CUDA dan fallback CPU untuk PaddleOCR.',
  },
  {
    week: 16,
    code: 'M16',
    milestoneId: 3,
    spineTitle: 'Tabel Perda & Staging',
    title: 'Perbandingan Tabel Perda/RPJMD, Anggaran vs Pasal & Fix Staging',
    subtitle: 'Menyelaraskan logika perbandingan anggaran, notifikasi, serta penelusuran masalah staging',
    dateRange: '16 – 20 November 2026',
    shortDate: '16–20 Nov',
    theme: 'mahogany',
    spineHeight: 0.97,
    summary:
      'Melanjutkan dukungan data kuantitatif daerah, saya menyempurnakan tampilan tabel dan penyaringan perbandingan, struktur tautan, pemformatan teks RPJMD, memperbaiki perilaku notifikasi toast, serta membangun logika perbandingan anggaran terhadap pasal lengkap dengan perbaikan navigasi kategori. Di paruh akhir pekan, dilakukan penelusuran dan perbaikan masalah lingkungan staging saat data kontribusi pengguna tidak tampil di panel admin.',
    reflection:
      'Menangani kendala langsung di server staging melatih ketelitian memisahkan konfigurasi lingkungan dengan kode sumber agar alur data dari pengguna publik ke admin berjalan mulus di server produksi.',
    focusAreas: ['Tabel Perda & RPJMD', 'Perbandingan Anggaran vs Pasal', 'Notifikasi & Navigasi', 'Perbaikan Lingkungan Staging'],
    techTags: ['Perbandingan Regulasi', 'APBD & RPJMD', 'Staging Debug', 'React', 'Laravel'],
    stats: { myCommits: 19, teamCommits: 95, ocrCommits: 0 },
    dailyLog: [
      {
        no: 76,
        dayLabel: 'Senin',
        dateLabel: '16 November 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Memperbaiki tampilan tabel dan filter perbandingan, penyesuaian struktur URL dan pemformatan teks RPJMD, serta berpartisipasi dalam peninjauan kode pembaruan tabel Perda.',
      },
      {
        no: 77,
        dayLabel: 'Selasa',
        dateLabel: '17 November 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Memperbaiki perilaku komponen notifikasi toast aplikasi, serta meninjau pembaruan antarmuka tabel Perda dan pratinjau PDF seluler.',
      },
      {
        no: 78,
        dayLabel: 'Rabu',
        dateLabel: '18 November 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Mengimplementasikan logika perbandingan anggaran terhadap pasal pada modul perbandingan, memperbaiki navigasi breadcrumb kategori, serta menelusuri kendala unggah pengguna di lingkungan staging.',
      },
      {
        no: 79,
        dayLabel: 'Kamis',
        dateLabel: '19 November 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Memperbaiki bug data kontribusi pengguna yang tidak tampil pada panel admin di lingkungan staging serta menghapus berkas konfigurasi yang tertulis tetap dari repositori.',
      },
      {
        no: 80,
        dayLabel: 'Jumat',
        dateLabel: '20 November 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan evaluasi stabilitas aplikasi lintas modul serta berkoordinasi dalam peninjauan perbaikan antarmuka sistem, panel admin, dan pratinjau PDF seluler.',
      },
    ],
    personalHighlights: [
      {
        title: 'Logika Perbandingan Anggaran terhadap Pasal',
        detail: 'Membangun mekanisme perbandingan data anggaran daerah dengan isi pasal peraturan beserta penyempurnaan filter dan format teks RPJMD.',
      },
      {
        title: 'Perbaikan Notifikasi & Navigasi Kategori',
        detail: 'Menstabilkan tampilan pesan notifikasi toast dan memastikan alur tautan breadcrumb kategori berjalan akurat.',
      },
      {
        title: 'Penyelesaian Kendala Unggah di Server Staging',
        detail: 'Melacak penyebab kiriman kontribusi pengguna tidak tampil di admin staging sekaligus membersihkan konfigurasi hardcoded.',
      },
    ],
    teamOverview:
      'Pekan yang sangat produktif bagi tim: tim antarmuka merombak pengalaman membaca PDF di layar seluler dengan dukungan zoom cubit dan layar penuh, sementara penyunting tabel Perda di admin semakin disempurnakan.',
    teamHighlights: [
      {
        title: 'Pratinjau PDF Seluler Interaktif',
        detail: 'Menghadirkan fitur perbesar cubit, geser dua arah, dan mode layar penuh yang nyaman pada perangkat seluler.',
      },
      {
        title: 'Penyempurnaan Penyunting Tabel Daerah',
        detail: 'Menyatukan tampilan baris penyunting APBD, PDRD, dan RPJMD serta memperketat validasi masukan angka.',
      },
    ],
  },
  {
    week: 17,
    code: 'M17',
    milestoneId: 3,
    spineTitle: 'Guest Access & Tier',
    title: 'Akses Pengguna Tamu, Pembatasan Paket Langganan & PDF Viewer',
    subtitle: 'Pekan tersibuk seluruh proyek dalam mempersiapkan model langganan dan akses publik',
    dateRange: '23 – 27 November 2026',
    shortDate: '23–27 Nov',
    theme: 'plum',
    spineHeight: 1.0,
    summary:
      'Pekan dengan aktivitas pengembangan terpadat sepanjang masa magang. Saya memperbaiki jalur navigasi regulasi, modal koleksi bookmark, menyempurnakan komponen penampil PDF dan kebersihan standar kode, lalu membangun fitur akses pengguna tamu (Guest Access) beserta pengaturan batasan paket langganan, dilengkapi perapian tipe data TypeScript dan pengamanan pengalihan pengguna tamu ke halaman masuk atau langganan.',
    reflection:
      'Membuka akses terbatas bagi pengunjung tanpa akun sambil menjaga batasan fitur berbayar menuntut penanganan null-safety yang disiplin di sisi server maupun antarmuka TypeScript.',
    focusAreas: ['Akses Pengguna Tamu', 'Batasan Tier Langganan', 'Penampil PDF & Kualitas Kode', 'Keamanan Tipe TypeScript'],
    techTags: ['Layanan Langganan', 'TypeScript', 'PDF Viewer', 'ESLint', 'Auth Guard'],
    stats: { myCommits: 22, teamCommits: 119, ocrCommits: 0 },
    dailyLog: [
      {
        no: 81,
        dayLabel: 'Senin',
        dateLabel: '23 November 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Memperbaiki jalur halaman regulasi dan sejumlah gangguan kecil pada navigasi aplikasi, serta meninjau implementasi antarmuka halaman langganan.',
      },
      {
        no: 82,
        dayLabel: 'Selasa',
        dateLabel: '24 November 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Memperbaiki fungsi modal pengelolaan koleksi bookmark dan menuntaskan perbaikan gangguan ringan antarmuka.',
      },
      {
        no: 83,
        dayLabel: 'Rabu',
        dateLabel: '25 November 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Menyempurnakan komponen penampil PDF interaktif pada halaman Detail Peraturan serta menyelesaikan seluruh peringatan standar kode ESLint.',
      },
      {
        no: 84,
        dayLabel: 'Kamis',
        dateLabel: '26 November 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Mengembangkan fitur akses pengguna tamu (Guest Access) dan penyesuaian pembatasan tingkatan langganan beserta pengujian otomatis pencegah celah akses paket.',
      },
      {
        no: 85,
        dayLabel: 'Jumat',
        dateLabel: '27 November 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Menyempurnakan definisi tipe TypeScript lintas tata letak halaman, mengamankan pengalihan pengguna tamu pada fitur perbandingan dan linimasa ke halaman masuk/langganan, serta menuntaskan penyelarasan kode tim.',
      },
    ],
    personalHighlights: [
      {
        title: 'Fitur Akses Tamu & Penjaga Tingkatan Langganan',
        detail: 'Memungkinkan pengunjung menjelajah secara terbatas sekaligus mengarahkan akses fitur premium dengan aman ke halaman masuk atau langganan.',
      },
      {
        title: 'Penyempurnaan Penampil PDF & Modal Bookmark',
        detail: 'Memperbaiki pengelolaan koleksi bookmark, meningkatkan kestabilan penampil PDF, serta membersihkan seluruh peringatan ESLint.',
      },
      {
        title: 'Penguatan Tipe Data TypeScript & Penanganan Null',
        detail: 'Merapikan definisi properti halaman global dan memastikan seluruh fungsi pemeriksaan fitur aman saat pengguna belum masuk.',
      },
    ],
    teamOverview:
      'Kolaborasi lintas modul mencapai puncaknya: halaman Langganan publik dan Kelola Paket admin resmi dibangun, ekstraktor otomatis metadata PDF untuk form kontribusi diluncurkan, serta halaman depan mendapat penyegaran desain.',
    teamHighlights: [
      {
        title: 'Halaman Langganan Publik & Kelola Paket Admin',
        detail: 'Membangun kartu pilihan paket, tabel perbandingan manfaat, pratinjau langsung harga, serta grafik sebaran paket di dasbor admin.',
      },
      {
        title: 'Pengisian Otomatis Metadata PDF Kontribusi',
        detail: 'Membangun pembaca metadata regulasi PDF secara otomatis saat pengguna mengunggah dokumen kontribusi beserta deteksi konflik isian.',
      },
    ],
  },
  {
    week: 18,
    code: 'M18',
    milestoneId: 3,
    spineTitle: 'Putusan Pengadilan',
    title: 'Optimasi Graf Relasi & Layanan Backend Data Riil Putusan Pengadilan',
    subtitle: 'Perluasan LawGates ke ranah yudisial dengan data putusan nyata dan validasi draf ketat',
    dateRange: '30 November – 4 Desember 2026',
    shortDate: '30 Nov–4 Des',
    theme: 'umber',
    spineHeight: 0.96,
    summary:
      'LawGates resmi berekspansi dari peraturan perundang-undangan ke ranah Putusan Pengadilan. Mengawali pekan dengan optimasi performa graf relasi untuk mengatasi latensi, saya ikut menelaah arsitektur modul Putusan, menambahkan tautan media sosial dan perapian ikon, lalu mengimplementasikan layanan backend serta pengisian data putusan riil menggantikan data tiruan disertai validasi anti-duplikasi publikasi draf admin.',
    reflection:
      'Menggantikan data mock dengan basis data putusan nyata sekaligus menjaga validasi anti-duplikasi saat publikasi draf sangat penting untuk menjaga kepercayaan pengguna pada akurasi data yudisial.',
    focusAreas: ['Optimasi Performa Graf', 'Backend Data Riil Putusan', 'Seeder & Presenter Putusan', 'Validasi Duplikasi Draf'],
    techTags: ['Putusan Pengadilan', 'Laravel', 'PHPUnit', 'Optimasi Performa', 'Integrasi Data'],
    stats: { myCommits: 11, teamCommits: 97, ocrCommits: 0 },
    dailyLog: [
      {
        no: 86,
        dayLabel: 'Senin',
        dateLabel: '30 November 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Memperbaiki performa graf relasi regulasi, menangani kendala latensi lokal, dan memperbaiki interaksi kursor daftar relasi, sekaligus mengikuti peninjauan integrasi pembayaran Midtrans dan daftar langganan admin.',
      },
      {
        no: 87,
        dayLabel: 'Selasa',
        dateLabel: '01 Desember 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Melakukan penelaahan arsitektur integrasi API modul Putusan Pengadilan mencakup ingesti data putusan, pencarian berfaset, dan analitik yudisial.',
      },
      {
        no: 88,
        dayLabel: 'Rabu',
        dateLabel: '02 Desember 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Menelaah antarmuka Direktori Putusan serta memetakan kebutuhan penyambungan layanan backend Putusan ke halaman web.',
      },
      {
        no: 89,
        dayLabel: 'Kamis',
        dateLabel: '03 Desember 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Menambahkan integrasi tautan media sosial dan pembersihan ikon antarmuka, serta menyiapkan penyatuan awal integrasi modul Putusan Pengadilan.',
      },
      {
        no: 90,
        dayLabel: 'Jumat',
        dateLabel: '04 Desember 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Mengimplementasikan layanan backend dan seeder data putusan riil menggantikan data tiruan lengkap dengan pengujian otomatis, serta memperbaiki validasi duplikasi publikasi draf admin.',
      },
    ],
    personalHighlights: [
      {
        title: 'Optimasi Respon Graf Relasi Regulasi',
        detail: 'Mengurangi jeda pemuatan graf di lingkungan lokal serta menyempurnakan interaksi kursor pada daftar keterkaitan peraturan.',
      },
      {
        title: 'Layanan Backend & Data Riil Putusan Pengadilan',
        detail: 'Membangun kontroler web, presenter, dan seeder data putusan nyata menggantikan data simulasi disertai pengujian otomatis.',
      },
      {
        title: 'Validasi Anti-Duplikasi Publikasi Draf Admin',
        detail: 'Memperbaiki proses penerbitan draf unggahan admin agar tidak terjadi penggandaan dokumen saat publikasi.',
      },
    ],
    teamOverview:
      'Pekan ekspansi besar bagi seluruh tim: pembayaran langganan Midtrans Snap resmi terhubung, API ingesti & analitik yudisial Putusan selesai dibangun, dan halaman Direktori serta Statistik Putusan mulai tampil utuh.',
    teamHighlights: [
      {
        title: 'Integrasi Pembayaran Langganan Midtrans',
        detail: 'Menghubungkan halaman pilihan paket dan pengelolaan langganan admin ke gerbang pembayaran Midtrans lengkap dengan uji otomatis.',
      },
      {
        title: 'API Yudisial & Direktori Putusan Pengadilan',
        detail: 'Membangun ingesti putusan, penyamaran data privasi, pencarian berfaset, serta antarmuka Direktori dan Statistik Putusan.',
      },
    ],
  },
  {
    week: 19,
    code: 'M19',
    milestoneId: 3,
    spineTitle: 'Hakim & Amandemen',
    title: 'Backend Profil Hakim & Perombakan Mesin Perbandingan Amandemen',
    subtitle: 'Menghubungkan Direktori Hakim ke data riil dan memperkuat deteksi rantai perubahan pasal',
    dateRange: '7 – 9 Desember 2026',
    shortDate: '7–9 Des',
    theme: 'espresso',
    spineHeight: 0.95,
    summary:
      'Penutup masa magang yang padat dan bermakna. Saya mengembangkan layanan backend modul Direktori dan Profil Hakim untuk menghubungkan daftar serta detail profil hakim ke basis data riil menggantikan data tiruan. Di hari terakhir, saya merombak mesin perbandingan teks regulasi agar memahami arah amandemen semantik, rantai perubahan, dan evolusi pasal, memperbaiki deteksi tabel relasi, serta memastikan pengujian PHPUnit, Vitest, dan ESLint lulus bersih.',
    reflection:
      'Menutup magang dengan menyempurnakan kembali mesin perbandingan regulasi — fitur yang dulu saya rintis di Minggu ke-8 — menjadi penanda nyata betapa banyak perkembangan teknis dan kedewasaan rekayasa yang diperoleh selama 19 minggu.',
    focusAreas: ['Backend Direktori Hakim', 'Mesin Perbandingan Amandemen', 'Deteksi Tabel Relasi', 'Pengujian & Kebersihan Kode'],
    techTags: ['Direktori Hakim', 'Amendment Chain', 'Laravel', 'PHPUnit & Vitest', 'ESLint'],
    stats: { myCommits: 7, teamCommits: 76, ocrCommits: 0 },
    dailyLog: [
      {
        no: 91,
        dayLabel: 'Senin',
        dateLabel: '07 Desember 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Mengembangkan layanan backend modul Direktori dan Profil Hakim yang menghubungkan halaman daftar dan profil hakim ke basis data riil menggantikan data simulasi.',
      },
      {
        no: 92,
        dayLabel: 'Selasa',
        dateLabel: '08 Desember 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Menyelesaikan penggabungan modul backend Profil Hakim, meninjau fitur antrean ingesti dokumen serta pemolesan antarmuka, lalu menginvestigasi kendala deteksi tabel relasi pada fitur perbandingan.',
      },
      {
        no: 93,
        dayLabel: 'Rabu',
        dateLabel: '09 Desember 2026',
        hours: '08.00 – 17.00 WITA',
        status: 'hadir',
        activity:
          'Merombak dan memperkuat mesin perbandingan teks regulasi untuk arah amandemen semantik, rantai perubahan, dan evolusi pasal; memperbaiki deteksi relasi pada layanan impor dan perbandingan; menambah pengujian PHPUnit & Vitest; serta merapikan standar kode ESLint.',
      },
    ],
    personalHighlights: [
      {
        title: 'Layanan Backend Direktori & Profil Hakim',
        detail: 'Menghubungkan halaman daftar hakim dan riwayat perkara profil hakim langsung ke basis data putusan riil.',
      },
      {
        title: 'Perombakan Mesin Perbandingan & Rantai Amandemen',
        detail: 'Memperkuat pelacakan evolusi pasal, arah perubahan semantik, dan deteksi tabel relasi pada dokumen regulasi.',
      },
      {
        title: 'Verifikasi Akhir Pengujian & Standar Kode',
        detail: 'Melengkapi pengujian otomatis backend/frontend serta merapikan standar kode sebagai penutup rangkaian magang.',
      },
    ],
    teamOverview:
      'Sprint penutup yang sangat solid dari seluruh tim: antarmuka Profil Hakim dan kategori Putusan MK/MA dirampungkan, OCR sisi klien dengan Tesseract.js ditambahkan untuk PDF pindaian, serta pengaturan visibilitas modul dan halaman kebijakan privasi resmi diluncurkan.',
    teamHighlights: [
      {
        title: 'OCR Sisi Klien & Alur Minta Berkas Asli',
        detail: 'Menambahkan pembacaan OCR langsung di peramban untuk dokumen pindaian kontribusi serta tombol permintaan berkas asli di panel admin.',
      },
      {
        title: 'Pengaturan Tampilan, Halaman Legal & Pemolesan Akhir',
        detail: 'Meluncurkan kendali visibilitas modul publik, halaman Syarat & Kebijakan Privasi, pembaruan logo, serta pemolesan menyeluruh antarmuka Putusan dan Hakim.',
      },
    ],
  },
];
