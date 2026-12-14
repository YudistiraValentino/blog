import type { MilestoneInfo } from '../types';

export const MILESTONES: MilestoneInfo[] = [
  {
    id: 1,
    roman: 'I',
    shelfLabel: 'Rak I · Milestone 1',
    title: 'Onboarding, Riset Data Hukum & Fondasi Backend',
    dateRange: '3 Agustus – 11 September 2026',
    weekRange: 'Minggu 1 – 6',
    description:
      'Masa pengenalan budaya kerja di Interlace Studies Bali, eksplorasi portal hukum Indonesia (JDIH), eksperimen scraping dan OCR, perancangan UML & skema PostgreSQL 7 hierarki peraturan, hingga inisialisasi repositori, Search API, autentikasi admin, dan fondasi MinIO.',
    accentHex: '#25426B',
  },
  {
    id: 2,
    roman: 'II',
    shelfLabel: 'Rak II · Milestone 2',
    title: 'Fitur Inti, Graf Relasi Neo4j, Peta Wilayah & Semantic AI Search',
    dateRange: '14 September – 30 Oktober 2026',
    weekRange: 'Minggu 7 – 13',
    description:
      'Fase pembangunan fitur inti LawGates secara penuh: integrasi Laravel–React via Inertia.js, impor JSON OCR & manajemen dokumen admin, perbandingan & lineage peraturan, visualisasi graf Neo4j, peta interaktif 38 provinsi/kabupaten, stabilisasi QA, hingga peluncuran pencarian semantik berbasis AI.',
    accentHex: '#1F5A46',
  },
  {
    id: 3,
    roman: 'III',
    shelfLabel: 'Rak III · Milestone 3',
    title: 'Kurasi Impor, Keamanan, Pengujian, Langganan & Modul Putusan/Hakim',
    dateRange: '2 November – 9 Desember 2026',
    weekRange: 'Minggu 14 – 19',
    description:
      'Tahap pematangan sistem menuju kesiapan produksi: auto-save kurasi impor OCR, modul kontribusi pengguna, penutupan celah Security Audit, perbandingan tabel Perda/anggaran, Guest Access & tier langganan, hingga perluasan ke modul Putusan Pengadilan, Profil Hakim, dan mesin perbandingan amandemen.',
    accentHex: '#6F2633',
  },
];
