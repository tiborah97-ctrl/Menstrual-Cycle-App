import React, { useState, useEffect } from "react";
import { UserProfile, DailyLog } from "../types";
import {
  calculateCurrentCycleDay,
  calculateCurrentPhase,
  getPhaseDescription,
  predictNextPeriodStart,
  formatFriendlyDate,
  formatDateString,
} from "../utils/cycleCalculations";
import {
  Droplets,
  Sparkles,
  Sun,
  Moon,
  Calendar,
  Plus,
  RefreshCw,
  Info,
  GlassWater,
  Smile,
  ShieldAlert,
  Bell,
  ArrowRight,
} from "lucide-react";

interface DashboardViewProps {
  profile: UserProfile;
  todayLog?: DailyLog;
  onSaveLog: (log: Partial<DailyLog>) => void;
  onOpenTrack: () => void;
  onOpenCalendar: () => void;
  onOpenEducation: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  profile,
  todayLog,
  onSaveLog,
  onOpenTrack,
  onOpenCalendar,
  onOpenEducation,
}) => {
  const todayStr = formatDateString(new Date());
  const cycleDay = calculateCurrentCycleDay(profile.lastPeriodStart, todayStr);
  const phase = calculateCurrentPhase(cycleDay, profile.avgPeriodLength, profile.avgCycleLength);
  const phaseInfo = getPhaseDescription(phase);

  const nextPeriodDate = predictNextPeriodStart(profile.lastPeriodStart, profile.avgCycleLength);
  const daysUntilNextPeriod = Math.max(0, profile.avgCycleLength - cycleDay + 1);

  // Water glasses state
  const waterGlasses = todayLog?.waterGlasses || 0;

  // AI Insight State
  const [aiInsight, setAiInsight] = useState<string>("");
  const [loadingAi, setLoadingAi] = useState<boolean>(false);
  const [aiDisclaimer, setAiDisclaimer] = useState<string>("");

  const fetchInsight = async () => {
    setLoadingAi(true);
    try {
      const res = await fetch("/api/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cycleDay,
          cyclePhase: phase,
          symptoms: todayLog?.symptoms || [],
          moods: todayLog?.moods || [],
          goal: profile.goals[0] || "Wellness tracking",
          country: "Ghana",
        }),
      });
      const data = await res.json();
      setAiInsight(data.insight || "");
      setAiDisclaimer(data.disclaimer || "");
    } catch (err) {
      console.error("Insight fetch error:", err);
      setAiInsight(
        "• Prioritize hydration and gentle movement today.\n• Listen to your body and rest whenever needed.\n• Keep tracking your daily symptoms to unlock deeper cycle patterns."
      );
    } finally {
      setLoadingAi(false);
    }
  };

  useEffect(() => {
    fetchInsight();
  }, [cycleDay, phase, todayLog?.symptoms?.length, todayLog?.moods?.length]);

  const handleAddWater = (delta: number) => {
    const newCount = Math.max(0, Math.min(12, waterGlasses + delta));
    onSaveLog({ date: todayStr, waterGlasses: newCount });
  };

  const quickSymptomsList = ["Cramps", "Headache", "Bloating", "Fatigue", "Acne", "Breast tenderness"];
  const quickMoodsList = ["Happy", "Calm", "Anxious", "Irritable", "Tired", "Energetic"];

  const toggleQuickSymptom = (symptom: string) => {
    const currentSymptoms = todayLog?.symptoms || [];
    const updated = currentSymptoms.includes(symptom)
      ? currentSymptoms.filter((s) => s !== symptom)
      : [...currentSymptoms, symptom];
    onSaveLog({ date: todayStr, symptoms: updated });
  };

  const toggleQuickMood = (mood: string) => {
    const currentMoods = todayLog?.moods || [];
    const updated = currentMoods.includes(mood)
      ? currentMoods.filter((m) => m !== mood)
      : [...currentMoods, mood];
    onSaveLog({ date: todayStr, moods: updated });
  };

  return (
    <div className="space-y-6 pb-24 animate-fadeIn">
      {/* Non-Medical Disclaimer Bar */}
      <div className="bg-[#F5F2EF] dark:bg-[#322E2A] border border-[#E8E4DE] dark:border-[#44403C] rounded-2xl p-3 flex items-start space-x-2.5 text-[11px] text-[#7D7872] dark:text-[#D6D3D1]">
        <ShieldAlert className="w-4 h-4 text-[#C05E41] flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">Self-Care & Educational Notice:</span> Predictions are estimates based on your average cycle and not a substitute for professional healthcare.
        </div>
      </div>

      {/* Main Cycle Hero Card - Professional Polish Theme */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-8 shadow-sm border border-[#F0EDE9] dark:border-[#3A3530] flex flex-col items-center justify-center text-center relative overflow-hidden">
        {/* Top Accent Strip */}
        <div className="absolute top-0 left-0 w-full h-2 bg-[#C05E41]" />

        <div className="relative z-10 flex flex-col items-center text-center space-y-4 w-full">
          <span className="text-xs uppercase tracking-[0.2em] text-[#9A948C] font-bold mt-1">
            Cycle Day
          </span>

          <div className="text-8xl font-light text-[#2D2D2D] dark:text-[#FAF9F6] leading-none tracking-tight">
            {cycleDay}
          </div>

          {/* Phase Badge */}
          <div className="px-4 py-1.5 bg-[#F5F2EF] dark:bg-[#322E2A] rounded-full text-[#C05E41] dark:text-[#E07A5F] text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5">
            {phase === "Menstrual phase" && <Droplets className="w-3.5 h-3.5" />}
            {phase === "Follicular phase" && <Sparkles className="w-3.5 h-3.5" />}
            {phase === "Ovulation window" && <Sun className="w-3.5 h-3.5" />}
            {phase === "Luteal phase" && <Moon className="w-3.5 h-3.5" />}
            <span>{phaseInfo.title}</span>
          </div>

          {/* Next Period Box */}
          <div className="w-full bg-[#FAF9F6] dark:bg-[#1E1C1A] rounded-2xl p-4 border border-[#E8E4DE] dark:border-[#3A3530] flex items-center justify-around">
            <div className="text-center">
              <span className="text-[10px] uppercase tracking-widest text-[#9A948C] font-bold block">
                Next Expected
              </span>
              <span className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] block mt-0.5">
                {formatFriendlyDate(nextPeriodDate)}
              </span>
            </div>

            <div className="h-8 w-px bg-[#E8E4DE] dark:bg-[#3A3530]" />

            <div className="text-center">
              <span className="text-[10px] uppercase tracking-widest text-[#9A948C] font-bold block">
                Estimated In
              </span>
              <span className="text-xs font-bold text-[#C05E41] block mt-0.5">
                {daysUntilNextPeriod === 0 ? "Due Today" : `${daysUntilNextPeriod} Days`}
              </span>
            </div>
          </div>

          <p className="text-xs text-[#7D7872] dark:text-[#A8A29E] leading-relaxed max-w-sm pt-1">
            {phaseInfo.subtitle}
          </p>
        </div>
      </div>

      {/* Daily Personalized AI Insight Card - Terracotta Polish */}
      <div className="bg-[#C05E41] rounded-[32px] p-8 text-white shadow-lg relative overflow-hidden">
        <div className="flex items-center justify-between mb-3 border-b border-white/20 pb-3">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-white" />
            <h3 className="text-base font-medium text-white tracking-tight">
              Daily Wellness Insight
            </h3>
          </div>
          <button
            onClick={fetchInsight}
            disabled={loadingAi}
            className="p-1.5 rounded-full hover:bg-white/20 transition-colors text-white"
            title="Refresh Insight"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingAi ? "animate-spin" : ""}`} />
          </button>
        </div>

        {loadingAi ? (
          <div className="py-4 text-center text-xs text-white/80 animate-pulse">
            Generating tailored wellness advice for Day {cycleDay}...
          </div>
        ) : (
          <div className="text-sm opacity-95 leading-relaxed whitespace-pre-line mb-4">
            {aiInsight}
          </div>
        )}

        <div className="pt-3 border-t border-white/20 text-[10px] uppercase tracking-widest opacity-75 flex items-center justify-between">
          <span>* Estimates & self-care only. Not a medical diagnosis.</span>
          <button onClick={onOpenEducation} className="underline text-white font-bold hover:opacity-100">
            Learn More
          </button>
        </div>
      </div>

      {/* Quick 1-Tap Symptom Logging Tile */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 shadow-sm border border-[#F0EDE9] dark:border-[#3A3530] space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#9A948C] font-bold block">
              Daily Logging
            </span>
            <h3 className="text-sm font-semibold text-[#2D2D2D] dark:text-[#FAF9F6]">
              Quick Symptoms
            </h3>
          </div>
          <button
            onClick={onOpenTrack}
            className="text-xs text-[#C05E41] font-bold hover:underline flex items-center space-x-1"
          >
            <span>Full Log</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {quickSymptomsList.map((symptom) => {
            const isSelected = todayLog?.symptoms?.includes(symptom);
            return (
              <button
                key={symptom}
                onClick={() => toggleQuickSymptom(symptom)}
                className={`px-3.5 py-2 rounded-2xl text-xs font-medium transition-all border ${
                  isSelected
                    ? "bg-[#C05E41] text-white border-[#C05E41] shadow-sm"
                    : "bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] border-[#E8E4DE] dark:border-[#3A3530] hover:border-[#C05E41]"
                }`}
              >
                {isSelected ? `✓ ${symptom}` : symptom}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Mood Log Tile */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 shadow-sm border border-[#F0EDE9] dark:border-[#3A3530] space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#9A948C] font-bold block">
              Emotional State
            </span>
            <h3 className="text-sm font-semibold text-[#2D2D2D] dark:text-[#FAF9F6]">
              Mood Check-in
            </h3>
          </div>
          <Smile className="w-4 h-4 text-[#C05E41]" />
        </div>

        <div className="flex flex-wrap gap-2">
          {quickMoodsList.map((mood) => {
            const isSelected = todayLog?.moods?.includes(mood);
            return (
              <button
                key={mood}
                onClick={() => toggleQuickMood(mood)}
                className={`px-3.5 py-2 rounded-2xl text-xs font-medium transition-all border ${
                  isSelected
                    ? "bg-[#C05E41] text-white border-[#C05E41] shadow-sm"
                    : "bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] border-[#E8E4DE] dark:border-[#3A3530] hover:border-[#C05E41]"
                }`}
              >
                {isSelected ? `✓ ${mood}` : mood}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hydration Widget */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 shadow-sm border border-[#F0EDE9] dark:border-[#3A3530] space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#9A948C] font-bold block">
              Wellness Tracker
            </span>
            <h3 className="text-sm font-semibold text-[#2D2D2D] dark:text-[#FAF9F6]">
              Daily Hydration
            </h3>
          </div>
          <span className="text-xs font-bold text-[#C05E41]">
            {waterGlasses} / 8 Glasses
          </span>
        </div>

        <div className="flex items-center justify-between gap-1.5 pt-1">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => {
            const isFilled = num <= waterGlasses;
            return (
              <button
                key={num}
                onClick={() => handleAddWater(num === waterGlasses ? -1 : num - waterGlasses)}
                className={`flex-1 py-3 rounded-2xl text-xs transition-all flex items-center justify-center ${
                  isFilled
                    ? "bg-[#C05E41] text-white shadow-sm"
                    : "bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#9A948C] hover:bg-[#F5F2EF]"
                }`}
              >
                <GlassWater className="w-3.5 h-3.5" />
              </button>
            );
          })}
        </div>

        <p className="text-[11px] text-[#7D7872] dark:text-[#A8A29E] pt-1">
          Drinking warm water or herbal tea eases bloating and promotes metabolic harmony.
        </p>
      </div>

      {/* Upcoming Reminders Preview Tile */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 shadow-sm border border-[#F0EDE9] dark:border-[#3A3530] space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#9A948C] font-bold block">
              Schedule & Alerts
            </span>
            <h3 className="text-sm font-semibold text-[#2D2D2D] dark:text-[#FAF9F6]">
              Upcoming Reminders
            </h3>
          </div>
          <Bell className="w-4 h-4 text-[#C05E41]" />
        </div>

        <div className="space-y-2">
          <div className="p-3.5 rounded-2xl bg-[#FAF9F6] dark:bg-[#1E1C1A] border border-[#E8E4DE] dark:border-[#3A3530] flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#C05E41]" />
              <span className="text-[#2D2D2D] dark:text-[#FAF9F6] font-medium">
                Period Due in ~{daysUntilNextPeriod} Days
              </span>
            </div>
            <span className="text-[10px] font-bold text-[#9A948C]">{formatFriendlyDate(nextPeriodDate)}</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#FAF9F6] dark:bg-[#1E1C1A] border border-[#E8E4DE] dark:border-[#3A3530] flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#7D7872]" />
              <span className="text-[#2D2D2D] dark:text-[#FAF9F6] font-medium">Daily Evening Check-in</span>
            </div>
            <span className="text-[10px] font-bold text-[#9A948C]">8:00 PM</span>
          </div>
        </div>
      </div>
    </div>
  );
};
