export type CyclePhase = "Menstrual phase" | "Follicular phase" | "Ovulation window" | "Luteal phase";

export type FlowLevel = "none" | "spotting" | "light" | "medium" | "heavy";

export type StressLevel = "low" | "medium" | "high";

export type CervicalDischarge = "none" | "dry" | "sticky" | "creamy" | "egg-white" | "watery";

export interface DailyLog {
  date: string; // YYYY-MM-DD
  flow: FlowLevel;
  symptoms: string[];
  moods: string[];
  waterGlasses: number; // 0-12
  sleepHours: number;
  stressLevel: StressLevel;
  exercise: string;
  cervicalDischarge: CervicalDischarge;
  medications: string[];
  notes: string;
}

export interface PeriodEntry {
  id: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  isConfirmed: boolean;
}

export interface UserProfile {
  name: string;
  email?: string;
  ageRange: string;
  avgCycleLength: number;
  avgPeriodLength: number;
  lastPeriodStart: string; // YYYY-MM-DD
  isRegular: boolean;
  goals: string[];
  isOnboarded: boolean;
  pinLock: string | null;
  isLocked: boolean;
  lockTimeoutMinutes: number;
  theme: "light" | "dark" | "terracotta" | "sahara" | "emerald";
  currency: "GHS" | "USD";
  isPremium: boolean;
  notifications: {
    upcomingPeriod: boolean;
    periodStart: boolean;
    dailyTracking: boolean;
    medication: boolean;
    hydration: boolean;
    hideSensitivePreviews: boolean;
  };
}

export interface Reminder {
  id: string;
  type: "upcoming_period" | "daily_tracking" | "medication" | "hydration" | "wellness";
  title: string;
  time: string; // HH:mm format
  enabled: boolean;
  days: string[]; // e.g. ["Mon", "Tue", ...]
  notes?: string;
}

export interface EducationalArticle {
  id: string;
  title: string;
  category: "Cycle Science" | "Pain & Self-Care" | "Hygiene & Products" | "Nutrition & West Africa" | "Myths vs Facts" | "Medical Care";
  readTime: string;
  summary: string;
  content: string[];
  tips: string[];
  localContext?: string;
  iconName: string;
}

export interface HealthContact {
  name: string;
  region: string;
  phone: string;
  type: "Helpline" | "Clinic" | "Hospital" | "Telehealth";
  description: string;
}
