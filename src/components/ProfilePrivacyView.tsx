import React, { useState } from "react";
import { UserProfile } from "../types";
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
} from "lucide-react";

interface ProfilePrivacyViewProps {
  profile: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onClearAllData: () => void;
}

export const ProfilePrivacyView: React.FC<ProfilePrivacyViewProps> = ({
  profile,
  onUpdateProfile,
  onClearAllData,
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
            <span>Profile & Privacy Center</span>
          </h2>
        </div>

        <button
          onClick={handleSaveProfileInfo}
          className="px-4 py-2.5 rounded-2xl bg-[#C05E41] hover:bg-[#A34A31] text-white font-bold text-xs shadow-sm transition-colors"
        >
          Save Changes
        </button>
      </div>

      {/* Premium Upgrade Banner */}
      <div className="bg-gradient-to-r from-[#C05E41] via-[#A34A31] to-[#2D2D2D] text-white rounded-[32px] p-6 shadow-md relative overflow-hidden">
        <div className="flex items-start justify-between">
          <div className="space-y-1 max-w-xs">
            <div className="flex items-center space-x-1.5 text-[#F5F2EF] text-[10px] font-bold uppercase tracking-widest">
              <Crown className="w-4 h-4 text-amber-300" />
              <span>Akoma Premium Tier</span>
            </div>
            <h3 className="text-base font-bold">GH₵ 15.00 / month</h3>
            <p className="text-xs text-[#FAF9F6]/90 leading-relaxed pt-1">
              Unlock advanced cycle statistics, encrypted cloud backup, custom PDF doctor reports, and priority AI wellness coaching.
            </p>
          </div>

          <button
            onClick={() => onUpdateProfile({ isPremium: !profile.isPremium })}
            className="px-4 py-2.5 rounded-2xl bg-[#FAF9F6] text-[#2D2D2D] font-bold text-xs shadow-sm hover:bg-[#E8E4DE] transition-all flex-shrink-0"
          >
            {profile.isPremium ? "Active Plan" : "Upgrade Plan"}
          </button>
        </div>
      </div>

      {/* Personal Info Settings */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-4">
        <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest">
          Personal Baseline Info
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
        </div>
      </div>

      {/* Privacy & Security Center */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-4">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-[#C05E41]" />
          <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest">
            Privacy & Security Center
          </h3>
        </div>

        <div className="p-4 bg-[#FAF9F6] dark:bg-[#1E1C1A] rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] text-xs text-[#7D7872] dark:text-[#A8A29E] space-y-1">
          <span className="font-bold block text-[#2D2D2D] dark:text-[#FAF9F6]">Our Privacy Pledge:</span>
          <p className="leading-relaxed">
            Your health records are stored locally on your device. We do not sell or monetize personal reproductive health data under any circumstances.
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
                  {profile.pinLock ? "PIN Protection Active" : "No PIN set (anyone with your phone can view)"}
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
                Discreet Notification Previews
              </h4>
              <p className="text-[10px] text-[#9A948C]">
                Hides words like "period" or "ovulation" on your lock screen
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

      {/* Notifications Customization */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-3">
        <div className="flex items-center space-x-2">
          <Bell className="w-4 h-4 text-[#C05E41]" />
          <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest">
            Discreet Reminders & Alerts
          </h3>
        </div>

        <div className="space-y-2 pt-1 text-xs">
          {[
            { key: "upcomingPeriod", label: "Upcoming Period Alert (2 Days Before)" },
            { key: "periodStart", label: "Period Start Confirmation Alert" },
            { key: "dailyTracking", label: "Daily Evening Wellness Tracking Reminder" },
            { key: "medication", label: "Medication & Supplement Reminders" },
            { key: "hydration", label: "Hydration & Water Check-ins" },
          ].map((item) => (
            <div
              key={item.key}
              className="p-3.5 rounded-2xl bg-[#FAF9F6] dark:bg-[#1E1C1A] border border-[#E8E4DE] dark:border-[#3A3530] flex items-center justify-between"
            >
              <span className="text-[#2D2D2D] dark:text-[#FAF9F6] font-medium">{item.label}</span>
              <input
                type="checkbox"
                checked={(profile.notifications as any)[item.key]}
                onChange={() => handleToggleNotification(item.key as any)}
                className="w-4 h-4 accent-[#C05E41] rounded cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Data Management & Permanent Delete */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-3">
        <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest">
          Data Management
        </h3>

        <div className="pt-1">
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="w-full p-4 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#C05E41] hover:bg-[#F5F2EF] text-xs font-bold flex items-center justify-center space-x-2 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            <span>Delete All Personal Data From Device</span>
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 bg-[#2D2D2D]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] shadow-2xl space-y-4">
            <div className="flex items-center space-x-2 text-[#C05E41]">
              <AlertTriangle className="w-5 h-5" />
              <h3 className="text-base font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">Wipe All Personal Data?</h3>
            </div>

            <p className="text-xs text-[#7D7872] dark:text-[#A8A29E] leading-relaxed">
              This action cannot be undone. All your logged cycle history, symptom entries, and baseline settings will be permanently erased.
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
                  onClearAllData();
                  setShowDeleteConfirm(false);
                }}
                className="flex-1 py-3 rounded-2xl bg-[#C05E41] text-white text-xs font-bold hover:bg-[#A34A31]"
              >
                Erase All Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
