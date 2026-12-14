import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { BookMarked, Search, Volume2, VolumeX } from 'lucide-react';
import { MILESTONES } from './data/milestones';
import { SITE_CONFIG } from './data/siteConfig';
import { ALL_WEEKS, getWeekByNumber } from './data/weeks';
import type { WeekEntry } from './types';
import { isSoundEnabled, setSoundEnabled } from './utils/sound';
import { DeskPreviewPanel } from './components/DeskPreviewPanel';
import { RealFlipBook } from './components/RealFlipBook';
import { SearchIndexDrawer } from './components/SearchIndexDrawer';
import { WoodenBookcase } from './components/WoodenBookcase';

function parseWeekFromHash(): number | null {
  const match = window.location.hash.match(/^#minggu-(\d{1,2})$/);
  if (!match) return null;
  const num = Number(match[1]);
  return num >= 1 && num <= ALL_WEEKS.length ? num : null;
}

export default function App() {
  const [previewWeek, setPreviewWeek] = useState<WeekEntry | null>(null);
  const [activeWeekNum, setActiveWeekNum] = useState<number | null>(() => parseWeekFromHash());
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());

  // Sync URL hash so each weekly book can be linked directly (#minggu-01 .. #minggu-19)
  useEffect(() => {
    const onHashChange = () => setActiveWeekNum(parseWeekFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openWeek = (weekNum: number) => {
    const found = getWeekByNumber(weekNum);
    if (found) setPreviewWeek(found);
    const hash = `#minggu-${String(weekNum).padStart(2, '0')}`;
    if (window.location.hash !== hash) {
      window.history.pushState(null, '', hash);
    }
    setActiveWeekNum(weekNum);
  };

  const closeWeek = () => {
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setActiveWeekNum(null);
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  };

  const activeWeek = activeWeekNum ? getWeekByNumber(activeWeekNum) : undefined;
  const activeMilestone = activeWeek
    ? MILESTONES.find((m) => m.id === activeWeek.milestoneId)
    : undefined;

  return (
    <div className="library-room-wall relative flex min-h-screen flex-col text-[#f4efe6]">
      {/* Subtle plaster texture */}
      <div className="wall-texture" aria-hidden="true" />

      {/* Compact Top Study Room Header */}
      <header className="relative z-20 border-b border-white/10 bg-[#19231f]/75 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setPreviewWeek(null)}
            className="flex items-center gap-2.5 text-left focus:outline-none"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5b3b24] text-[#ebc77d] shadow-sm">
              <BookMarked className="h-4 w-4" />
            </span>
            <div>
              <div className="font-heading text-base font-bold leading-tight text-[#fbf5e9]">
                {SITE_CONFIG.blogTitle}
              </div>
              <div className="hidden text-[11px] text-[#b4c4bc] sm:block">
                {SITE_CONFIG.company} · Proyek LawGates · {SITE_CONFIG.period}
              </div>
            </div>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/8 px-3 py-1.5 text-xs font-semibold text-[#f3ece0] transition hover:bg-white/15"
            >
              <Search className="h-3.5 w-3.5 text-[#deb86c]" />
              <span>Daftar &amp; Cari</span>
            </button>

            <button
              type="button"
              onClick={toggleSound}
              title={soundOn ? 'Matikan efek suara buku' : 'Hidupkan efek suara buku'}
              className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/8 p-1.5 text-[#d7e2dc] transition hover:bg-white/15"
            >
              {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 opacity-60" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main One-Screen Split Study Room: Left 3-Tier Bookcase + Right Reading Desk */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 items-center px-4 py-5 sm:px-6 lg:px-8 lg:py-6">
        <div className="grid w-full items-stretch gap-6 lg:grid-cols-12">
          {/* LEFT: ONE COHESIVE 3-TIER WOODEN BOOKCASE (all 3 milestones visible at once!) */}
          <div className="lg:col-span-7 xl:col-span-7">
            <WoodenBookcase
              milestones={MILESTONES}
              weeks={ALL_WEEKS}
              previewWeek={previewWeek}
              onPreviewWeek={setPreviewWeek}
              onOpenWeek={openWeek}
            />
          </div>

          {/* RIGHT: WARM READING DESK PREVIEW PANEL */}
          <div className="lg:col-span-5 xl:col-span-5">
            <DeskPreviewPanel
              previewWeek={previewWeek}
              onResetPreview={() => setPreviewWeek(null)}
              onOpenWeek={openWeek}
            />
          </div>
        </div>
      </main>

      {/* Searchable Table of Contents Drawer */}
      <SearchIndexDrawer
        open={drawerOpen}
        weeks={ALL_WEEKS}
        onClose={() => setDrawerOpen(false)}
        onSelectWeek={openWeek}
      />

      {/* Physical Curved-Page Flipbook Reader */}
      <AnimatePresence>
        {activeWeek && activeMilestone && (
          <RealFlipBook
            key={activeWeek.week}
            week={activeWeek}
            milestone={activeMilestone}
            totalWeeks={ALL_WEEKS.length}
            onClose={closeWeek}
            onNavigateWeek={openWeek}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
