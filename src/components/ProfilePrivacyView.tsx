import React, { useState } from "react";
import { UserProfile, Reminder, PeriodEntry, DailyLog } from "../types";
import { RemindersManager } from "./RemindersManager";
import {
  User,
  Lock,
  ShieldCheck,
  Trash2,
  Download,
  Bell,
  Palette,
  Coins,
  Crown,
  Check,
  AlertTriangle,
  KeyRound,
  EyeOff,
  LogOut,
  Mail,
  FileSpreadsheet,
  Moon,
  Sun,
  Sparkles
} from "lucide-react";

interface ProfilePrivacyViewProps {
  profile: UserProfile;
  reminders: Reminder[];
  periods: PeriodEntry[];
  logs: Record<string, DailyLog>;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onSaveReminder: (reminder: Reminder) => void;
  onDeleteReminder: (id: string) => void;
  onSignOut: () => void;
  onDeleteAccount: () => void;
}

export const ProfilePrivacyView: React.FC<ProfilePrivacyViewProps> = ({
  profile,
  reminders,
  periods,
  logs,
  onUpdateProfile,
  onSaveReminder,
  onDeleteReminder,
  onSignOut,
  onDeleteAccount,
}) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showPinSetup, setShowPinSetup] = useState(false);
  const [newPinInput, setNewPinInput] = useState("");

  const [name, setName] = useState(profile.name);
  const [ageRange, setAgeRange] = useState(profile.ageRange);
  const [avgCycleLength, setAvgCycleLength] = useState(profile.avgCycleLength);
  const [avgPeriodLength, setAvgPeriodLength] = useState(profile.avgPeriodLength);

  const handleSaveProfileInfo = () => {
    onUpdateProfile({
      name: name.trim() || "User",
      ageRange,
      avgCycleLength,
      avgPeriodLength,
    });
  };

  const handleSavePin = () => {
    if (newPinInput.length === 4) {
      onUpdateProfile({ pinLock: newPinInput, isLocked: false });
      setShowPinSetup(false);
      setNewPinInput("");
    }
  };

  const handleRemovePin = () => {
    onUpdateProfile({ pinLock: null, isLocked: false });
  };

  const handleToggleNotification = (key: keyof UserProfile["notifications"]) => {
    onUpdateProfile({
      notifications: {
        ...profile.notifications,
        [key]: !profile.notifications[key],
      },
    });
  };

  const exportDataJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ profile, periods, logs }, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `akoma_health_data_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const exportDataCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,Date,Flow,Symptoms,Moods,WaterGlasses,SleepHours,StressLevel,Notes\n";
    (Object.values(logs) as DailyLog[]).forEach((log) => {
      const row = `"${log.date}","${log.flow}","${(log.symptoms || []).join(";")}","${(log.moods || []).join(";")}","${log.waterGlasses || 0}","${log.sleepHours || 0}","${log.stressLevel || "low"}","${(log.notes || "").replace(/"/g, '""')}"`;
      csvContent += row + "\n";
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `akoma_wellness_history_${new Date().toISOString().slice(0, 10)}.csv`);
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
            Settings & Security
          </span>
          <h2 className="text-base font-bold text-[#2D2D2D] dark:text-[#FAF9F6] flex items-center space-x-2 mt-0.5">
            <User className="w-5 h-5 text-[#C05E41]" />
            <span>Profile & Settings</span>
          </h2>
        </div>

        <button
          onClick={handleSaveProfileInfo}
          className="px-4 py-2.5 rounded-2xl bg-[#C05E41] hover:bg-[#A34A31] text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
        >
          Save Changes
        </button>
      </div>

      {/* Account Info Bar */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-[#C05E41] flex items-center justify-center text-white font-bold text-base">
            {profile.name ? profile.name[0].toUpperCase() : "A"}
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">{profile.name}</h3>
            <p className="text-xs text-[#7D7872] dark:text-[#A8A29E] flex items-center space-x-1 mt-0.5">
              <Mail className="w-3.5 h-3.5 text-[#9A948C]" />
              <span>{profile.email || "Authenticated Account"}</span>
            </p>
          </div>
        </div>

        <button
          onClick={onSignOut}
          className="px-3.5 py-2 rounded-2xl bg-[#FAF9F6] dark:bg-[#1E1C1A] border border-[#E8E4DE] dark:border-[#3A3530] text-[#C05E41] font-bold text-xs hover:bg-[#F5F2EF] transition-all flex items-center space-x-1.5 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Personal Info & Baseline Settings */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-4">
        <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest">
          Personal Cycle Baseline
        </h3>

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-[#7D7872] dark:text-[#A8A29E] mb-1">
              Name or Nickname
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] text-xs focus:outline-none focus:ring-2 focus:ring-[#C05E41]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#7D7872] dark:text-[#A8A29E] mb-1">
                Avg Cycle ({avgCycleLength} days)
              </label>
              <input
                type="range"
                min={21}
                max={38}
                value={avgCycleLength}
                onChange={(e) => setAvgCycleLength(Number(e.target.value))}
                className="w-full accent-[#C05E41] h-2 bg-[#E8E4DE] dark:bg-[#3A3530] rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#7D7872] dark:text-[#A8A29E] mb-1">
                Avg Period ({avgPeriodLength} days)
              </label>
              <input
                type="range"
                min={2}
                max={10}
                value={avgPeriodLength}
                onChange={(e) => setAvgPeriodLength(Number(e.target.value))}
                className="w-full accent-[#C05E41] h-2 bg-[#E8E4DE] dark:bg-[#3A3530] rounded-lg cursor-pointer"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#7D7872] dark:text-[#A8A29E] mb-1">
              Cycle Regularity
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onUpdateProfile({ isRegular: true })}
                className={`py-2.5 rounded-2xl text-xs font-bold border transition-all ${
                  profile.isRegular
                    ? "bg-[#C05E41] text-white border-[#C05E41]"
                    : "bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#7D7872] dark:text-[#A8A29E] border-[#E8E4DE] dark:border-[#3A3530]"
                }`}
              >
                Regular Cycles
              </button>
              <button
                type="button"
                onClick={() => onUpdateProfile({ isRegular: false })}
                className={`py-2.5 rounded-2xl text-xs font-bold border transition-all ${
                  !profile.isRegular
                    ? "bg-[#C05E41] text-white border-[#C05E41]"
                    : "bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#7D7872] dark:text-[#A8A29E] border-[#E8E4DE] dark:border-[#3A3530]"
                }`}
              >
                Irregular Cycles
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Working Reminders Manager */}
      <RemindersManager
        reminders={reminders}
        onSaveReminder={onSaveReminder}
        onDeleteReminder={onDeleteReminder}
        discreetPreviews={profile.notifications.hideSensitivePreviews}
      />

      {/* Language & Regional Settings */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-4">
        <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest flex items-center space-x-2">
          <Coins className="w-4 h-4 text-[#C05E41]" />
          <span>Language & Regional Settings</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#7D7872] dark:text-[#A8A29E] mb-1">
              App Language
            </label>
            <select
              value={profile.language || "en"}
              onChange={(e) => onUpdateProfile({ language: e.target.value as any })}
              className="w-full px-3 py-2.5 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#C05E41]"
            >
              <option value="en">English (Default)</option>
              <option value="tw">Twi / Akan (West Africa)</option>
              <option value="ha">Hausa</option>
              <option value="fr">Français (French)</option>
              <option value="ar">العربية (Arabic)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#7D7872] dark:text-[#A8A29E] mb-1">
              Currency Preference
            </label>
            <select
              value={profile.currency || "GHS"}
              onChange={(e) => onUpdateProfile({ currency: e.target.value })}
              className="w-full px-3 py-2.5 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#C05E41]"
            >
              <option value="GHS">Ghanaian Cedi (GH₵)</option>
              <option value="NGN">Nigerian Naira (₦)</option>
              <option value="KES">Kenyan Shilling (KSh)</option>
              <option value="XOF">CFA Franc (CFA)</option>
              <option value="USD">US Dollar ($)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Calendar & Native Health Platform Integration */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-4">
        <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-[#C05E41]" />
          <span>Integrations & Health Bridges</span>
        </h3>

        <div className="space-y-3">
          <div className="p-4 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] flex items-center justify-between">
            <div>
              <h4 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">Apple Health / Health Connect</h4>
              <p className="text-[10px] text-[#7D7872] dark:text-[#A8A29E]">Modular bi-directional cycle data sync (Disabled by default)</p>
            </div>
            <button
              onClick={() => alert("Health Platform integration bridge ready. Permissions are requested only when toggled on mobile device.")}
              className="px-3 py-1.5 rounded-xl bg-white dark:bg-[#262320] border border-[#E8E4DE] dark:border-[#3A3530] text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] hover:border-[#C05E41]"
            >
              Configure
            </button>
          </div>
        </div>
      </div>

      {/* Privacy & Security Center */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-4">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-[#C05E41]" />
          <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest">
            Privacy & Security
          </h3>
        </div>

        <div className="p-4 bg-[#FAF9F6] dark:bg-[#1E1C1A] rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] text-xs text-[#7D7872] dark:text-[#A8A29E] space-y-1">
          <span className="font-bold block text-[#2D2D2D] dark:text-[#FAF9F6]">Strict Data Isolation:</span>
          <p className="leading-relaxed">
            Your records are stored securely under your authenticated Firebase UID and protected by encrypted Firestore access control rules.
          </p>
        </div>

        {/* PIN App Lock */}
        <div className="p-4 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <KeyRound className="w-4 h-4 text-[#C05E41]" />
              <div>
                <h4 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">
                  4-Digit App PIN Lock
                </h4>
                <p className="text-[10px] text-[#9A948C]">
                  {profile.pinLock ? "PIN Protection Active" : "No PIN set"}
                </p>
              </div>
            </div>

            {profile.pinLock ? (
              <button
                onClick={handleRemovePin}
                className="px-3.5 py-2 rounded-2xl bg-[#F5F2EF] dark:bg-[#322E2A] text-[#2D2D2D] dark:text-[#FAF9F6] text-xs font-bold hover:bg-[#E8E4DE]"
              >
                Remove PIN
              </button>
            ) : (
              <button
                onClick={() => setShowPinSetup(true)}
                className="px-3.5 py-2 rounded-2xl bg-[#C05E41] text-white text-xs font-bold hover:bg-[#A34A31]"
              >
                Set PIN
              </button>
            )}
          </div>

          {showPinSetup && (
            <div className="p-4 bg-[#FAF9F6] dark:bg-[#1E1C1A] rounded-2xl space-y-2 border border-[#E8E4DE] dark:border-[#3A3530]">
              <label className="block text-[11px] font-semibold text-[#7D7872] dark:text-[#A8A29E]">
                Enter New 4-Digit PIN
              </label>
              <div className="flex space-x-2">
                <input
                  type="password"
                  maxLength={4}
                  value={newPinInput}
                  onChange={(e) => setNewPinInput(e.target.value.replace(/\D/g, ""))}
                  placeholder="e.g. 1234"
                  className="flex-1 px-3 py-2 rounded-xl border border-[#E8E4DE] dark:border-[#3A3530] bg-white dark:bg-[#262320] text-[#2D2D2D] dark:text-[#FAF9F6] text-sm tracking-widest text-center focus:outline-none focus:ring-2 focus:ring-[#C05E41]"
                />
                <button
                  onClick={handleSavePin}
                  disabled={newPinInput.length !== 4}
                  className="px-4 py-2 rounded-xl bg-[#C05E41] disabled:opacity-50 text-white font-bold text-xs"
                >
                  Save PIN
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sensitive Notification Preview Toggle */}
        <div className="p-4 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <EyeOff className="w-4 h-4 text-[#9A948C]" />
            <div>
              <h4 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">
                Discreet Previews on Lock Screen
              </h4>
              <p className="text-[10px] text-[#9A948C]">
                Mask sensitive health labels on notifications
              </p>
            </div>
          </div>

          <input
            type="checkbox"
            checked={profile.notifications.hideSensitivePreviews}
            onChange={() => handleToggleNotification("hideSensitivePreviews")}
            className="w-4 h-4 accent-[#C05E41] rounded cursor-pointer"
          />
        </div>
      </div>

      {/* Theme & Appearance */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Palette className="w-4 h-4 text-[#C05E41]" />
            <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest">
              Appearance Theme
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            onClick={() => onUpdateProfile({ theme: "light" })}
            className={`p-3 rounded-2xl border text-xs font-bold flex items-center justify-center space-x-2 ${
              profile.theme === "light"
                ? "bg-[#C05E41] text-white border-[#C05E41]"
                : "bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] border-[#E8E4DE] dark:border-[#3A3530]"
            }`}
          >
            <Sun className="w-4 h-4" />
            <span>Light Sand</span>
          </button>
          <button
            onClick={() => onUpdateProfile({ theme: "dark" })}
            className={`p-3 rounded-2xl border text-xs font-bold flex items-center justify-center space-x-2 ${
              profile.theme === "dark"
                ? "bg-[#C05E41] text-white border-[#C05E41]"
                : "bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] border-[#E8E4DE] dark:border-[#3A3530]"
            }`}
          >
            <Moon className="w-4 h-4" />
            <span>Dark Atmosphere</span>
          </button>
        </div>
      </div>

      {/* Data Export Center */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-3">
        <div className="flex items-center space-x-2">
          <Download className="w-4 h-4 text-[#C05E41]" />
          <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest">
            Export My Data
          </h3>
        </div>

        <p className="text-xs text-[#7D7872] dark:text-[#A8A29E]">
          Download a complete personal copy of your period logs, symptom history, and cycle notes anytime.
        </p>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <button
            onClick={exportDataCSV}
            className="p-3 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] hover:bg-[#F5F2EF] text-[#2D2D2D] dark:text-[#FAF9F6] text-xs font-bold flex items-center justify-center space-x-2"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={exportDataJSON}
            className="p-3 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] hover:bg-[#F5F2EF] text-[#2D2D2D] dark:text-[#FAF9F6] text-xs font-bold flex items-center justify-center space-x-2"
          >
            <Download className="w-4 h-4 text-sky-600" />
            <span>Export JSON</span>
          </button>
        </div>
      </div>

      {/* Account Deletion */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-3">
        <h3 className="text-xs font-bold text-rose-600 uppercase tracking-widest">
          Danger Zone
        </h3>

        <button
          onClick={() => setShowDeleteConfirm(true)}
          className="w-full p-4 rounded-2xl border border-rose-200 dark:border-rose-900 bg-rose-50/50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-400 hover:bg-rose-100/50 text-xs font-bold flex items-center justify-center space-x-2 transition-colors cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
          <span>Permanently Delete Account & Wipe Data</span>
        </button>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 bg-[#2D2D2D]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] shadow-2xl space-y-4">
            <div className="flex items-center space-x-2 text-[#C05E41]">
              <AlertTriangle className="w-5 h-5" />
              <h3 className="text-base font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">Delete Account & All Data?</h3>
            </div>

            <p className="text-xs text-[#7D7872] dark:text-[#A8A29E] leading-relaxed">
              This will permanently delete your user profile, period history, daily logs, and reminders from our database, and close your account.
            </p>

            <div className="flex space-x-2 pt-2">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 py-3 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6]"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  onDeleteAccount();
                }}
                className="flex-1 py-3 rounded-2xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
              >
                Delete Account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
