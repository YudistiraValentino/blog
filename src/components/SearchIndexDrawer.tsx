import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { MILESTONES } from '../data/milestones';
import type { MilestoneId, WeekEntry } from '../types';
import { PUBLISHING_PALETTE, toRoman } from './bookPalette';

interface SearchIndexDrawerProps {
  open: boolean;
  weeks: WeekEntry[];
  onClose: () => void;
  onSelectWeek: (weekNum: number) => void;
}

export function SearchIndexDrawer({
  open,
  weeks,
  onClose,
  onSelectWeek,
}: SearchIndexDrawerProps) {
  const [query, setQuery] = useState('');
  const [milestoneFilter, setMilestoneFilter] = useState<MilestoneId | 'all'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return weeks.filter((w) => {
      if (milestoneFilter !== 'all' && w.milestoneId !== milestoneFilter) return false;
      if (!q) return true;
      const haystack = [
        w.title,
        w.subtitle,
        w.spineTitle,
        w.dateRange,
        w.summary,
        w.reflection,
        w.teamOverview,
        w.ocrNote ?? '',
        ...w.focusAreas,
        ...w.techTags,
        ...w.dailyLog.map((d) => d.activity),
        ...w.personalHighlights.map((h) => `${h.title} ${h.detail}`),
        ...w.teamHighlights.map((h) => `${h.title} ${h.detail}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [weeks, query, milestoneFilter]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 flex justify-end bg-black/55 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="flex h-full w-full max-w-xl flex-col bg-[#fbf7ee] text-[#1f1c18] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#e5dccb] px-6 py-4">
              <div>
                <h2 className="font-heading text-2xl font-bold">Daftar Isi &amp; Pencarian</h2>
                <p className="text-xs text-[#6a6052]">
                  Cari topik laporan lintas 19 minggu dan 93 catatan harian
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup daftar"
                className="rounded-lg p-1.5 text-[#665c4e] transition hover:bg-[#ede4d4] hover:text-[#1f1c18]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Search & Filter */}
            <div className="space-y-3 border-b border-[#e5dccb] bg-[#f5efe2] px-6 py-3.5">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#7d7263]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari Neo4j, AI Search, MinIO, Putusan, Hakim, Keamanan..."
                  className="w-full rounded-lg border border-[#d9ccb5] bg-white py-2 pr-9 pl-9 text-sm text-[#1f1c18] placeholder:text-[#968a79] focus:border-[#7b592c] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#7d7263] hover:text-[#1f1c18]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setMilestoneFilter('all')}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                    milestoneFilter === 'all'
                      ? 'bg-[#234338] text-white'
                      : 'bg-white text-[#5d5346] hover:bg-[#ece3d2]'
                  }`}
                >
                  Semua ({weeks.length})
                </button>
                {MILESTONES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMilestoneFilter(m.id)}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                      milestoneFilter === m.id
                        ? 'bg-[#234338] text-white'
                        : 'bg-white text-[#5d5346] hover:bg-[#ece3d2]'
                    }`}
                  >
                    Milestone {m.roman}
                  </button>
                ))}
              </div>
            </div>

            {/* Results List */}
            <div className="flex-1 divide-y divide-[#ebe3d4] overflow-y-auto px-6 py-2">
              {filtered.length === 0 ? (
                <div className="py-16 text-center text-sm text-[#6e6456]">
                  Tidak ada minggu yang cocok dengan kata kunci &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((week) => {
                  const palette = PUBLISHING_PALETTE[week.theme];
                  return (
                    <button
                      key={week.week}
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectWeek(week.week);
                      }}
                      className="group flex w-full items-start justify-between gap-3 py-3.5 text-left transition hover:bg-[#f4ede0]/70"
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className="mt-1 h-9 w-2 shrink-0 rounded-[2px]"
                          style={{ backgroundColor: palette.cloth }}
                        />
                        <div>
                          <div className="flex items-center gap-2 text-[11px] font-semibold text-[#7b674b]">
                            <span>Jilid {toRoman(week.week)} · Minggu {week.week}</span>
                            <span>·</span>
                            <span>{week.dateRange}</span>
                          </div>
                          <div className="mt-0.5 font-heading text-base font-bold text-[#1f1c18] group-hover:text-[#234338]">
                            {week.title}
                          </div>
                          <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#5c5449]">
                            {week.subtitle}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-[#8a7c68] transition-transform group-hover:translate-x-0.5 group-hover:text-[#1f1c18]" />
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
