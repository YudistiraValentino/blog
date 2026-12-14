import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, BookOpen, Hand, X } from 'lucide-react';
import { PageFlip } from 'page-flip/dist/js/page-flip.module.js';
import { SITE_CONFIG } from '../data/siteConfig';
import type { MilestoneInfo, WeekEntry } from '../types';
import { playBookOpen, playPageFlip } from '../utils/sound';
import { BookCoverArt } from './BookCoverArt';
import { PUBLISHING_PALETTE, toRoman } from './bookPalette';

interface RealFlipBookProps {
  week: WeekEntry;
  milestone: MilestoneInfo;
  totalWeeks: number;
  onClose: () => void;
  onNavigateWeek: (weekNum: number) => void;
}

const CHAPTER_TABS = [
  { page: 0, label: 'Sampul' },
  { page: 1, label: 'Hal. 1–2 · Ringkasan' },
  { page: 3, label: 'Hal. 3–4 · Jurnal Harian' },
  { page: 5, label: 'Hal. 5–6 · Peran & Tim' },
] as const;

export function RealFlipBook({
  week,
  milestone,
  totalWeeks,
  onClose,
  onNavigateWeek,
}: RealFlipBookProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const templateRef = useRef<HTMLDivElement | null>(null);
  const flipRef = useRef<PageFlip | null>(null);
  const [currentPage, setCurrentPage] = useState(0);

  const palette = PUBLISHING_PALETTE[week.theme];
  const totalUpdates = week.stats.myCommits + week.stats.teamCommits;

  const leftDays = week.dailyLog.slice(0, week.dailyLog.length === 3 ? 2 : 3);
  const rightDays = week.dailyLog.slice(week.dailyLog.length === 3 ? 2 : 3);

  // Mount real curved-page PageFlip instance cleanly isolated from React DOM reconciliation
  useEffect(() => {
    const host = hostRef.current;
    const template = templateRef.current;
    if (!host || !template) return;

    host.innerHTML = '';
    const mountEl = document.createElement('div');
    mountEl.className = 'mx-auto';

    const sourcePages = template.querySelectorAll<HTMLElement>('.flip-source-page');
    sourcePages.forEach((node) => {
      const clone = node.cloneNode(true) as HTMLElement;
      clone.classList.remove('flip-source-page');
      clone.classList.add('flip-live-page');
      mountEl.appendChild(clone);
    });

    host.appendChild(mountEl);

    const flip = new PageFlip(mountEl, {
      width: 460,
      height: 585,
      size: 'stretch',
      minWidth: 290,
      maxWidth: 485,
      minHeight: 410,
      maxHeight: 610,
      drawShadow: true,
      maxShadowOpacity: 0.45,
      flippingTime: 650,
      showCover: true,
      usePortrait: true,
      showPageCorners: true,
      useMouseEvents: true,
      mobileScrollSupport: true,
      autoSize: true,
    });

    flip.loadFromHTML(mountEl.querySelectorAll<HTMLElement>('.flip-live-page'));
    flipRef.current = flip;
    setCurrentPage(0);

    let firstFlipTriggered = false;
    flip.on('flip', (e) => {
      const idx = typeof e.data === 'number' ? e.data : Number(e.data);
      setCurrentPage(idx);
      if (firstFlipTriggered) {
        playPageFlip();
      }
      firstFlipTriggered = true;
    });

    // Automatically open the hardcover front cover after mounting so reading starts right away!
    const openTimer = window.setTimeout(() => {
      playBookOpen();
      try {
        flip.flipNext('bottom');
      } catch {
        // ignore if already unmounted
      }
    }, 280);

    return () => {
      window.clearTimeout(openTimer);
      flipRef.current = null;
      try {
        flip.destroy();
      } catch {
        // ignore cleanup errors
      }
      if (host) host.innerHTML = '';
    };
  }, [week.week]);

  // Body scroll lock & keyboard reading navigation
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        flipRef.current?.flipNext('bottom');
      } else if (e.key === 'ArrowLeft') {
        flipRef.current?.flipPrev('bottom');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const jumpToPage = (targetPage: number) => {
    if (!flipRef.current) return;
    try {
      flipRef.current.flip(targetPage, 'bottom');
    } catch {
      flipRef.current.turnToPage(targetPage);
    }
  };

  const activeTabIndex =
    currentPage === 0 ? 0 : currentPage <= 2 ? 1 : currentPage <= 4 ? 2 : 3;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      role="dialog"
      aria-modal="true"
      aria-label={`Buku Minggu ${week.week}: ${week.title}`}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between overflow-y-auto bg-[#131a17]/88 px-3 py-4 backdrop-blur-md sm:px-6 sm:py-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Top Bar */}
      <div className="flex w-full max-w-5xl items-center justify-between gap-3 text-xs text-[#ece5d8]">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="rounded-md px-2.5 py-1 font-semibold text-white"
            style={{ backgroundColor: palette.cloth }}
          >
            Jilid {toRoman(week.week)} · Minggu {week.week}
          </span>
          <span className="hidden text-[#cfc6b7] sm:inline">
            Milestone {milestone.roman} · {week.dateRange}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 font-medium text-[#f4efe6] transition hover:bg-white/20"
        >
          <span>Kembalikan ke Rak</span>
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Physical Curved-Page Flipbook Stage */}
      <div className="relative my-auto flex w-full max-w-[980px] flex-col items-center py-2">
        {/* Live PageFlip Mount Host */}
        <div
          ref={hostRef}
          className="w-full max-w-[950px] drop-shadow-[0_28px_55px_rgba(0,0,0,0.68)]"
        />

        {/* Subtle interactive drag hint */}
        <div className="mt-3 flex items-center gap-2 text-[11.5px] text-[#c8bfae]">
          <Hand className="h-3.5 w-3.5 text-[#deb86c]" />
          <span>
            Klik atau seret sudut halaman untuk membalik kertas secara fisik · Gunakan panah{' '}
            <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-[10px]">←</kbd>{' '}
            <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-[10px]">→</kbd>
          </span>
        </div>
      </div>

      {/* Bottom Controls: Prev/Next Page, Chapter Tabs & Adjacent Books */}
      <div className="flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3 text-xs text-[#ece5d8]">
        {/* Adjacent Book Navigation */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={week.week <= 1}
            onClick={() => week.week > 1 && onNavigateWeek(week.week - 1)}
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 font-medium transition hover:bg-white/15 disabled:opacity-30"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{week.week > 1 ? `Minggu ${week.week - 1}` : 'Awal'}</span>
          </button>
          <button
            type="button"
            disabled={week.week >= totalWeeks}
            onClick={() => week.week < totalWeeks && onNavigateWeek(week.week + 1)}
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 font-medium transition hover:bg-white/15 disabled:opacity-30"
          >
            <span>{week.week < totalWeeks ? `Minggu ${week.week + 1}` : 'Selesai'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Spread Chapter Jump Buttons */}
        <div className="flex flex-wrap items-center gap-1">
          {CHAPTER_TABS.map((tab, idx) => (
            <button
              key={tab.page}
              type="button"
              onClick={() => jumpToPage(tab.page)}
              className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                activeTabIndex === idx
                  ? 'bg-[#deb86c] text-[#1f160b]'
                  : 'bg-white/8 text-[#d7cebe] hover:bg-white/15'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Manual Page Flip Arrows */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => flipRef.current?.flipPrev('bottom')}
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1.5 font-medium transition hover:bg-white/20"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Balik Kiri</span>
          </button>
          <button
            type="button"
            onClick={() => flipRef.current?.flipNext('bottom')}
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1.5 font-medium transition hover:bg-white/20"
          >
            <span>Balik Kanan</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* =========================================================================
          HIDDEN TEMPLATE SOURCE FOR THE 8 PHYSICAL BOOK PAGES (cloned into PageFlip)
          ========================================================================= */}
      <div ref={templateRef} className="hidden" aria-hidden="true">
        {/* PAGE 0: HARDCOVER FRONT COVER */}
        <div className="flip-source-page" data-density="hard">
          <BookCoverArt week={week} />
        </div>

        {/* PAGE 1 (Left): IDENTITAS JILID & FOKUS MINGGU */}
        <div className="flip-source-page flipbook-page flipbook-page-left" data-density="soft">
          <div className="flex h-full flex-col justify-between p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between border-b border-[#dfd6c4] pb-2 text-[10px] font-semibold tracking-wider text-[#7c6f5d] uppercase">
                <span>Laporan Magang LawGates</span>
                <span>Milestone {milestone.roman}</span>
              </div>

              <div className="mt-5">
                <span
                  className="inline-block rounded px-2 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase"
                  style={{ backgroundColor: palette.cloth }}
                >
                  Jilid {toRoman(week.week)} · Minggu ke-{week.week}
                </span>

                <h2 className="mt-3 font-heading text-2xl font-bold leading-snug text-[#1c1915]">
                  {week.title}
                </h2>
                <p className="mt-1.5 font-reading text-xs italic text-[#5e5549]">
                  {week.subtitle}
                </p>
              </div>

              {/* Archival Specification Table (Clean Report Format) */}
              <div className="mt-5 divide-y divide-[#e6decb] border-t border-b border-[#e6decb] text-xs">
                <div className="flex justify-between py-2">
                  <span className="text-[#6f6557]">Periode Pelaksanaan</span>
                  <span className="font-semibold text-[#1f1c18]">{week.dateRange}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-[#6f6557]">Tahap Milestone</span>
                  <span className="font-semibold text-[#1f1c18]">
                    Milestone {milestone.roman} ({milestone.weekRange})
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-[#6f6557]">Jumlah Catatan Harian</span>
                  <span className="font-semibold text-[#1f1c18]">
                    {week.dailyLog.length} hari kerja tercatat
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-[#6f6557]">Aktivitas Pengembangan</span>
                  <span className="font-semibold text-[#1f1c18]">
                    {week.stats.myCommits > 0
                      ? `${week.stats.myCommits} pribadi / ${totalUpdates} tim`
                      : 'Tahap riset & perancangan'}
                  </span>
                </div>
              </div>

              {/* Focus Topics */}
              <div className="mt-4">
                <div className="text-[10px] font-bold tracking-wider text-[#7a6445] uppercase">
                  Fokus Utama Minggu Ini
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {week.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-md bg-[#efe7d8] px-2.5 py-1 text-[11px] font-medium text-[#3b3329]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#dfd6c4] pt-2 text-[10px] text-[#7c6f5d]">
              <span>{SITE_CONFIG.company}</span>
              <span className="font-semibold">Hal. 01</span>
            </div>
          </div>
        </div>

        {/* PAGE 2 (Right): ESAI MINGGUAN & REFLEKSI */}
        <div className="flip-source-page flipbook-page flipbook-page-right" data-density="soft">
          <div className="flex h-full flex-col justify-between p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between border-b border-[#dfd6c4] pb-2 text-[10px] font-semibold tracking-wider text-[#7c6f5d] uppercase">
                <span>Ringkasan &amp; Refleksi</span>
                <span>{week.shortDate} 2026</span>
              </div>

              <div className="mt-4">
                <div
                  className="text-[10px] font-bold tracking-wider uppercase"
                  style={{ color: palette.cloth }}
                >
                  Gambaran Pekerjaan
                </div>
                <p className="dropcap-book mt-2.5 font-reading text-[13.5px] leading-[1.78] text-[#24201b]">
                  {week.summary}
                </p>
              </div>

              <blockquote
                className="mt-5 rounded-r-md border-l-[3px] bg-[#f3ecdd] px-4 py-3"
                style={{ borderColor: palette.cloth }}
              >
                <div
                  className="text-[10px] font-bold tracking-wider uppercase"
                  style={{ color: palette.cloth }}
                >
                  Refleksi &amp; Pembelajaran
                </div>
                <p className="mt-1.5 font-reading text-[13px] leading-[1.68] italic text-[#38322a]">
                  &ldquo;{week.reflection}&rdquo;
                </p>
              </blockquote>

              <div className="mt-4">
                <div className="text-[10px] font-bold tracking-wider text-[#7a6445] uppercase">
                  Perangkat &amp; Teknologi
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#4f473c]">
                  {week.techTags.join(' · ')}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#dfd6c4] pt-2 text-[10px] text-[#7c6f5d]">
              <span className="font-semibold">Hal. 02</span>
              <span>Balik halaman untuk jurnal harian →</span>
            </div>
          </div>
        </div>

        {/* PAGE 3 (Left): CATATAN HARIAN BAGIAN 1 (Senin–Rabu) */}
        <div className="flip-source-page flipbook-page flipbook-page-left" data-density="soft">
          <div className="flex h-full flex-col justify-between p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between border-b border-[#dfd6c4] pb-2 text-[10px] font-semibold tracking-wider text-[#7c6f5d] uppercase">
                <span>Jurnal Kegiatan Harian</span>
                <span>Bagian I</span>
              </div>

              <div className="mt-4 space-y-3.5">
                {leftDays.map((entry) => (
                  <div
                    key={entry.no}
                    className="border-b border-[#e8e0d0] pb-3 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="text-xs font-bold text-[#1f1c18]">
                        <span
                          className="mr-1.5 inline-block text-[10px] font-bold"
                          style={{ color: palette.cloth }}
                        >
                          #{entry.no}
                        </span>
                        {entry.dayLabel}, {entry.dateLabel}
                      </div>
                      <span
                        className="shrink-0 text-[10px] font-semibold"
                        style={{
                          color: entry.status === 'hadir' ? '#7a6f60' : palette.cloth,
                        }}
                      >
                        {entry.hours}
                      </span>
                    </div>
                    <p className="mt-1 font-reading text-[12.5px] leading-[1.64] text-[#2e2923]">
                      {entry.activity}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#dfd6c4] pt-2 text-[10px] text-[#7c6f5d]">
              <span>Jadwal Kegiatan Harian</span>
              <span className="font-semibold">Hal. 03</span>
            </div>
          </div>
        </div>

        {/* PAGE 4 (Right): CATATAN HARIAN BAGIAN 2 (Kamis–Jumat) */}
        <div className="flip-source-page flipbook-page flipbook-page-right" data-density="soft">
          <div className="flex h-full flex-col justify-between p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between border-b border-[#dfd6c4] pb-2 text-[10px] font-semibold tracking-wider text-[#7c6f5d] uppercase">
                <span>Jurnal Kegiatan Harian</span>
                <span>Bagian II</span>
              </div>

              <div className="mt-4 space-y-3.5">
                {rightDays.map((entry) => (
                  <div
                    key={entry.no}
                    className="border-b border-[#e8e0d0] pb-3 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="text-xs font-bold text-[#1f1c18]">
                        <span
                          className="mr-1.5 inline-block text-[10px] font-bold"
                          style={{ color: palette.cloth }}
                        >
                          #{entry.no}
                        </span>
                        {entry.dayLabel}, {entry.dateLabel}
                      </div>
                      <span className="shrink-0 text-[10px] font-semibold text-[#7a6f60]">
                        {entry.hours}
                      </span>
                    </div>
                    <p className="mt-1 font-reading text-[12.5px] leading-[1.64] text-[#2e2923]">
                      {entry.activity}
                    </p>
                  </div>
                ))}
              </div>

              {week.week === totalWeeks && (
                <div className="mt-5 rounded-md border border-[#dcd1bc] bg-[#f4ede0] p-3.5 text-xs leading-relaxed text-[#4b4236]">
                  <strong className="font-semibold text-[#1f1c18]">Penutup Rangkaian Magang:</strong>{' '}
                  Entri #93 pada 9 Desember 2026 menandai berakhirnya rangkaian 19 minggu kegiatan
                  magang di Interlace Studies Bali dalam pengembangan LawGates.
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#dfd6c4] pt-2 text-[10px] text-[#7c6f5d]">
              <span className="font-semibold">Hal. 04</span>
              <span>Balik halaman untuk peran &amp; tim →</span>
            </div>
          </div>
        </div>

        {/* PAGE 5 (Left): KONTRIBUSI UTAMA SAYA (100% BAHASA LAPORAN) */}
        <div className="flip-source-page flipbook-page flipbook-page-left" data-density="soft">
          <div className="flex h-full flex-col justify-between p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between border-b border-[#dfd6c4] pb-2 text-[10px] font-semibold tracking-wider text-[#7c6f5d] uppercase">
                <span>Pencapaian Pribadi</span>
                <span>Kontribusi Saya</span>
              </div>

              <h3 className="mt-3.5 font-heading text-xl font-bold text-[#1c1915]">
                Hasil Kerja yang Saya Selesaikan
              </h3>
              <p className="mt-1 text-[11.5px] text-[#6a6052]">
                {week.stats.myCommits > 0
                  ? `Tercatat ${week.stats.myCommits} pembaruan kode langsung dari pekerjaan saya selama minggu ini.`
                  : 'Pekan ini berfokus pada kegiatan orientasi, riset sumber hukum, serta perancangan sistem sebelum tahap pengkodean.'}
              </p>

              <div className="mt-4 space-y-3">
                {week.personalHighlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-md border border-[#e6decb] bg-[#f7f2e6] p-3"
                  >
                    <div
                      className="text-xs font-bold"
                      style={{ color: palette.cloth }}
                    >
                      {idx + 1}. {item.title}
                    </div>
                    <p className="mt-1 font-reading text-[12.5px] leading-[1.6] text-[#2e2923]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#dfd6c4] pt-2 text-[10px] text-[#7c6f5d]">
              <span>Porsi Kontribusi Pribadi</span>
              <span className="font-semibold">Hal. 05</span>
            </div>
          </div>
        </div>

        {/* PAGE 6 (Right): PERKEMBANGAN TIM & SINERGI PROYEK (100% BAHASA LAPORAN) */}
        <div className="flip-source-page flipbook-page flipbook-page-right" data-density="soft">
          <div className="flex h-full flex-col justify-between p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between border-b border-[#dfd6c4] pb-2 text-[10px] font-semibold tracking-wider text-[#7c6f5d] uppercase">
                <span>Kolaborasi Tim</span>
                <span>Konteks Proyek</span>
              </div>

              <h3 className="mt-3.5 font-heading text-xl font-bold text-[#1c1915]">
                Perkembangan Tim LawGates
              </h3>
              <p className="mt-1.5 font-reading text-[12.5px] leading-[1.65] text-[#2e2923]">
                {week.teamOverview}
              </p>

              <div className="mt-3.5 space-y-2.5">
                {week.teamHighlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="border-l-2 border-[#b99b6b] pl-3"
                  >
                    <div className="text-xs font-bold text-[#1f1c18]">{item.title}</div>
                    <p className="mt-0.5 font-reading text-[12px] leading-[1.58] text-[#453e35]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              {week.ocrNote && (
                <div className="mt-4 rounded-md border border-[#c6d9ce] bg-[#edf5f0] p-3">
                  <div className="text-[10px] font-bold tracking-wider text-[#1e5440] uppercase">
                    Sinergi Tim Pengolahan Data &amp; OCR
                  </div>
                  <p className="mt-1 font-reading text-[12px] leading-[1.58] text-[#223d32]">
                    {week.ocrNote}
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#dfd6c4] pt-2 text-[10px] text-[#7c6f5d]">
              <span className="font-semibold">Hal. 06</span>
              <span>Selesai · Sampul Belakang →</span>
            </div>
          </div>
        </div>

        {/* PAGE 7: HARDCOVER BACK COVER */}
        <div className="flip-source-page" data-density="hard">
          <div
            className="book-cloth-grain relative flex h-full w-full flex-col items-center justify-between p-8 text-center"
            style={{
              background: `linear-gradient(155deg, ${palette.clothDark} 0%, ${palette.cloth} 100%)`,
              color: palette.ink,
            }}
          >
            <div
              className="pointer-events-none absolute inset-[8px] border"
              style={{ borderColor: `${palette.foil}38` }}
            />
            <div className="text-[10px] font-semibold tracking-widest uppercase opacity-75">
              {SITE_CONFIG.company}
            </div>

            <div className="space-y-2">
              <BookOpen className="mx-auto h-8 w-8 opacity-80" style={{ color: palette.foil }} />
              <div className="font-heading text-2xl font-bold">
                Akhir Jilid {toRoman(week.week)}
              </div>
              <p className="mx-auto max-w-[240px] text-xs leading-relaxed opacity-80">
                {week.title} ({week.dateRange})
              </p>
            </div>

            <div className="text-[10px] opacity-70" style={{ color: palette.foil }}>
              {SITE_CONFIG.blogTitle} · 2026
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
