import React, { useState } from "react";
import { UserProfile, DailyLog, PeriodEntry } from "../types";
import { ShieldCheck, Lock, Eye, Trash2, Download, CheckCircle2, FileText, AlertCircle, KeyRound, Sparkles } from "lucide-react";

interface PrivacyCenterViewProps {
  profile: UserProfile;
  periods: PeriodEntry[];
  logs: Record<string, DailyLog>;
  onExportCSV: () => void;
  onExportJSON: () => void;
  onDeleteAccount: () => void;
}

export function PrivacyCenterView({
  profile,
  periods,
  logs,
  onExportCSV,
  onExportJSON,
  onDeleteAccount,
}: PrivacyCenterViewProps) {
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);

  const totalLogsCount = Object.keys(logs).length;
  const totalPeriodsCount = periods.length;

  return (
    <div className="space-y-6 pb-24 animate-fadeIn">
      {/* Header */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-[#C05E41] flex items-center justify-center text-white shadow-md">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#9A948C] block">
              Data Protection & Autonomy
            </span>
            <h2 className="text-base font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">
              Akoma Privacy Center
            </h2>
          </div>
        </div>
        <p className="text-xs text-[#7D7872] dark:text-[#A8A29E] mt-3 leading-relaxed">
          Your reproductive health data is sacred. We treat your menstrual, symptom, and personal information with the highest standard of privacy, security, and ethical isolation.
        </p>
      </div>

      {/* Security Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white dark:bg-[#262320] p-4 rounded-2xl border border-[#F0EDE9] dark:border-[#3A3530] space-y-1.5">
          <div className="flex items-center space-x-2 text-[#C05E41]">
            <Lock className="w-4 h-4" />
            <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">User Isolation</h3>
          </div>
          <p className="text-[11px] text-[#7D7872] dark:text-[#A8A29E] leading-normal">
            Stored in Firebase Firestore under your unique authenticated UID with access rules enforcing strictly single-user permissions.
          </p>
        </div>

        <div className="bg-white dark:bg-[#262320] p-4 rounded-2xl border border-[#F0EDE9] dark:border-[#3A3530] space-y-1.5">
          <div className="flex items-center space-x-2 text-emerald-600">
            <CheckCircle2 className="w-4 h-4" />
            <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">No Data Selling</h3>
          </div>
          <p className="text-[11px] text-[#7D7872] dark:text-[#A8A29E] leading-normal">
            Your health records are never sold, shared with advertisers, or analyzed for commercial marketing.
          </p>
        </div>

        <div className="bg-white dark:bg-[#262320] p-4 rounded-2xl border border-[#F0EDE9] dark:border-[#3A3530] space-y-1.5">
          <div className="flex items-center space-x-2 text-sky-600">
            <KeyRound className="w-4 h-4" />
            <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">App PIN Lock</h3>
          </div>
          <p className="text-[11px] text-[#7D7872] dark:text-[#A8A29E] leading-normal">
            {profile.pinLock
              ? "4-Digit PIN protection is currently ACTIVE on this device."
              : "Optional 4-digit PIN lock available in Settings."}
          </p>
        </div>
      </div>

      {/* What Data We Store */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-4">
        <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest flex items-center space-x-2">
          <Eye className="w-4 h-4 text-[#C05E41]" />
          <span>What Data Akoma Health Stores</span>
        </h3>

        <div className="space-y-3 text-xs text-[#7D7872] dark:text-[#A8A29E]">
          <div className="p-3.5 rounded-2xl bg-[#FAF9F6] dark:bg-[#1E1C1A] border border-[#E8E4DE] dark:border-[#3A3530] flex justify-between items-center">
            <div>
              <span className="font-bold text-[#2D2D2D] dark:text-[#FAF9F6] block">
                Period History & Dates
              </span>
              <span className="text-[10px]">Used to calculate cycle length, average phase durations, and estimations.</span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-white dark:bg-[#262320] border text-[10px] font-bold text-[#C05E41]">
              {totalPeriodsCount} Recorded
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#FAF9F6] dark:bg-[#1E1C1A] border border-[#E8E4DE] dark:border-[#3A3530] flex justify-between items-center">
            <div>
              <span className="font-bold text-[#2D2D2D] dark:text-[#FAF9F6] block">
                Daily Symptom & Mood Logs
              </span>
              <span className="text-[10px]">Flow, symptoms, sleep, stress levels, exercise, and private notes.</span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-white dark:bg-[#262320] border text-[10px] font-bold text-[#C05E41]">
              {totalLogsCount} Days
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#FAF9F6] dark:bg-[#1E1C1A] border border-[#E8E4DE] dark:border-[#3A3530] flex justify-between items-center">
            <div>
              <span className="font-bold text-[#2D2D2D] dark:text-[#FAF9F6] block">
                Notification Preferences & Baseline Settings
              </span>
              <span className="text-[10px]">Custom reminder times, age range, cycle regularities, and theme choices.</span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-white dark:bg-[#262320] border text-[10px] font-bold text-emerald-600">
              Active Profile
            </span>
          </div>
        </div>
      </div>

      {/* Data Export Options */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-4">
        <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest flex items-center space-x-2">
          <Download className="w-4 h-4 text-[#C05E41]" />
          <span>Data Portability & Export</span>
        </h3>

        <p className="text-xs text-[#7D7872] dark:text-[#A8A29E] leading-relaxed">
          You own your health data. Download a complete personal backup anytime to share with your gynecologist or store offline.
        </p>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <button
            onClick={onExportCSV}
            className="p-3.5 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] hover:bg-[#F5F2EF] text-[#2D2D2D] dark:text-[#FAF9F6] text-xs font-bold flex items-center justify-center space-x-2 transition-all cursor-pointer"
          >
            <FileText className="w-4 h-4 text-emerald-600" />
            <span>Export CSV Sheet</span>
          </button>
          <button
            onClick={onExportJSON}
            className="p-3.5 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] hover:bg-[#F5F2EF] text-[#2D2D2D] dark:text-[#FAF9F6] text-xs font-bold flex items-center justify-center space-x-2 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4 text-sky-600" />
            <span>Export Full JSON</span>
          </button>
        </div>
      </div>

      {/* Right to Erasure / Danger Zone */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-3">
        <h3 className="text-xs font-bold text-rose-600 uppercase tracking-widest flex items-center space-x-2">
          <Trash2 className="w-4 h-4" />
          <span>Right to Erasure</span>
        </h3>

        <p className="text-xs text-[#7D7872] dark:text-[#A8A29E]">
          You can permanently delete your account and wipe all stored period logs, daily entries, and settings from our database instantly.
        </p>

        <button
          onClick={() => setShowConfirmDelete(true)}
          className="w-full py-3.5 rounded-2xl border border-rose-200 dark:border-rose-900 bg-rose-50/50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-400 font-bold text-xs hover:bg-rose-100/50 transition-all cursor-pointer mt-2"
        >
          Wipe Data & Delete My Account Permanently
        </button>
      </div>

      {/* Delete Modal */}
      {showConfirmDelete && (
        <div className="fixed inset-0 z-50 bg-[#2D2D2D]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] shadow-2xl space-y-4">
            <div className="flex items-center space-x-2 text-rose-600">
              <AlertCircle className="w-5 h-5" />
              <h3 className="text-base font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">Confirm Permanent Erasure</h3>
            </div>
            <p className="text-xs text-[#7D7872] dark:text-[#A8A29E] leading-relaxed">
              This action cannot be undone. All recorded periods, daily logs, reminders, and profile settings will be permanently erased from Firestore.
            </p>
            <div className="flex space-x-2 pt-2">
              <button
                onClick={() => setShowConfirmDelete(false)}
                className="flex-1 py-3 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6]"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowConfirmDelete(false);
                  onDeleteAccount();
                }}
                className="flex-1 py-3 rounded-2xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
