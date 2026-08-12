import React, { useState } from "react";
import { UserProfile } from "../types";
import { formatDateString } from "../utils/cycleCalculations";
import { Heart, Calendar, ShieldCheck, Check, ArrowRight, ArrowLeft } from "lucide-react";

interface OnboardingModalProps {
  profile: UserProfile;
  onComplete: (updated: Partial<UserProfile>) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ profile, onComplete }) => {
  const [step, setStep] = useState(1);

  // Ten days ago default
  const tenDaysAgo = new Date();
  tenDaysAgo.setDate(tenDaysAgo.getDate() - 10);

  const [name, setName] = useState(profile.name || "Abena");
  const [ageRange, setAgeRange] = useState(profile.ageRange || "25-34");
  const [avgCycleLength, setAvgCycleLength] = useState(profile.avgCycleLength || 28);
  const [avgPeriodLength, setAvgPeriodLength] = useState(profile.avgPeriodLength || 5);
  const [lastPeriodStart, setLastPeriodStart] = useState(profile.lastPeriodStart || formatDateString(tenDaysAgo));
  const [isRegular, setIsRegular] = useState(profile.isRegular ?? true);
  const [goals, setGoals] = useState<string[]>(
    profile.goals.length ? profile.goals : ["Period tracking", "Understanding my cycle", "Wellness tracking"]
  );

  const goalOptions = [
    { id: "Period tracking", label: "Period & Flow Tracking", icon: "🩸" },
    { id: "Understanding my cycle", label: "Understanding Cycle Phases", icon: "🌙" },
    { id: "Wellness tracking", label: "Symptom & Mood Wellness", icon: "🌿" },
    { id: "Fertility awareness", label: "Fertility Window Awareness", icon: "🌸" },
    { id: "Pregnancy planning", label: "Pregnancy Planning", icon: "👶" },
  ];

  const toggleGoal = (goalId: string) => {
    if (goals.includes(goalId)) {
      setGoals(goals.filter((g) => g !== goalId));
    } else {
      setGoals([...goals, goalId]);
    }
  };

  const handleFinish = () => {
    onComplete({
      name: name.trim() || "User",
      ageRange,
      avgCycleLength,
      avgPeriodLength,
      lastPeriodStart,
      isRegular,
      goals,
      isOnboarded: true,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#2D2D2D]/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-lg bg-white dark:bg-[#262320] rounded-[32px] shadow-2xl border border-[#F0EDE9] dark:border-[#3A3530] overflow-hidden my-auto transition-all">
        {/* Progress Header */}
        <div className="bg-[#FAF9F6] dark:bg-[#1E1C1A] px-6 py-4 border-b border-[#E8E4DE] dark:border-[#3A3530] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-[#C05E41] text-white flex items-center justify-center font-bold text-sm">
              A
            </div>
            <span className="font-bold text-[#2D2D2D] dark:text-[#FAF9F6] text-sm">
              Akoma Setup ({step}/4)
            </span>
          </div>
          <div className="flex space-x-1.5">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`w-6 h-1.5 rounded-full transition-all ${
                  i === step ? "bg-[#C05E41] w-8" : i < step ? "bg-[#C05E41]/40" : "bg-[#E8E4DE] dark:bg-[#3A3530]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {step === 1 && (
            <div className="space-y-5 animate-fadeIn">
              <div className="text-center space-y-1.5">
                <div className="w-12 h-12 bg-[#F5F2EF] dark:bg-[#322E2A] rounded-2xl mx-auto flex items-center justify-center text-[#C05E41]">
                  <Heart className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">
                  Welcome to Akoma Health
                </h2>
                <p className="text-xs text-[#7D7872] dark:text-[#A8A29E] max-w-sm mx-auto">
                  A modern, private space to track your cycle and holistic wellness across Ghana and West Africa.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-[#7D7872] dark:text-[#A8A29E] mb-1">
                    What should we call you? (Name or Nickname)
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Abena, Akosua, Sister"
                    className="w-full px-4 py-3 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] text-sm focus:outline-none focus:ring-2 focus:ring-[#C05E41]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#7D7872] dark:text-[#A8A29E] mb-2">
                    Select Your Age Range
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {["18-24", "25-34", "35-44", "45+"].map((range) => (
                      <button
                        key={range}
                        onClick={() => setAgeRange(range)}
                        className={`py-2.5 px-3 rounded-2xl border text-xs font-bold transition-all ${
                          ageRange === range
                            ? "bg-[#C05E41] text-white border-[#C05E41] shadow-sm"
                            : "border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] hover:border-[#C05E41]"
                        }`}
                      >
                        {range} years
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-[#FAF9F6] dark:bg-[#1E1C1A] rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] text-[11px] text-[#7D7872] dark:text-[#A8A29E] flex items-start space-x-2">
                  <ShieldCheck className="w-4 h-4 text-[#C05E41] flex-shrink-0 mt-0.5" />
                  <span>
                    Your privacy is guaranteed. All personal data stays stored locally on your device unless you choose to sync.
                  </span>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5 animate-fadeIn">
              <div className="text-center space-y-1">
                <div className="w-12 h-12 bg-[#F5F2EF] dark:bg-[#322E2A] rounded-2xl mx-auto flex items-center justify-center text-[#C05E41]">
                  <Calendar className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">
                  Your Cycle Baseline
                </h2>
                <p className="text-xs text-[#7D7872] dark:text-[#A8A29E]">
                  Estimates help us personalize your predictions. You can refine these anytime.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-[#7D7872] dark:text-[#A8A29E] mb-1">
                    <span>Average Cycle Length</span>
                    <span className="text-[#C05E41] font-bold">{avgCycleLength} days</span>
                  </div>
                  <input
                    type="range"
                    min={21}
                    max={38}
                    value={avgCycleLength}
                    onChange={(e) => setAvgCycleLength(Number(e.target.value))}
                    className="w-full accent-[#C05E41] cursor-pointer h-2 bg-[#E8E4DE] dark:bg-[#3A3530] rounded-lg"
                  />
                  <p className="text-[10px] text-[#9A948C] mt-1">Typical cycle: 28 days (measured from Day 1 to next Day 1)</p>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-[#7D7872] dark:text-[#A8A29E] mb-1">
                    <span>Typical Period Duration</span>
                    <span className="text-[#C05E41] font-bold">{avgPeriodLength} days</span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={10}
                    value={avgPeriodLength}
                    onChange={(e) => setAvgPeriodLength(Number(e.target.value))}
                    className="w-full accent-[#C05E41] cursor-pointer h-2 bg-[#E8E4DE] dark:bg-[#3A3530] rounded-lg"
                  />
                  <p className="text-[10px] text-[#9A948C] mt-1">Typical bleeding duration: 3 to 7 days</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#7D7872] dark:text-[#A8A29E] mb-1">
                    First Day of Most Recent Period
                  </label>
                  <input
                    type="date"
                    value={lastPeriodStart}
                    onChange={(e) => setLastPeriodStart(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] text-sm focus:outline-none focus:ring-2 focus:ring-[#C05E41]"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5 animate-fadeIn">
              <div className="text-center space-y-1">
                <h2 className="text-xl font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">
                  Cycle Regularity
                </h2>
                <p className="text-xs text-[#7D7872] dark:text-[#A8A29E]">
                  Is your cycle usually predictable or does it vary?
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  onClick={() => setIsRegular(true)}
                  className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start space-x-3 ${
                    isRegular
                      ? "border-[#C05E41] bg-[#FAF9F6] dark:bg-[#1E1C1A] ring-1 ring-[#C05E41]"
                      : "border-[#E8E4DE] dark:border-[#3A3530] bg-white dark:bg-[#262320]"
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center mt-0.5 ${
                    isRegular ? "border-[#C05E41] bg-[#C05E41] text-white" : "border-[#9A948C]"
                  }`}>
                    {isRegular && <Check className="w-3 h-3" />}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">
                      Usually Regular (Predictable)
                    </h4>
                    <p className="text-[11px] text-[#7D7872] dark:text-[#A8A29E] mt-0.5">
                      My period comes roughly every 26–30 days with minimal variation.
                    </p>
                  </div>
                </button>

                <button
                  onClick={() => setIsRegular(false)}
                  className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start space-x-3 ${
                    !isRegular
                      ? "border-[#C05E41] bg-[#FAF9F6] dark:bg-[#1E1C1A] ring-1 ring-[#C05E41]"
                      : "border-[#E8E4DE] dark:border-[#3A3530] bg-white dark:bg-[#262320]"
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center mt-0.5 ${
                    !isRegular ? "border-[#C05E41] bg-[#C05E41] text-white" : "border-[#9A948C]"
                  }`}>
                    {!isRegular && <Check className="w-3 h-3" />}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">
                      Irregular or Varies Month to Month
                    </h4>
                    <p className="text-[11px] text-[#7D7872] dark:text-[#A8A29E] mt-0.5">
                      My period dates shift significantly, or I skip months sometimes.
                    </p>
                  </div>
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5 animate-fadeIn">
              <div className="text-center space-y-1">
                <h2 className="text-xl font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">
                  What do you want to focus on?
                </h2>
                <p className="text-xs text-[#7D7872] dark:text-[#A8A29E]">
                  Select all that apply to tailor your daily home dashboard.
                </p>
              </div>

              <div className="space-y-2 pt-1">
                {goalOptions.map((goal) => {
                  const isSelected = goals.includes(goal.id);
                  return (
                    <button
                      key={goal.id}
                      onClick={() => toggleGoal(goal.id)}
                      className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between ${
                        isSelected
                          ? "border-[#C05E41] bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] font-bold"
                          : "border-[#E8E4DE] dark:border-[#3A3530] bg-white dark:bg-[#262320] text-[#2D2D2D] dark:text-[#FAF9F6]"
                      }`}
                    >
                      <div className="flex items-center space-x-3 text-xs">
                        <span className="text-base">{goal.icon}</span>
                        <span>{goal.label}</span>
                      </div>
                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center ${
                        isSelected ? "bg-[#C05E41] border-[#C05E41] text-white" : "border-[#9A948C]"
                      }`}>
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Controls */}
        <div className="p-6 bg-[#FAF9F6] dark:bg-[#1E1C1A] border-t border-[#E8E4DE] dark:border-[#3A3530] flex items-center justify-between">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="px-4 py-2 text-xs font-bold text-[#7D7872] dark:text-[#A8A29E] hover:text-[#2D2D2D] flex items-center space-x-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="px-4 py-2 text-xs font-semibold text-[#9A948C] hover:text-[#2D2D2D]"
            >
              Skip setup
            </button>
          )}

          {step < 4 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="px-5 py-2.5 rounded-2xl bg-[#C05E41] hover:bg-[#A34A31] text-white font-bold text-xs flex items-center space-x-1.5 shadow-sm transition-all"
            >
              <span>Continue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="px-6 py-2.5 rounded-2xl bg-[#C05E41] hover:bg-[#A34A31] text-white font-bold text-xs flex items-center space-x-1.5 shadow-md shadow-[#C05E41]/20 transition-all"
            >
              <span>Start Tracking</span>
              <Check className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
