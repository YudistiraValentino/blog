import { WEEKS_MILESTONE_1 } from './weeksPart1';
import { WEEKS_MILESTONE_2 } from './weeksPart2';
import { WEEKS_MILESTONE_3 } from './weeksPart3';
import type { MilestoneId, WeekEntry } from '../types';

export const ALL_WEEKS: WeekEntry[] = [
  ...WEEKS_MILESTONE_1,
  ...WEEKS_MILESTONE_2,
  ...WEEKS_MILESTONE_3,
];

export function getWeeksByMilestone(milestoneId: MilestoneId): WeekEntry[] {
  return ALL_WEEKS.filter((w) => w.milestoneId === milestoneId);
}

export function getWeekByNumber(weekNum: number): WeekEntry | undefined {
  return ALL_WEEKS.find((w) => w.week === weekNum);
}

export const TOTAL_STATS = {
  totalWeeks: ALL_WEEKS.length,
  totalDailyEntries: ALL_WEEKS.reduce((acc, w) => acc + w.dailyLog.length, 0),
  totalMyCommits: ALL_WEEKS.reduce((acc, w) => acc + w.stats.myCommits, 0),
  totalTeamCommits: ALL_WEEKS.reduce((acc, w) => acc + w.stats.teamCommits, 0),
  totalLawgatesCommits: ALL_WEEKS.reduce(
    (acc, w) => acc + w.stats.myCommits + w.stats.teamCommits,
    0,
  ),
  totalOcrCommits: ALL_WEEKS.reduce((acc, w) => acc + w.stats.ocrCommits, 0),
};
