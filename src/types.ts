export type MilestoneId = 1 | 2 | 3;

export type BookTheme =
  | 'navy'
  | 'slate'
  | 'petrol'
  | 'indigo'
  | 'oxford'
  | 'prussian'
  | 'emerald'
  | 'forest'
  | 'teal'
  | 'pine'
  | 'moss'
  | 'jade'
  | 'cedar'
  | 'burgundy'
  | 'oxblood'
  | 'mahogany'
  | 'plum'
  | 'umber'
  | 'espresso';

export interface DailyEntry {
  no: number;
  dayLabel: string;
  dateLabel: string;
  hours: string;
  status?: 'hadir' | 'libur' | 'ijin';
  activity: string;
}

export interface WorkHighlight {
  title: string;
  detail: string;
}

export interface WeekEntry {
  week: number;
  code: string;
  milestoneId: MilestoneId;
  spineTitle: string;
  title: string;
  subtitle: string;
  dateRange: string;
  shortDate: string;
  theme: BookTheme;
  /** Organic book height factor (0.88 to 1.0) */
  spineHeight: number;
  summary: string;
  reflection: string;
  focusAreas: string[];
  techTags: string[];
  stats: {
    myCommits: number;
    teamCommits: number;
    ocrCommits: number;
  };
  dailyLog: DailyEntry[];
  personalHighlights: WorkHighlight[];
  teamOverview: string;
  teamHighlights: WorkHighlight[];
  ocrNote?: string;
}

export interface MilestoneInfo {
  id: MilestoneId;
  roman: string;
  shelfLabel: string;
  title: string;
  dateRange: string;
  weekRange: string;
  description: string;
  accentHex: string;
}
