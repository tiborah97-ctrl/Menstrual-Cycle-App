import React, { useState } from "react";
import { UserProfile, DailyLog, PeriodEntry } from "../types";
import { analyzeLogs, formatFriendlyDate } from "../utils/cycleCalculations";
import {
  BarChart3,
  TrendingUp,
  AlertTriangle,
  Download,
  FileSpreadsheet,
  Printer,
  ShieldCheck,
  Calendar,
  Activity,
  Smile,
} from "lucide-react";

interface InsightsViewProps {
  profile: UserProfile;
  logs: Record<string, DailyLog>;
  periods: PeriodEntry[];
}

export const InsightsView: React.FC<InsightsViewProps> = ({ profile, logs, periods }) => {
  const analysis = analyzeLogs(logs);
  const [showExportModal, setShowExportModal] = useState(false);

  // Irregular pattern check
  const isCycleIrregular =
    profile.avgCycleLength < 21 ||
    profile.avgCycleLength > 35 ||
    profile.avgPeriodLength > 8 ||
    !profile.isRegular;

  const exportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ profile, periods, logs }, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `akoma_cycle_report_${profile.name || "user"}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const exportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,Date,Flow,Symptoms,Moods,WaterGlasses,SleepHours,Notes\n";
    (Object.values(logs) as DailyLog[]).forEach((log) => {
      const row = `"${log.date}","${log.flow}","${log.symptoms.join(";")}","${log.moods.join(";")}","${log.waterGlasses}","${log.sleepHours}","${(log.notes || "").replace(/"/g, '""')}"`;
      csvContent += row + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `akoma_health_logs_${profile.name || "user"}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div className="space-y-6 pb-24 animate-fadeIn">
      {/* Header */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] shadow-sm flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#9A948C] block">
            Analytics
          </span>
          <h2 className="text-base font-bold text-[#2D2D2D] dark:text-[#FAF9F6] flex items-center space-x-2 mt-0.5">
            <BarChart3 className="w-5 h-5 text-[#C05E41]" />
            <span>Cycle Insights & Patterns</span>
          </h2>
        </div>

        <button
          onClick={() => setShowExportModal(true)}
          className="px-4 py-2 rounded-2xl bg-[#F5F2EF] dark:bg-[#322E2A] text-[#C05E41] border border-[#E8E4DE] dark:border-[#3A3530] text-xs font-bold hover:bg-[#E8E4DE] transition-colors flex items-center space-x-1.5"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export</span>
        </button>
      </div>

      {/* Pattern Cautious Disclaimer Alert */}
      {isCycleIrregular && (
        <div className="bg-[#F5F2EF] dark:bg-[#322E2A] border border-[#E8E4DE] dark:border-[#44403C] rounded-[32px] p-5 flex items-start space-x-3 text-xs text-[#7D7872] dark:text-[#D6D3D1]">
          <AlertTriangle className="w-5 h-5 text-[#C05E41] flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">Pattern Notice</h4>
            <p className="mt-0.5 leading-relaxed">
              Your recent cycles show variation from your typical pattern. If you experience unexpected symptoms or discomfort, please consult a healthcare professional.
            </p>
          </div>
        </div>
      )}

      {/* Key Cycle Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white dark:bg-[#262320] rounded-[32px] p-5 border border-[#F0EDE9] dark:border-[#3A3530]">
          <span className="text-[10px] font-bold text-[#9A948C] block uppercase tracking-widest">Avg Cycle Length</span>
          <span className="text-xl font-bold text-[#2D2D2D] dark:text-[#FAF9F6] block mt-1">
            {profile.avgCycleLength} Days
          </span>
          <span className="text-[10px] text-[#7D7872] dark:text-[#A8A29E]">Range: 21–35 days</span>
        </div>

        <div className="bg-white dark:bg-[#262320] rounded-[32px] p-5 border border-[#F0EDE9] dark:border-[#3A3530]">
          <span className="text-[10px] font-bold text-[#9A948C] block uppercase tracking-widest">Period Duration</span>
          <span className="text-xl font-bold text-[#C05E41] block mt-1">
            {profile.avgPeriodLength} Days
          </span>
          <span className="text-[10px] text-[#7D7872] dark:text-[#A8A29E]">Typical: 3–7 days</span>
        </div>

        <div className="bg-white dark:bg-[#262320] rounded-[32px] p-5 border border-[#F0EDE9] dark:border-[#3A3530]">
          <span className="text-[10px] font-bold text-[#9A948C] block uppercase tracking-widest">Variability</span>
          <span className="text-xl font-bold text-[#2D2D2D] dark:text-[#FAF9F6] block mt-1">
            {profile.isRegular ? "± 1-2 Days" : "± 5+ Days"}
          </span>
          <span className="text-[10px] text-[#7D7872] dark:text-[#A8A29E]">{profile.isRegular ? "Regular" : "Irregular"}</span>
        </div>

        <div className="bg-white dark:bg-[#262320] rounded-[32px] p-5 border border-[#F0EDE9] dark:border-[#3A3530]">
          <span className="text-[10px] font-bold text-[#9A948C] block uppercase tracking-widest">Logged Entries</span>
          <span className="text-xl font-bold text-[#C05E41] block mt-1">
            {analysis.totalLoggedDays} Days
          </span>
          <span className="text-[10px] text-[#7D7872] dark:text-[#A8A29E]">Active logs</span>
        </div>
      </div>

      {/* Top Symptoms Breakdown */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-4">
        <div className="flex items-center space-x-2">
          <Activity className="w-4 h-4 text-[#C05E41]" />
          <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest">
            Common Symptoms
          </h3>
        </div>

        {analysis.topSymptoms.length === 0 ? (
          <p className="text-xs text-[#7D7872] dark:text-[#A8A29E] py-3">No symptoms logged yet. Keep tracking daily to unlock trends.</p>
        ) : (
          <div className="space-y-3">
            {analysis.topSymptoms.map((symptom) => {
              const percentage = Math.round((symptom.count / Math.max(1, analysis.totalLoggedDays)) * 100);
              return (
                <div key={symptom.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium text-[#2D2D2D] dark:text-[#FAF9F6]">
                    <span>{symptom.name}</span>
                    <span className="text-[#9A948C] text-[11px]">{symptom.count} times ({percentage}%)</span>
                  </div>
                  <div className="w-full bg-[#FAF9F6] dark:bg-[#1E1C1A] h-2.5 rounded-full overflow-hidden border border-[#E8E4DE] dark:border-[#3A3530]">
                    <div
                      className="bg-[#C05E41] h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, percentage * 2)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Top Moods Breakdown */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-4">
        <div className="flex items-center space-x-2">
          <Smile className="w-4 h-4 text-[#C05E41]" />
          <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest">
            Frequent Moods
          </h3>
        </div>

        {analysis.topMoods.length === 0 ? (
          <p className="text-xs text-[#7D7872] dark:text-[#A8A29E] py-3">No mood entries logged yet.</p>
        ) : (
          <div className="space-y-3">
            {analysis.topMoods.map((mood) => {
              const percentage = Math.round((mood.count / Math.max(1, analysis.totalLoggedDays)) * 100);
              return (
                <div key={mood.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium text-[#2D2D2D] dark:text-[#FAF9F6]">
                    <span>{mood.name}</span>
                    <span className="text-[#9A948C] text-[11px]">{mood.count} times ({percentage}%)</span>
                  </div>
                  <div className="w-full bg-[#FAF9F6] dark:bg-[#1E1C1A] h-2.5 rounded-full overflow-hidden border border-[#E8E4DE] dark:border-[#3A3530]">
                    <div
                      className="bg-[#C05E41] h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, percentage * 2)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Average Wellness Averages */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-3">
        <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest">
          Wellness Baseline
        </h3>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <div className="p-4 rounded-2xl bg-[#FAF9F6] dark:bg-[#1E1C1A] border border-[#E8E4DE] dark:border-[#3A3530]">
            <span className="text-[10px] text-[#9A948C] font-bold uppercase tracking-widest block">Avg Hydration</span>
            <span className="text-sm font-bold text-[#C05E41] block mt-0.5">
              {analysis.avgWaterGlasses} Glasses / Day
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF9F6] dark:bg-[#1E1C1A] border border-[#E8E4DE] dark:border-[#3A3530]">
            <span className="text-[10px] text-[#9A948C] font-bold uppercase tracking-widest block">Avg Sleep</span>
            <span className="text-sm font-bold text-[#C05E41] block mt-0.5">
              {analysis.avgSleepHours} Hours / Night
            </span>
          </div>
        </div>
      </div>

      {/* Export Modal */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 bg-[#2D2D2D]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] shadow-2xl space-y-5">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-[#C05E41]" />
              <h3 className="text-base font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">
                Export Medical & Cycle Summary
              </h3>
            </div>

            <p className="text-xs text-[#7D7872] dark:text-[#A8A29E]">
              Download your full historical report to share with your healthcare provider during consultation.
            </p>

            <div className="space-y-2 pt-2">
              <button
                onClick={exportCSV}
                className="w-full p-4 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] hover:bg-[#FAF9F6] flex items-center justify-between text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] transition-colors"
              >
                <div className="flex items-center space-x-2.5">
                  <FileSpreadsheet className="w-4 h-4 text-[#C05E41]" />
                  <span>Export Spreadsheet (CSV)</span>
                </div>
                <Download className="w-4 h-4" />
              </button>

              <button
                onClick={exportJSON}
                className="w-full p-4 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] hover:bg-[#FAF9F6] flex items-center justify-between text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] transition-colors"
              >
                <div className="flex items-center space-x-2.5">
                  <Download className="w-4 h-4 text-[#C05E41]" />
                  <span>Export Full JSON Data</span>
                </div>
                <Download className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={() => setShowExportModal(false)}
              className="w-full py-3 rounded-2xl bg-[#F5F2EF] dark:bg-[#322E2A] text-[#2D2D2D] dark:text-[#FAF9F6] text-xs font-bold"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
