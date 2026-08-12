/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { UserProfile, PeriodEntry, DailyLog } from "./types";
import { formatDateString } from "./utils/cycleCalculations";
import { Navigation } from "./components/Navigation";
import { DashboardView } from "./components/DashboardView";
import { CalendarView } from "./components/CalendarView";
import { TrackingView } from "./components/TrackingView";
import { InsightsView } from "./components/InsightsView";
import { EducationView } from "./components/EducationView";
import { ProfilePrivacyView } from "./components/ProfilePrivacyView";
import { OnboardingModal } from "./components/OnboardingModal";
import { PinLockScreen } from "./components/PinLockScreen";

export default function App() {
  const tenDaysAgo = new Date();
  tenDaysAgo.setDate(tenDaysAgo.getDate() - 10);
  const defaultLastPeriodStart = formatDateString(tenDaysAgo);

  const fiveDaysAgo = new Date(tenDaysAgo);
  fiveDaysAgo.setDate(fiveDaysAgo.getDate() + 4);

  // Initial State Load from LocalStorage
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem("akoma_profile");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved profile", e);
      }
    }
    return {
      name: "Abena",
      ageRange: "25-34",
      avgCycleLength: 28,
      avgPeriodLength: 5,
      lastPeriodStart: defaultLastPeriodStart,
      isRegular: true,
      goals: ["Period tracking", "Understanding my cycle", "Wellness tracking"],
      isOnboarded: false,
      pinLock: null,
      isLocked: false,
      lockTimeoutMinutes: 5,
      theme: "light",
      currency: "GHS",
      isPremium: false,
      notifications: {
        upcomingPeriod: true,
        periodStart: true,
        dailyTracking: true,
        medication: true,
        hydration: true,
        hideSensitivePreviews: false,
      },
    };
  });

  const [periods, setPeriods] = useState<PeriodEntry[]>(() => {
    const saved = localStorage.getItem("akoma_periods");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved periods", e);
      }
    }
    return [
      {
        id: "p-init-1",
        startDate: defaultLastPeriodStart,
        endDate: formatDateString(fiveDaysAgo),
        isConfirmed: true,
      },
    ];
  });

  const [logs, setLogs] = useState<Record<string, DailyLog>>(() => {
    const saved = localStorage.getItem("akoma_logs");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved logs", e);
      }
    }
    return {};
  });

  const [activeTab, setActiveTab] = useState<
    "home" | "calendar" | "track" | "insights" | "education" | "profile"
  >("home");

  const [selectedTrackDate, setSelectedTrackDate] = useState<string>(
    formatDateString(new Date())
  );

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem("akoma_profile", JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem("akoma_periods", JSON.stringify(periods));
  }, [periods]);

  useEffect(() => {
    localStorage.setItem("akoma_logs", JSON.stringify(logs));
  }, [logs]);

  // Apply dark class to html document
  useEffect(() => {
    if (profile.theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [profile.theme]);

  // Handlers
  const handleUpdateProfile = (updated: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...updated }));
  };

  const handleSaveLog = (logData: Partial<DailyLog>) => {
    const dateKey = logData.date || formatDateString(new Date());
    setLogs((prev) => {
      const existing = prev[dateKey] || {
        date: dateKey,
        flow: "none",
        symptoms: [],
        moods: [],
        waterGlasses: 0,
        sleepHours: 7,
        stressLevel: "low",
        exercise: "None",
        cervicalDischarge: "none",
        medications: [],
        notes: "",
      };

      const updatedLog = { ...existing, ...logData };

      // If user logged bleeding, automatically record/update current period entry
      if (logData.flow && logData.flow !== "none") {
        setPeriods((prevPeriods) => {
          const exists = prevPeriods.some((p) => p.startDate === dateKey);
          if (!exists) {
            const endDate = new Date(dateKey);
            endDate.setDate(endDate.getDate() + (profile.avgPeriodLength - 1));
            return [
              {
                id: `p-${dateKey}`,
                startDate: dateKey,
                endDate: formatDateString(endDate),
                isConfirmed: true,
              },
              ...prevPeriods,
            ];
          }
          return prevPeriods;
        });
      }

      return { ...prev, [dateKey]: updatedLog };
    });
  };

  const handleUpdatePeriodStart = (newStartDate: string) => {
    handleUpdateProfile({ lastPeriodStart: newStartDate });

    // Ensure period list updates
    setPeriods((prev) => {
      const endDate = new Date(newStartDate);
      endDate.setDate(endDate.getDate() + (profile.avgPeriodLength - 1));
      return [
        {
          id: `p-${newStartDate}`,
          startDate: newStartDate,
          endDate: formatDateString(endDate),
          isConfirmed: true,
        },
        ...prev.filter((p) => p.startDate !== newStartDate),
      ];
    });
  };

  const handleClearAllData = () => {
    localStorage.removeItem("akoma_profile");
    localStorage.removeItem("akoma_periods");
    localStorage.removeItem("akoma_logs");

    setProfile({
      name: "",
      ageRange: "25-34",
      avgCycleLength: 28,
      avgPeriodLength: 5,
      lastPeriodStart: formatDateString(new Date()),
      isRegular: true,
      goals: ["Period tracking"],
      isOnboarded: false,
      pinLock: null,
      isLocked: false,
      lockTimeoutMinutes: 5,
      theme: "light",
      currency: "GHS",
      isPremium: false,
      notifications: {
        upcomingPeriod: true,
        periodStart: true,
        dailyTracking: true,
        medication: true,
        hydration: true,
        hideSensitivePreviews: false,
      },
    });
    setPeriods([]);
    setLogs({});
  };

  const todayStr = formatDateString(new Date());

  return (
    <div className="min-h-screen bg-stone-100 dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-sans antialiased selection:bg-rose-500 selection:text-white transition-colors">
      {/* App Lock PIN Screen */}
      {profile.pinLock && profile.isLocked ? (
        <PinLockScreen
          correctPin={profile.pinLock}
          userName={profile.name}
          onUnlockSuccess={() => handleUpdateProfile({ isLocked: false })}
        />
      ) : (
        <>
          {/* Onboarding Flow if not completed */}
          {!profile.isOnboarded && (
            <OnboardingModal
              profile={profile}
              onComplete={(updated) => handleUpdateProfile(updated)}
            />
          )}

          {/* Mobile Shell Frame */}
          <div className="max-w-md mx-auto min-h-screen bg-stone-50 dark:bg-stone-900 shadow-xl border-x border-stone-200 dark:border-stone-800 flex flex-col relative">
            {/* Header */}
            <Navigation
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              isLocked={profile.isLocked}
              setIsLocked={(locked) => handleUpdateProfile({ isLocked: locked })}
              hasPin={Boolean(profile.pinLock)}
              theme={profile.theme}
              setTheme={(t) => handleUpdateProfile({ theme: t })}
              userName={profile.name}
            />

            {/* Main Content Area */}
            <main className="flex-1 p-4">
              {activeTab === "home" && (
                <DashboardView
                  profile={profile}
                  todayLog={logs[todayStr]}
                  onSaveLog={handleSaveLog}
                  onOpenTrack={() => {
                    setSelectedTrackDate(todayStr);
                    setActiveTab("track");
                  }}
                  onOpenCalendar={() => setActiveTab("calendar")}
                  onOpenEducation={() => setActiveTab("education")}
                />
              )}

              {activeTab === "calendar" && (
                <CalendarView
                  profile={profile}
                  periods={periods}
                  logs={logs}
                  onUpdatePeriodStart={handleUpdatePeriodStart}
                  onOpenTrackDate={(d) => {
                    setSelectedTrackDate(d);
                    setActiveTab("track");
                  }}
                />
              )}

              {activeTab === "track" && (
                <TrackingView
                  selectedDate={selectedTrackDate}
                  existingLog={logs[selectedTrackDate]}
                  onSaveLog={handleSaveLog}
                />
              )}

              {activeTab === "insights" && (
                <InsightsView profile={profile} logs={logs} periods={periods} />
              )}

              {activeTab === "education" && <EducationView />}

              {activeTab === "profile" && (
                <ProfilePrivacyView
                  profile={profile}
                  onUpdateProfile={handleUpdateProfile}
                  onClearAllData={handleClearAllData}
                />
              )}
            </main>
          </div>
        </>
      )}
    </div>
  );
}
