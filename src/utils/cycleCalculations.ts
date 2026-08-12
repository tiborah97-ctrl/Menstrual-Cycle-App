import { CyclePhase, PeriodEntry, DailyLog } from "../types";

export function getDaysDifference(dateStr1: string, dateStr2: string): number {
  const d1 = new Date(dateStr1);
  const d2 = new Date(dateStr2);
  const diffTime = d2.getTime() - d1.getTime();
  return Math.floor(diffTime / (1000 * 3600 * 24));
}

export function formatDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatFriendlyDate(dateStr: string): string {
  if (!dateStr) return "";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function calculateCurrentCycleDay(lastPeriodStart: string, todayStr: string = formatDateString(new Date())): number {
  if (!lastPeriodStart) return 1;
  const diff = getDaysDifference(lastPeriodStart, todayStr);
  return Math.max(1, diff + 1);
}

export function calculateCurrentPhase(
  cycleDay: number,
  avgPeriodLength: number = 5,
  avgCycleLength: number = 28
): CyclePhase {
  const ovulationDay = Math.max(14, avgCycleLength - 14);

  if (cycleDay <= avgPeriodLength) {
    return "Menstrual phase";
  } else if (cycleDay < ovulationDay - 2) {
    return "Follicular phase";
  } else if (cycleDay >= ovulationDay - 2 && cycleDay <= ovulationDay + 1) {
    return "Ovulation window";
  } else {
    return "Luteal phase";
  }
}

export function getPhaseDescription(phase: CyclePhase): { title: string; subtitle: string; icon: string; colorClass: string; bgClass: string } {
  switch (phase) {
    case "Menstrual phase":
      return {
        title: "Menstrual Phase",
        subtitle: "Hormone levels are low. Prioritize rest, warmth, iron-rich meals, and gentle movement.",
        icon: "Droplets",
        colorClass: "text-rose-700 dark:text-rose-400",
        bgClass: "bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900",
      };
    case "Follicular phase":
      return {
        title: "Follicular Phase",
        subtitle: "Estrogen rises, boosting stamina, creativity, and skin clarity. Great for new projects.",
        icon: "Sparkles",
        colorClass: "text-emerald-700 dark:text-emerald-400",
        bgClass: "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900",
      };
    case "Ovulation window":
      return {
        title: "Ovulation Window",
        subtitle: "Estrogen & LH peak. Highest fertility window, peak social confidence and physical energy.",
        icon: "Sun",
        colorClass: "text-amber-700 dark:text-amber-400",
        bgClass: "bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900",
      };
    case "Luteal phase":
      return {
        title: "Luteal Phase",
        subtitle: "Progesterone dominates. Your body prepares for rest. Magnesium, light walks, and hydration help.",
        icon: "Moon",
        colorClass: "text-purple-700 dark:text-purple-400",
        bgClass: "bg-purple-50 dark:bg-purple-950/40 border-purple-200 dark:border-purple-900",
      };
  }
}

export function predictNextPeriodStart(lastPeriodStart: string, avgCycleLength: number = 28): string {
  if (!lastPeriodStart) return formatDateString(new Date());
  const d = new Date(lastPeriodStart + "T00:00:00");
  d.setDate(d.getDate() + avgCycleLength);
  return formatDateString(d);
}

export function generatePredictedPeriods(
  lastPeriodStart: string,
  avgCycleLength: number = 28,
  avgPeriodLength: number = 5,
  count: number = 6
): PeriodEntry[] {
  const result: PeriodEntry[] = [];
  if (!lastPeriodStart) return result;

  let currentStart = new Date(lastPeriodStart + "T00:00:00");

  for (let i = 0; i < count; i++) {
    currentStart.setDate(currentStart.getDate() + avgCycleLength);
    const startStr = formatDateString(currentStart);

    const endDate = new Date(currentStart);
    endDate.setDate(endDate.getDate() + (avgPeriodLength - 1));
    const endStr = formatDateString(endDate);

    result.push({
      id: `pred-${i}-${startStr}`,
      startDate: startStr,
      endDate: endStr,
      isConfirmed: false,
    });
  }

  return result;
}

export function getFertileWindow(lastPeriodStart: string, avgCycleLength: number = 28): { start: string; end: string; ovulationDay: string } {
  const start = new Date(lastPeriodStart + "T00:00:00");
  const ovulation = new Date(start);
  ovulation.setDate(ovulation.getDate() + (avgCycleLength - 14));

  const fertileStart = new Date(ovulation);
  fertileStart.setDate(fertileStart.getDate() - 4);

  const fertileEnd = new Date(ovulation);
  fertileEnd.setDate(fertileEnd.getDate() + 1);

  return {
    start: formatDateString(fertileStart),
    end: formatDateString(fertileEnd),
    ovulationDay: formatDateString(ovulation),
  };
}

export function calculateHistoricalStats(
  periods: PeriodEntry[],
  defaultAvgCycle: number = 28,
  defaultAvgPeriod: number = 5
): {
  calculatedAvgCycle: number;
  calculatedAvgPeriod: number;
  cycleVariationDays: number;
  recordedCycleCount: number;
  hasSufficientData: boolean;
} {
  // Filter confirmed periods and sort by startDate ascending
  const sorted = [...periods]
    .filter((p) => p.isConfirmed)
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());

  if (sorted.length === 0) {
    return {
      calculatedAvgCycle: defaultAvgCycle,
      calculatedAvgPeriod: defaultAvgPeriod,
      cycleVariationDays: 0,
      recordedCycleCount: 0,
      hasSufficientData: false,
    };
  }

  // Calculate period durations
  const periodDurations: number[] = [];
  sorted.forEach((p) => {
    if (p.startDate && p.endDate) {
      const diff = getDaysDifference(p.startDate, p.endDate) + 1;
      if (diff > 0 && diff <= 14) {
        periodDurations.push(diff);
      }
    }
  });

  const calculatedAvgPeriod =
    periodDurations.length > 0
      ? Math.round(periodDurations.reduce((a, b) => a + b, 0) / periodDurations.length)
      : defaultAvgPeriod;

  // Calculate cycle gaps between consecutive period start dates
  const cycleGaps: number[] = [];
  for (let i = 1; i < sorted.length; i++) {
    const gap = getDaysDifference(sorted[i - 1].startDate, sorted[i].startDate);
    if (gap >= 15 && gap <= 60) {
      cycleGaps.push(gap);
    }
  }

  if (cycleGaps.length === 0) {
    return {
      calculatedAvgCycle: defaultAvgCycle,
      calculatedAvgPeriod,
      cycleVariationDays: 0,
      recordedCycleCount: sorted.length,
      hasSufficientData: false,
    };
  }

  const calculatedAvgCycle = Math.round(cycleGaps.reduce((a, b) => a + b, 0) / cycleGaps.length);

  // Standard deviation for variation
  const mean = calculatedAvgCycle;
  const variance = cycleGaps.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / cycleGaps.length;
  const cycleVariationDays = Math.round(Math.sqrt(variance) * 10) / 10;

  return {
    calculatedAvgCycle,
    calculatedAvgPeriod,
    cycleVariationDays,
    recordedCycleCount: sorted.length,
    hasSufficientData: cycleGaps.length >= 2,
  };
}

export function analyzeLogs(logs: Record<string, DailyLog>): {
  topSymptoms: { name: string; count: number }[];
  topMoods: { name: string; count: number }[];
  avgWaterGlasses: number;
  avgSleepHours: number;
  totalLoggedDays: number;
} {
  const logList = Object.values(logs);
  const totalLoggedDays = logList.length;

  if (totalLoggedDays === 0) {
    return {
      topSymptoms: [],
      topMoods: [],
      avgWaterGlasses: 0,
      avgSleepHours: 0,
      totalLoggedDays: 0,
    };
  }

  const symptomCounts: Record<string, number> = {};
  const moodCounts: Record<string, number> = {};
  let totalWater = 0;
  let totalSleep = 0;

  logList.forEach((log) => {
    log.symptoms.forEach((s) => {
      symptomCounts[s] = (symptomCounts[s] || 0) + 1;
    });
    log.moods.forEach((m) => {
      moodCounts[m] = (moodCounts[m] || 0) + 1;
    });
    totalWater += log.waterGlasses || 0;
    totalSleep += log.sleepHours || 0;
  });

  const topSymptoms = Object.entries(symptomCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const topMoods = Object.entries(moodCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return {
    topSymptoms,
    topMoods,
    avgWaterGlasses: Math.round((totalWater / totalLoggedDays) * 10) / 10,
    avgSleepHours: Math.round((totalSleep / totalLoggedDays) * 10) / 10,
    totalLoggedDays,
  };
}
