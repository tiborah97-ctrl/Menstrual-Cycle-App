import React, { useState, useEffect } from "react";
import { DailyLog, FlowLevel, StressLevel, CervicalDischarge } from "../types";
import { formatDateString, formatFriendlyDate } from "../utils/cycleCalculations";
import {
  Droplets,
  Check,
  Calendar,
  Smile,
  Activity,
  Moon,
  Wind,
  Pill,
  FileText,
  GlassWater,
  Save,
} from "lucide-react";

interface TrackingViewProps {
  selectedDate?: string;
  existingLog?: DailyLog;
  onSaveLog: (log: Partial<DailyLog>) => void;
}

export const TrackingView: React.FC<TrackingViewProps> = ({
  selectedDate,
  existingLog,
  onSaveLog,
}) => {
  const dateStr = selectedDate || formatDateString(new Date());

  const [flow, setFlow] = useState<FlowLevel>(existingLog?.flow || "none");
  const [symptoms, setSymptoms] = useState<string[]>(existingLog?.symptoms || []);
  const [moods, setMoods] = useState<string[]>(existingLog?.moods || []);
  const [waterGlasses, setWaterGlasses] = useState<number>(existingLog?.waterGlasses || 0);
  const [sleepHours, setSleepHours] = useState<number>(existingLog?.sleepHours || 7);
  const [stressLevel, setStressLevel] = useState<StressLevel>(existingLog?.stressLevel || "low");
  const [exercise, setExercise] = useState<string>(existingLog?.exercise || "None");
  const [cervicalDischarge, setCervicalDischarge] = useState<CervicalDischarge>(
    existingLog?.cervicalDischarge || "none"
  );
  const [medications, setMedications] = useState<string[]>(existingLog?.medications || []);
  const [notes, setNotes] = useState<string>(existingLog?.notes || "");

  const [savedToast, setSavedToast] = useState<boolean>(false);

  useEffect(() => {
    if (existingLog) {
      setFlow(existingLog.flow || "none");
      setSymptoms(existingLog.symptoms || []);
      setMoods(existingLog.moods || []);
      setWaterGlasses(existingLog.waterGlasses || 0);
      setSleepHours(existingLog.sleepHours || 7);
      setStressLevel(existingLog.stressLevel || "low");
      setExercise(existingLog.exercise || "None");
      setCervicalDischarge(existingLog.cervicalDischarge || "none");
      setMedications(existingLog.medications || []);
      setNotes(existingLog.notes || "");
    }
  }, [existingLog, dateStr]);

  const flowOptions: { level: FlowLevel; label: string; icon: string }[] = [
    { level: "none", label: "No Bleeding", icon: "⚪" },
    { level: "spotting", label: "Spotting", icon: "💧" },
    { level: "light", label: "Light", icon: "🩸" },
    { level: "medium", label: "Medium", icon: "🩸🩸" },
    { level: "heavy", label: "Heavy", icon: "🩸🩸🩸" },
  ];

  const symptomOptions = [
    "Cramps", "Headache", "Back pain", "Bloating", "Acne",
    "Breast tenderness", "Fatigue", "Appetite changes", "Nausea", "Dizziness", "Pelvic pressure"
  ];

  const moodOptions = [
    "Happy", "Calm", "Energetic", "Anxious", "Irritable", "Sad", "Moody", "Tired", "Focused", "Sensitive"
  ];

  const exerciseOptions = ["None", "Yoga & Stretch", "Walking", "Running", "Gym & Strength", "Dancing"];

  const dischargeOptions: { type: CervicalDischarge; label: string }[] = [
    { type: "none", label: "None" },
    { type: "dry", label: "Dry" },
    { type: "sticky", label: "Sticky" },
    { type: "creamy", label: "Creamy" },
    { type: "egg-white", label: "Egg-white (Clear)" },
    { type: "watery", label: "Watery" },
  ];

  const medicationOptions = [
    "Pain reliever (Paracetamol/Ibuprofen)", "Iron supplement", "Folic acid", "Contraceptive", "Sobolo / Herbal Tea", "Multivitamin"
  ];

  const toggleArrayItem = (list: string[], setList: (l: string[]) => void, item: string) => {
    if (list.includes(item)) {
      setList(list.filter((i) => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const handleSave = () => {
    onSaveLog({
      date: dateStr,
      flow,
      symptoms,
      moods,
      waterGlasses,
      sleepHours,
      stressLevel,
      exercise,
      cervicalDischarge,
      medications,
      notes,
    });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  return (
    <div className="space-y-6 pb-24 animate-fadeIn">
      {/* Toast Notification */}
      {savedToast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-[#C05E41] text-white px-5 py-3 rounded-full shadow-lg text-xs font-bold flex items-center space-x-2 animate-bounce">
          <Check className="w-4 h-4" />
          <span>Daily log saved for {formatFriendlyDate(dateStr)}!</span>
        </div>
      )}

      {/* Date Header */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] shadow-sm flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#9A948C] block">
            Logging For
          </span>
          <h2 className="text-base font-bold text-[#2D2D2D] dark:text-[#FAF9F6] flex items-center space-x-1.5 mt-0.5">
            <Calendar className="w-4 h-4 text-[#C05E41]" />
            <span>{formatFriendlyDate(dateStr)}</span>
          </h2>
        </div>

        <button
          onClick={handleSave}
          className="px-5 py-2.5 rounded-2xl bg-[#C05E41] hover:bg-[#A34A31] text-white text-xs font-bold shadow-md shadow-[#C05E41]/20 flex items-center space-x-1.5 transition-all"
        >
          <Save className="w-4 h-4" />
          <span>Save Log</span>
        </button>
      </div>

      {/* Flow Level */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-3">
        <div className="flex items-center space-x-2">
          <Droplets className="w-4 h-4 text-[#C05E41]" />
          <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest">
            Menstrual Flow Level
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {flowOptions.map((opt) => (
            <button
              key={opt.level}
              onClick={() => setFlow(opt.level)}
              className={`p-3.5 rounded-2xl border text-xs font-medium flex items-center space-x-2 transition-all ${
                flow === opt.level
                  ? "bg-[#C05E41] text-white border-[#C05E41] shadow-sm"
                  : "bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] border-[#E8E4DE] dark:border-[#3A3530] hover:border-[#C05E41]"
              }`}
            >
              <span>{opt.icon}</span>
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Symptoms */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Activity className="w-4 h-4 text-[#C05E41]" />
            <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest">
              Physical Symptoms
            </h3>
          </div>
          <span className="text-[10px] text-[#9A948C]">Select all that apply</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {symptomOptions.map((symptom) => {
            const isSelected = symptoms.includes(symptom);
            return (
              <button
                key={symptom}
                onClick={() => toggleArrayItem(symptoms, setSymptoms, symptom)}
                className={`px-3.5 py-2 rounded-2xl text-xs transition-all border ${
                  isSelected
                    ? "bg-[#C05E41] text-white border-[#C05E41] font-bold shadow-sm"
                    : "bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] border-[#E8E4DE] dark:border-[#3A3530] hover:border-[#C05E41]"
                }`}
              >
                {isSelected ? `✓ ${symptom}` : symptom}
              </button>
            );
          })}
        </div>
      </div>

      {/* Moods */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-3">
        <div className="flex items-center space-x-2">
          <Smile className="w-4 h-4 text-[#C05E41]" />
          <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest">
            Mood & Emotional State
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {moodOptions.map((mood) => {
            const isSelected = moods.includes(mood);
            return (
              <button
                key={mood}
                onClick={() => toggleArrayItem(moods, setMoods, mood)}
                className={`px-3.5 py-2 rounded-2xl text-xs transition-all border ${
                  isSelected
                    ? "bg-[#C05E41] text-white border-[#C05E41] font-bold shadow-sm"
                    : "bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] border-[#E8E4DE] dark:border-[#3A3530] hover:border-[#C05E41]"
                }`}
              >
                {isSelected ? `✓ ${mood}` : mood}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sleep & Stress */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Moon className="w-4 h-4 text-[#C05E41]" />
              <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest">
                Sleep Duration
              </h3>
            </div>
            <span className="text-xs font-bold text-[#C05E41]">{sleepHours} Hours</span>
          </div>

          <input
            type="range"
            min={0}
            max={12}
            value={sleepHours}
            onChange={(e) => setSleepHours(Number(e.target.value))}
            className="w-full accent-[#C05E41] cursor-pointer h-2 bg-[#E8E4DE] dark:bg-[#3A3530] rounded-lg"
          />
        </div>

        <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-3">
          <div className="flex items-center space-x-2">
            <Wind className="w-4 h-4 text-[#C05E41]" />
            <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest">
              Stress Level
            </h3>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(["low", "medium", "high"] as StressLevel[]).map((level) => (
              <button
                key={level}
                onClick={() => setStressLevel(level)}
                className={`py-2 px-2 rounded-2xl text-xs capitalize font-medium transition-all border ${
                  stressLevel === level
                    ? "bg-[#C05E41] text-white border-[#C05E41] shadow-sm font-bold"
                    : "bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] border-[#E8E4DE] dark:border-[#3A3530]"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Exercise & Cervical Fluid */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-4">
        <div>
          <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest mb-2">
            Exercise & Movement
          </h3>
          <div className="flex flex-wrap gap-2">
            {exerciseOptions.map((ex) => (
              <button
                key={ex}
                onClick={() => setExercise(ex)}
                className={`px-3.5 py-2 rounded-2xl text-xs border transition-all ${
                  exercise === ex
                    ? "bg-[#C05E41] text-white border-[#C05E41] font-bold"
                    : "bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] border-[#E8E4DE] dark:border-[#3A3530]"
                }`}
              >
                {ex}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest mb-2">
            Cervical Fluid Type
          </h3>
          <div className="flex flex-wrap gap-2">
            {dischargeOptions.map((opt) => (
              <button
                key={opt.type}
                onClick={() => setCervicalDischarge(opt.type)}
                className={`px-3.5 py-2 rounded-2xl text-xs border transition-all ${
                  cervicalDischarge === opt.type
                    ? "bg-[#C05E41] text-white border-[#C05E41] font-bold"
                    : "bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] border-[#E8E4DE] dark:border-[#3A3530]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Medications */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-3">
        <div className="flex items-center space-x-2">
          <Pill className="w-4 h-4 text-[#C05E41]" />
          <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest">
            Medications & Herbal Supplements
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {medicationOptions.map((med) => {
            const isSelected = medications.includes(med);
            return (
              <button
                key={med}
                onClick={() => toggleArrayItem(medications, setMedications, med)}
                className={`px-3.5 py-2 rounded-2xl text-xs transition-all border ${
                  isSelected
                    ? "bg-[#C05E41] text-white border-[#C05E41] font-bold shadow-sm"
                    : "bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] border-[#E8E4DE] dark:border-[#3A3530] hover:border-[#C05E41]"
                }`}
              >
                {isSelected ? `✓ ${med}` : med}
              </button>
            );
          })}
        </div>
      </div>

      {/* Personal Journal Notes */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-2">
        <div className="flex items-center space-x-2">
          <FileText className="w-4 h-4 text-[#C05E41]" />
          <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest">
            Private Notes & Reflections
          </h3>
        </div>

        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Write free-form notes on energy, appetite, skin, or personal feelings..."
          rows={3}
          className="w-full px-4 py-3 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] text-xs focus:outline-none focus:ring-2 focus:ring-[#C05E41] resize-none"
        />
      </div>

      {/* Save Button Bar */}
      <div className="pt-2">
        <button
          onClick={handleSave}
          className="w-full py-4 rounded-2xl bg-[#C05E41] hover:bg-[#A34A31] text-white font-bold text-xs shadow-lg shadow-[#C05E41]/20 flex items-center justify-center space-x-2 transition-all"
        >
          <Save className="w-4 h-4" />
          <span>Save Log Entry</span>
        </button>
      </div>
    </div>
  );
};
