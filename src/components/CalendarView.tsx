import React, { useState } from "react";
import { UserProfile, PeriodEntry, DailyLog } from "../types";
import {
  formatDateString,
  formatFriendlyDate,
  generatePredictedPeriods,
  getFertileWindow,
  calculateCurrentCycleDay,
} from "../utils/cycleCalculations";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Edit3, ShieldAlert, Check, Plus } from "lucide-react";

interface CalendarViewProps {
  profile: UserProfile;
  periods: PeriodEntry[];
  logs: Record<string, DailyLog>;
  onUpdatePeriodStart: (newStartDate: string) => void;
  onOpenTrackDate: (dateStr: string) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  profile,
  periods,
  logs,
  onUpdatePeriodStart,
  onOpenTrackDate,
}) => {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [showEditModal, setShowEditModal] = useState<boolean>(false);
  const [tempPeriodStart, setTempPeriodStart] = useState<string>(profile.lastPeriodStart);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  // Generate calendar grid dates
  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 = Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const todayStr = formatDateString(new Date());

  // Predicted periods
  const predictedPeriods = generatePredictedPeriods(
    profile.lastPeriodStart,
    profile.avgCycleLength,
    profile.avgPeriodLength,
    6
  );

  // Fertile window
  const fertileWindow = getFertileWindow(profile.lastPeriodStart, profile.avgCycleLength);

  // Helper to check day status
  const getDayStatus = (dateStr: string) => {
    // 1. Confirmed period log or period entry
    const isLoggedPeriod = logs[dateStr]?.flow && logs[dateStr]?.flow !== "none";
    const isConfirmedPeriod = periods.some(
      (p) => p.isConfirmed && dateStr >= p.startDate && dateStr <= p.endDate
    );

    if (isLoggedPeriod || isConfirmedPeriod) {
      return "confirmed-period";
    }

    // 2. Predicted period
    const isPredicted = predictedPeriods.some(
      (p) => dateStr >= p.startDate && dateStr <= p.endDate
    );
    if (isPredicted) {
      return "predicted-period";
    }

    // 3. Fertile window
    if (dateStr >= fertileWindow.start && dateStr <= fertileWindow.end) {
      if (dateStr === fertileWindow.ovulationDay) {
        return "ovulation-day";
      }
      return "fertile-window";
    }

    return "normal";
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const handleSavePeriodStart = () => {
    onUpdatePeriodStart(tempPeriodStart);
    setShowEditModal(false);
  };

  return (
    <div className="space-y-6 pb-20 animate-fadeIn">
      {/* Disclaimer */}
      <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 rounded-2xl p-3 flex items-start space-x-2 text-[11px] text-amber-900 dark:text-amber-300">
        <ShieldAlert className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold">Calendar & Fertile Window Notice:</span> Predicted dates are estimates based on your average cycle length ({profile.avgCycleLength} days). They must not be relied upon as contraception or diagnosis.
        </div>
      </div>

      {/* Calendar Header Card */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <CalendarIcon className="w-5 h-5 text-[#C05E41]" />
            <h2 className="text-xl font-medium text-[#2D2D2D] dark:text-[#FAF9F6]">
              {monthNames[month]} {year}
            </h2>
          </div>

          <div className="flex items-center space-x-1">
            <button
              onClick={handlePrevMonth}
              className="p-2 rounded-xl bg-[#F5F2EF] dark:bg-[#322E2A] text-[#2D2D2D] dark:text-[#FAF9F6] hover:bg-[#E8E4DE] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentDate(new Date())}
              className="px-3 py-1.5 rounded-xl bg-[#F5F2EF] dark:bg-[#322E2A] text-xs font-bold text-[#C05E41] hover:bg-[#E8E4DE] transition-colors"
            >
              Today
            </button>
            <button
              onClick={handleNextMonth}
              className="p-2 rounded-xl bg-[#F5F2EF] dark:bg-[#322E2A] text-[#2D2D2D] dark:text-[#FAF9F6] hover:bg-[#E8E4DE] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Days of Week Header */}
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] uppercase tracking-widest font-bold text-[#9A948C]">
          <div>Sun</div>
          <div>Mon</div>
          <div>Tue</div>
          <div>Wed</div>
          <div>Thu</div>
          <div>Fri</div>
          <div>Sat</div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1.5 text-center">
          {/* Empty cells before 1st of month */}
          {Array.from({ length: firstDayOfMonth }).map((_, idx) => (
            <div key={`empty-${idx}`} className="h-10" />
          ))}

          {/* Month Days */}
          {Array.from({ length: daysInMonth }).map((_, idx) => {
            const dayNum = idx + 1;
            const dayDate = new Date(year, month, dayNum);
            const dateStr = formatDateString(dayDate);
            const status = getDayStatus(dateStr);
            const isToday = dateStr === todayStr;

            let cellBg = "bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] hover:bg-[#F5F2EF]";
            let borderStyle = "";

            if (status === "confirmed-period") {
              cellBg = "bg-[#C05E41] text-white font-bold shadow-sm rounded-full";
            } else if (status === "predicted-period") {
              cellBg = "bg-[#F5F2EF] dark:bg-[#322E2A] text-[#C05E41] border border-dashed border-[#C05E41] font-semibold";
            } else if (status === "ovulation-day") {
              cellBg = "bg-[#D97706] text-white font-bold shadow-sm rounded-full";
            } else if (status === "fertile-window") {
              cellBg = "bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-800";
            }

            if (isToday && status !== "confirmed-period" && status !== "ovulation-day") {
              borderStyle = "ring-2 ring-[#C05E41] bg-[#F5F2EF] text-[#C05E41] font-extrabold rounded-full";
            }

            return (
              <button
                key={dateStr}
                onClick={() => onOpenTrackDate(dateStr)}
                className={`h-10 rounded-2xl text-xs flex flex-col items-center justify-center transition-all ${cellBg} ${borderStyle}`}
              >
                <span>{dayNum}</span>
                {logs[dateStr]?.symptoms?.length ? (
                  <span className="w-1 h-1 rounded-full bg-[#C05E41] -mt-0.5" />
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="pt-4 border-t border-[#F0EDE9] dark:border-[#3A3530] flex flex-wrap gap-3 text-[11px] text-[#7D7872] dark:text-[#A8A29E]">
          <div className="flex items-center space-x-1.5">
            <div className="w-3 h-3 rounded-full bg-[#C05E41]"></div>
            <span>Logged Period</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <div className="w-3 h-3 rounded-md bg-[#F5F2EF] border border-dashed border-[#C05E41]"></div>
            <span>Predicted Period</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <div className="w-3 h-3 rounded-full bg-[#D97706]"></div>
            <span>Ovulation Day</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <div className="w-3 h-3 rounded-md bg-amber-100 border border-amber-300"></div>
            <span>Fertile Window</span>
          </div>
        </div>
      </div>

      {/* Edit Last Period Start Quick Control */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#9A948C] block">
            Most Recent Period Start
          </span>
          <span className="text-sm font-bold text-[#2D2D2D] dark:text-[#FAF9F6] block mt-0.5">
            {formatFriendlyDate(profile.lastPeriodStart)}
          </span>
        </div>
        <button
          onClick={() => {
            setTempPeriodStart(profile.lastPeriodStart);
            setShowEditModal(true);
          }}
          className="px-4 py-2.5 rounded-2xl bg-[#F5F2EF] dark:bg-[#322E2A] text-[#C05E41] border border-[#E8E4DE] dark:border-[#3A3530] text-xs font-bold hover:bg-[#E8E4DE] transition-colors flex items-center space-x-1.5"
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>Edit Start Date</span>
        </button>
      </div>

      {/* Cycle History Card */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-3">
        <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest">
          Cycle History
        </h3>

        <div className="space-y-2">
          {periods.slice(0, 5).map((entry) => (
            <div
              key={entry.id}
              className="p-3.5 rounded-2xl bg-[#FAF9F6] dark:bg-[#1E1C1A] border border-[#E8E4DE] dark:border-[#3A3530] flex items-center justify-between text-xs"
            >
              <div>
                <span className="font-bold text-[#2D2D2D] dark:text-[#FAF9F6] block">
                  {formatFriendlyDate(entry.startDate)} – {formatFriendlyDate(entry.endDate)}
                </span>
                <span className="text-[10px] text-[#7D7872] dark:text-[#A8A29E]">
                  {profile.avgPeriodLength} Bleeding Days • {profile.avgCycleLength} Days Cycle
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#F5F2EF] dark:bg-[#322E2A] text-[#C05E41]">
                Logged
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Date Modal */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 bg-stone-900/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white dark:bg-stone-900 rounded-3xl p-6 border border-stone-200 dark:border-stone-800 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">
              Update Period Start Date
            </h3>
            <p className="text-xs text-stone-600 dark:text-stone-400">
              Setting the exact start date recalibrates your predictions and cycle day countdown immediately.
            </p>

            <input
              type="date"
              value={tempPeriodStart}
              onChange={(e) => setTempPeriodStart(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
            />

            <div className="flex space-x-2 pt-2">
              <button
                onClick={() => setShowEditModal(false)}
                className="flex-1 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 text-xs font-semibold text-stone-600 dark:text-stone-300 hover:bg-stone-100"
              >
                Cancel
              </button>
              <button
                onClick={handleSavePeriodStart}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shadow-sm flex items-center justify-center space-x-1"
              >
                <Check className="w-4 h-4" />
                <span>Save Date</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
