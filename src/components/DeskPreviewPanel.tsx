import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, Calendar, RotateCcw, Sparkles } from 'lucide-react';
import { MILESTONES } from '../data/milestones';
import { SITE_CONFIG } from '../data/siteConfig';
import { TOTAL_STATS } from '../data/weeks';
import type { WeekEntry } from '../types';
import { BookCoverArt } from './BookCoverArt';
import { PUBLISHING_PALETTE, toRoman } from './bookPalette';

interface DeskPreviewPanelProps {
  previewWeek: WeekEntry | null;
  onResetPreview: () => void;
  onOpenWeek: (weekNum: number) => void;
}

export function DeskPreviewPanel({
  previewWeek,
  onResetPreview,
  onOpenWeek,
}: DeskPreviewPanelProps) {
  const milestone = previewWeek
    ? MILESTONES.find((m) => m.id === previewWeek.milestoneId)
    : undefined;

  return (
    <aside className="desk-paper relative flex h-full flex-col justify-between overflow-hidden rounded-[14px] border border-[#d6c9b2] p-5 sm:p-7">
      <AnimatePresence mode="wait">
        {previewWeek && milestone ? (
          <motion.div
            key={`preview-${previewWeek.week}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="flex h-full flex-col justify-between gap-5"
          >
            <div>
              {/* Top Breadcrumb + Back to Overview */}
              <div className="flex items-center justify-between gap-2 border-b border-[#e5dccb] pb-3">
                <span
                  className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white"
                  style={{ backgroundColor: PUBLISHING_PALETTE[previewWeek.theme].cloth }}
                >
                  Milestone {milestone.roman} · Minggu {previewWeek.week}
                </span>
                <button
                  type="button"
                  onClick={onResetPreview}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#6e6456] transition hover:text-[#1f1c18]"
                >
                  <RotateCcw className="h-3 w-3" />
                  Pengantar
                </button>
              </div>

              {/* Cover + Title Block */}
              <div className="mt-4 flex gap-4">
                <button
                  type="button"
                  onClick={() => onOpenWeek(previewWeek.week)}
                  className="h-[156px] w-[108px] shrink-0 overflow-hidden rounded-[4px] shadow-md transition-transform duration-200 hover:-translate-y-1 focus:outline-none"
                  title="Klik untuk membuka buku"
                >
                  <BookCoverArt week={previewWeek} compact />
                </button>

                <div className="min-w-0">
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7b674b]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{previewWeek.dateRange}</span>
                  </div>
                  <h2 className="mt-1 font-heading text-xl font-bold leading-snug text-[#1c1915] sm:text-2xl">
                    {previewWeek.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#5c5449]">
                    {previewWeek.subtitle}
                  </p>
                </div>
              </div>

              {/* Narrative Summary */}
              <p className="mt-4 font-reading text-[14px] leading-[1.72] text-[#2f2a24]">
                {previewWeek.summary}
              </p>

              {/* Key Deliverables Preview (clean Indonesian prose!) */}
              <div className="mt-4 border-t border-[#e5dccb] pt-3.5">
                <div className="text-[11px] font-bold tracking-wider text-[#7a6445] uppercase">
                  Sorotan Pekerjaan Minggu Ini
                </div>
                <ul className="mt-2 space-y-1.5">
                  {previewWeek.personalHighlights.slice(0, 3).map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#38322a]"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: PUBLISHING_PALETTE[previewWeek.theme].cloth }}
                      />
                      <span>
                        <strong className="font-semibold text-[#1f1c18]">{item.title}:</strong>{' '}
                        {item.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Action CTA & Context Line */}
            <div className="space-y-3 border-t border-[#e5dccb] pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[#665c4e]">
                <span>{previewWeek.dailyLog.length} catatan harian tercatat</span>
                <span>
                  {previewWeek.stats.myCommits > 0
                    ? `${previewWeek.stats.myCommits} pembaruan pribadi · ${
                        previewWeek.stats.myCommits + previewWeek.stats.teamCommits
                      } total tim`
                    : 'Tahap orientasi & riset awal'}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onOpenWeek(previewWeek.week)}
                className="group flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-[#fbf7ee] shadow-sm transition hover:brightness-110"
                style={{
                  backgroundColor: PUBLISHING_PALETTE[previewWeek.theme].cloth,
                }}
              >
                <BookOpen className="h-4 w-4" />
                <span>Buka Jilid {toRoman(previewWeek.week)} &amp; Balik Halaman</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="preview-intro"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="flex h-full flex-col justify-between gap-5"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#e8dfd0] px-3 py-1 text-[11px] font-semibold text-[#5b462b]">
                <Sparkles className="h-3.5 w-3.5 text-[#9a6b25]" />
                Laporan Dokumentasi Magang
              </div>

              <h1 className="mt-3.5 font-heading text-3xl font-bold leading-tight text-[#1c1915]">
                {SITE_CONFIG.blogTitle}
              </h1>
              <p className="mt-1 text-sm font-medium text-[#6f5a3e]">
                {SITE_CONFIG.roleTitle} · {SITE_CONFIG.company}
              </p>

              <p className="mt-4 font-reading text-[14.5px] leading-[1.75] text-[#332e27]">
                Selamat datang di arsip laporan magang saya selama{' '}
                <strong>{SITE_CONFIG.period}</strong>. Bersama tim di{' '}
                <strong>{SITE_CONFIG.company}</strong>, saya terlibat membangun{' '}
                <strong>{SITE_CONFIG.projectName}</strong> dari tahap riset awal hingga siap
                digunakan.
              </p>

              {/* Milestone Quick Guide */}
              <div className="mt-5 space-y-2.5 border-t border-[#e5dccb] pt-4">
                <div className="text-[11px] font-bold tracking-wider text-[#7a6445] uppercase">
                  Struktur 3 Rak Milestone
                </div>
                {MILESTONES.map((m) => (
                  <div key={m.id} className="flex items-baseline gap-2.5 text-xs">
                    <span
                      className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded font-heading text-[11px] font-bold text-white"
                      style={{ backgroundColor: m.accentHex }}
                    >
                      {m.roman}
                    </span>
                    <div>
                      <span className="font-semibold text-[#1f1c18]">{m.title}</span>
                      <span className="ml-1.5 text-[#706658]">({m.weekRange})</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Honest Transparency Note */}
              <p className="mt-4 rounded-lg bg-[#f1eadc] p-3 text-xs leading-relaxed text-[#544b3e]">
                {SITE_CONFIG.transparencyNote}
              </p>
            </div>

            {/* Bottom Prompt to Start Reading */}
            <div className="space-y-3 border-t border-[#e5dccb] pt-4">
              <div className="flex items-center justify-between text-xs text-[#645b4e]">
                <span>{TOTAL_STATS.totalWeeks} buku mingguan · {TOTAL_STATS.totalDailyEntries} catatan harian</span>
                <span className="font-semibold text-[#234338]">Siap dibaca</span>
              </div>

              <button
                type="button"
                onClick={() => onOpenWeek(1)}
                className="group flex w-full items-center justify-center gap-2 rounded-lg bg-[#234338] px-4 py-3 text-sm font-semibold text-[#fbf7ee] shadow-sm transition hover:bg-[#1a342b]"
              >
                <BookOpen className="h-4 w-4" />
                <span>Mulai Membaca dari Minggu 1</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}
