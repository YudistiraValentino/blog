import type { MilestoneInfo, WeekEntry } from '../types';
import { playBookSlide } from '../utils/sound';
import { PUBLISHING_PALETTE, toRoman } from './bookPalette';

interface WoodenBookcaseProps {
  milestones: MilestoneInfo[];
  weeks: WeekEntry[];
  previewWeek: WeekEntry | null;
  onPreviewWeek: (week: WeekEntry) => void;
  onOpenWeek: (weekNum: number) => void;
}

/** Small decorative brass bookend resting beside the books on each shelf */
function BrassBookend({ flip = false }: { flip?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`hidden h-20 w-2.5 shrink-0 rounded-t-[2px] border border-[#e7c57c]/45 bg-gradient-to-b from-[#cfa252] via-[#9e732d] to-[#684718] shadow-md sm:block ${
        flip ? 'ml-1' : 'mr-1'
      }`}
    />
  );
}

/** Decorative horizontal folio stack on Shelf 1 so the bookcase feels warm & inhabited */
function ShelfPropFolios() {
  return (
    <div
      aria-hidden="true"
      className="ml-3 hidden shrink-0 flex-col justify-end gap-[2px] sm:flex"
      title="Arsip Catatan Riset"
    >
      <div className="h-3.5 w-20 rounded-[2px] border border-[#d4b06b]/35 bg-gradient-to-r from-[#5a3b24] to-[#412817] shadow-md" />
      <div className="h-4 w-24 rounded-[2px] border border-[#d4b06b]/40 bg-gradient-to-r from-[#284539] to-[#1a3027] shadow-md" />
      <div className="h-4 w-28 rounded-[2px] border border-[#d4b06b]/40 bg-gradient-to-r from-[#652831] to-[#471a21] shadow-md" />
    </div>
  );
}

/** Decorative warm terracotta plant & mini scales prop on Shelf 3 */
function ShelfPropPlant() {
  return (
    <div
      aria-hidden="true"
      className="ml-3 hidden shrink-0 flex-col items-center justify-end sm:flex"
    >
      <svg viewBox="0 0 64 74" className="h-[72px] w-[58px] drop-shadow-md">
        {/* Soft botanical leaves */}
        <path
          d="M32 42 C24 30 14 26 11 16 C22 17 29 25 32 38 Z"
          fill="#4a7c59"
        />
        <path
          d="M32 42 C38 28 49 24 53 13 C42 15 35 24 32 38 Z"
          fill="#5c936c"
        />
        <path
          d="M32 41 C28 24 30 12 34 4 C38 14 37 26 32 41 Z"
          fill="#6fa67f"
        />
        <path
          d="M32 42 C22 36 14 36 8 31 C16 28 24 32 32 42 Z"
          fill="#3d694b"
        />
        {/* Warm terracotta pot */}
        <path d="M16 44 H48 L43 72 H21 Z" fill="#a85636" />
        <rect x="13" y="40" width="38" height="6" rx="2" fill="#be6542" />
        <line x1="18" y1="46" x2="46" y2="46" stroke="#7d3d24" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function WoodenBookcase({
  milestones,
  weeks,
  previewWeek,
  onPreviewWeek,
  onOpenWeek,
}: WoodenBookcaseProps) {
  const handleHover = (week: WeekEntry) => {
    if (previewWeek?.week !== week.week) {
      playBookSlide();
      onPreviewWeek(week);
    }
  };

  return (
    <div
      aria-label="Lemari Rak Buku 3 Tingkat"
      className="wood-frame-outer relative overflow-hidden rounded-t-[14px] rounded-b-[6px] border border-[#724e33]/60"
    >
      {/* Top Carved Walnut Crown Cornice */}
      <div className="wood-crown flex items-center justify-between border-b border-[#29170b] px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-[#deb86c] shadow-[0_0_6px_rgba(222,184,108,0.65)]" />
          <span className="font-heading text-sm font-semibold tracking-wide text-[#f6ead5] sm:text-[15px]">
            Lemari Arsip Magang LawGates
          </span>
        </div>
        <span className="text-[11px] font-medium text-[#d8be98]">
          3 Milestone · 19 Minggu
        </span>
      </div>

      {/* Thick Wooden Side Pillars Framing All 3 Stacked Shelves */}
      <div className="px-2.5 pt-2.5 sm:px-3.5 sm:pt-3">
        <div className="space-y-0">
          {milestones.map((milestone) => {
            const shelfWeeks = weeks.filter((w) => w.milestoneId === milestone.id);

            return (
              <div key={milestone.id} className="relative">
                {/* Recessed Cubby Interior with Books */}
                <div className="wood-cubby-back relative flex min-h-[168px] items-end justify-between overflow-x-auto px-3 pt-5 pb-0 sm:min-h-[184px] sm:px-5">
                  {/* Subtle shelf number watermark inside back panel */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 right-3 font-heading text-3xl font-bold text-[#f4d7a4]/[0.07] select-none"
                  >
                    {milestone.roman}
                  </span>

                  {/* Books Row — Fixed slot widths, GPU transform ONLY -> zero flicker */}
                  <div className="relative z-10 flex w-full items-end justify-start gap-1.5 sm:gap-2">
                    <BrassBookend />

                    {shelfWeeks.map((week) => {
                      const palette = PUBLISHING_PALETTE[week.theme];
                      const total = week.stats.myCommits + week.stats.teamCommits;
                      // Physical thickness proportional to weekly workload (44px - 62px)
                      const widthPx =
                        total === 0
                          ? 46
                          : Math.min(62, Math.max(48, 48 + Math.round((total / 145) * 14)));
                      // Subtle organic skyline height (136px - 160px) so all 3 tiers fit cleanly on 1 screen!
                      const heightPx = Math.round(136 + (week.spineHeight - 0.88) * 200);
                      const isActive = previewWeek?.week === week.week;

                      return (
                        <button
                          key={week.week}
                          type="button"
                          data-active={isActive ? 'true' : 'false'}
                          onMouseEnter={() => handleHover(week)}
                          onFocus={() => handleHover(week)}
                          onClick={() => onOpenWeek(week.week)}
                          aria-label={`Minggu ${week.week}: ${week.title}`}
                          style={{
                            width: `${widthPx}px`,
                            height: `${heightPx}px`,
                          }}
                          className="shelf-book-slot cursor-pointer text-left focus:outline-none"
                        >
                          <div
                            className="shelf-book-visual book-cloth-grain flex flex-col items-center justify-between overflow-hidden py-2"
                            style={{
                              background: `linear-gradient(90deg, ${palette.clothDark} 0%, ${palette.cloth} 24%, ${palette.cloth} 78%, ${palette.clothDark} 100%)`,
                              color: palette.ink,
                            }}
                          >
                            {/* Top gilt ribs & week badge */}
                            <div className="flex w-full flex-col items-center px-1.5">
                              <span
                                className="h-[1.5px] w-full opacity-80"
                                style={{ backgroundColor: palette.foil }}
                              />
                              <span
                                className="mt-1 text-[9.5px] font-bold tracking-wide"
                                style={{ color: palette.foil }}
                              >
                                {toRoman(week.week)}
                              </span>
                            </div>

                            {/* Crisp vertical book title */}
                            <div className="spine-vertical-title flex flex-1 items-center justify-center overflow-hidden px-0.5 py-1">
                              <span className="font-heading text-[12px] font-medium leading-none whitespace-nowrap">
                                {week.spineTitle}
                              </span>
                            </div>

                            {/* Bottom code + gilt ribs */}
                            <div className="flex w-full flex-col items-center px-1.5">
                              {week.stats.ocrCommits > 0 && (
                                <span
                                  title="Disertai pembaruan data OCR"
                                  className="mb-1 h-1.5 w-1.5 rounded-full bg-emerald-300"
                                />
                              )}
                              <span
                                className="text-[8.5px] font-semibold opacity-80"
                                style={{ color: palette.foil }}
                              >
                                M{String(week.week).padStart(2, '0')}
                              </span>
                              <span
                                className="mt-1 h-[1.5px] w-full opacity-80"
                                style={{ backgroundColor: palette.foil }}
                              />
                            </div>
                          </div>
                        </button>
                      );
                    })}

                    <BrassBookend flip />

                    {/* Subtle physical library props to make the cabinet feel genuine */}
                    {milestone.id === 1 && <ShelfPropFolios />}
                    {milestone.id === 3 && <ShelfPropPlant />}
                  </div>
                </div>

                {/* Solid Wooden Shelf Plank with Inlaid Brass Milestone Plaque */}
                <div className="wood-shelf-plank relative z-20 flex items-center justify-between px-3 py-1.5 sm:px-4">
                  <div className="flex items-center gap-2.5">
                    <span className="brass-tag rounded-[3px] px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase">
                      Milestone {milestone.roman}
                    </span>
                    <span className="truncate text-[11px] font-semibold text-[#f5e7cf] sm:text-xs">
                      {milestone.id === 1 && 'Orientasi, Riset & Fondasi Backend'}
                      {milestone.id === 2 && 'Fitur Inti, Graf Neo4j, Peta & AI Search'}
                      {milestone.id === 3 && 'Kurasi, Keamanan, Langganan & Putusan/Hakim'}
                    </span>
                  </div>
                  <span className="hidden shrink-0 text-[10.5px] font-medium text-[#dec8a6] md:inline">
                    {milestone.weekRange} · {milestone.dateRange}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Grounding Wooden Base Plinth */}
      <div className="wood-plinth flex items-center justify-between px-4 py-2 text-[11px] text-[#cbb391] sm:px-6">
        <span>Arahkan kursor untuk melihat ringkasan di meja baca · Klik buku untuk membuka</span>
        <span className="hidden items-center gap-1.5 sm:inline-flex">
          <span className="h-2 w-2 rounded-full bg-emerald-300" />
          Pembaruan data OCR
        </span>
      </div>
    </div>
  );
}
