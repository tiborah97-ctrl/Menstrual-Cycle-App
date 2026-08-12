import React, { useState, useEffect } from "react";
import { onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import { auth, signOut, deleteUser } from "./lib/firebase";
import { 
  fetchUserProfile, 
  saveUserProfile, 
  fetchUserPeriods, 
  savePeriodEntry, 
  deletePeriodEntry, 
  fetchUserDailyLogs, 
  saveDailyLog, 
  deleteDailyLog, 
  fetchUserReminders, 
  saveReminder, 
  deleteReminder, 
  wipeAllUserData, 
  defaultUserProfile 
} from "./lib/dataService";
import { UserProfile, PeriodEntry, DailyLog, Reminder } from "./types";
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
import { AuthView } from "./components/AuthView";
import { Heart, Loader2 } from "lucide-react";

export default function App() {
  const [authUser, setAuthUser] = useState<FirebaseUser | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [dataLoading, setDataLoading] = useState<boolean>(false);

  // App State
  const [profile, setProfile] = useState<UserProfile>({
    name: "User",
    ...defaultUserProfile,
  });
  const [periods, setPeriods] = useState<PeriodEntry[]>([]);
  const [logs, setLogs] = useState<Record<string, DailyLog>>({});
  const [reminders, setReminders] = useState<Reminder[]>([]);

  const [activeTab, setActiveTab] = useState<
    "home" | "calendar" | "track" | "insights" | "education" | "profile"
  >("home");

  const [selectedTrackDate, setSelectedTrackDate] = useState<string>(
    formatDateString(new Date())
  );

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setAuthUser(user);
      if (user) {
        setDataLoading(true);
        try {
          // Fetch Profile
          let userProf = await fetchUserProfile(user.uid);
          if (!userProf) {
            // First time user registration setup
            const tenDaysAgo = new Date();
            tenDaysAgo.setDate(tenDaysAgo.getDate() - 10);
            userProf = {
              name: user.displayName || user.email?.split("@")[0] || "User",
              email: user.email || "",
              ...defaultUserProfile,
              lastPeriodStart: formatDateString(tenDaysAgo),
            };
            await saveUserProfile(user.uid, userProf);
          } else if (!userProf.email && user.email) {
            userProf.email = user.email;
          }
          setProfile(userProf);

          // Fetch Periods, Logs, Reminders
          const [userPeriods, userLogs, userReminders] = await Promise.all([
            fetchUserPeriods(user.uid),
            fetchUserDailyLogs(user.uid),
            fetchUserReminders(user.uid),
          ]);

          setPeriods(userPeriods);
          setLogs(userLogs);
          setReminders(userReminders);
        } catch (err) {
          console.error("Error loading user data from Firestore:", err);
        } finally {
          setDataLoading(false);
        }
      } else {
        setPeriods([]);
        setLogs({});
        setReminders([]);
      }
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Apply dark class to html document
  useEffect(() => {
    if (profile.theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [profile.theme]);

  // Data Actions
  const handleUpdateProfile = async (updated: Partial<UserProfile>) => {
    const newProfile = { ...profile, ...updated };
    setProfile(newProfile);
    if (authUser) {
      try {
        await saveUserProfile(authUser.uid, updated);
      } catch (e) {
        console.error("Failed saving profile to backend:", e);
      }
    }
  };

  const handleSaveLog = async (logData: Partial<DailyLog>) => {
    const dateKey = logData.date || formatDateString(new Date());
    const existing = logs[dateKey] || {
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

    const updatedLog: DailyLog = { ...existing, ...logData };

    setLogs((prev) => ({ ...prev, [dateKey]: updatedLog }));

    if (authUser) {
      try {
        await saveDailyLog(authUser.uid, updatedLog);
      } catch (e) {
        console.error("Failed saving log to backend:", e);
      }
    }

    // Auto update/create period if user logged flow
    if (logData.flow && logData.flow !== "none") {
      const exists = periods.some((p) => p.startDate === dateKey);
      if (!exists) {
        const endDate = new Date(dateKey);
        endDate.setDate(endDate.getDate() + (profile.avgPeriodLength - 1));
        const newPeriod: PeriodEntry = {
          id: `p-${dateKey}`,
          startDate: dateKey,
          endDate: formatDateString(endDate),
          isConfirmed: true,
        };

        setPeriods((prev) => [newPeriod, ...prev]);
        if (authUser) {
          savePeriodEntry(authUser.uid, newPeriod).catch(console.error);
        }
      }
    }
  };

  const handleUpdatePeriodStart = async (newStartDate: string) => {
    await handleUpdateProfile({ lastPeriodStart: newStartDate });

    const endDate = new Date(newStartDate);
    endDate.setDate(endDate.getDate() + (profile.avgPeriodLength - 1));
    const newPeriod: PeriodEntry = {
      id: `p-${newStartDate}`,
      startDate: newStartDate,
      endDate: formatDateString(endDate),
      isConfirmed: true,
    };

    setPeriods((prev) => [
      newPeriod,
      ...prev.filter((p) => p.startDate !== newStartDate),
    ]);

    if (authUser) {
      savePeriodEntry(authUser.uid, newPeriod).catch(console.error);
    }
  };

  const handleSaveReminder = async (reminder: Reminder) => {
    setReminders((prev) => {
      const idx = prev.findIndex((r) => r.id === reminder.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = reminder;
        return copy;
      }
      return [...prev, reminder];
    });

    if (authUser) {
      try {
        await saveReminder(authUser.uid, reminder);
      } catch (e) {
        console.error("Failed saving reminder to backend:", e);
      }
    }
  };

  const handleDeleteReminder = async (reminderId: string) => {
    setReminders((prev) => prev.filter((r) => r.id !== reminderId));
    if (authUser) {
      try {
        await deleteReminder(authUser.uid, reminderId);
      } catch (e) {
        console.error("Failed deleting reminder from backend:", e);
      }
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.error("Error signing out:", e);
    }
  };

  const handleDeleteAccount = async () => {
    if (!authUser) return;
    try {
      await wipeAllUserData(authUser.uid);
      await deleteUser(authUser);
    } catch (e) {
      console.error("Error deleting user account:", e);
    }
  };

  const todayStr = formatDateString(new Date());

  // Initial Auth Loading Screen
  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#1E1C1A] flex flex-col items-center justify-center p-4">
        <div className="w-12 h-12 rounded-full bg-[#C05E41] flex items-center justify-center text-white mb-3 shadow-md animate-pulse">
          <Heart className="w-6 h-6 fill-white" />
        </div>
        <p className="text-xs font-bold text-[#7D7872] dark:text-[#A8A29E] flex items-center space-x-2">
          <Loader2 className="w-4 h-4 animate-spin text-[#C05E41]" />
          <span>Authenticating Akoma Health...</span>
        </p>
      </div>
    );
  }

  // If user is not logged in, render AuthView
  if (!authUser) {
    return <AuthView />;
  }

  // Data Loading Screen after Auth
  if (dataLoading) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#1E1C1A] flex flex-col items-center justify-center p-4">
        <div className="w-12 h-12 rounded-full bg-[#C05E41] flex items-center justify-center text-white mb-3 shadow-md">
          <Heart className="w-6 h-6 fill-white" />
        </div>
        <p className="text-xs font-bold text-[#7D7872] dark:text-[#A8A29E] flex items-center space-x-2">
          <Loader2 className="w-4 h-4 animate-spin text-[#C05E41]" />
          <span>Loading your private cycle records...</span>
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-100 dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-sans antialiased selection:bg-[#C05E41] selection:text-white transition-colors">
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

          {/* Mobile Shell Frame - Fits all phones & desktop views */}
          <div className="max-w-md mx-auto min-h-screen bg-stone-50 dark:bg-[#1E1C1A] shadow-xl border-x border-stone-200 dark:border-stone-800 flex flex-col relative">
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
                  reminders={reminders}
                  periods={periods}
                  logs={logs}
                  onUpdateProfile={handleUpdateProfile}
                  onSaveReminder={handleSaveReminder}
                  onDeleteReminder={handleDeleteReminder}
                  onSignOut={handleSignOut}
                  onDeleteAccount={handleDeleteAccount}
                />
              )}
            </main>
          </div>
        </>
      )}
    </div>
  );
}
