import { 
  doc, 
  getDoc, 
  setDoc, 
  collection, 
  getDocs, 
  deleteDoc, 
  onSnapshot,
  query,
  orderBy
} from "firebase/firestore";
import { db } from "./firebase";
import { UserProfile, PeriodEntry, DailyLog, Reminder } from "../types";

// Default empty profile structure for new users
export const defaultUserProfile: Omit<UserProfile, "name" | "email"> = {
  ageRange: "25-34",
  avgCycleLength: 28,
  avgPeriodLength: 5,
  lastPeriodStart: "",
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

// Default reminders for new users
export const defaultRemindersList: Reminder[] = [
  {
    id: "rem-period",
    type: "upcoming_period",
    title: "Upcoming Period Reminder",
    time: "09:00",
    enabled: true,
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    notes: "Get ready for your expected start date",
  },
  {
    id: "rem-daily",
    type: "daily_tracking",
    title: "Daily Wellness Check-in",
    time: "20:00",
    enabled: true,
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    notes: "Log your symptoms, flow, and mood",
  },
  {
    id: "rem-hydration",
    type: "hydration",
    title: "Hydration Goal",
    time: "14:00",
    enabled: false,
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    notes: "Target: 8 glasses of water daily",
  }
];

/** Fetch or subscribe to user profile */
export async function fetchUserProfile(uid: string): Promise<UserProfile | null> {
  try {
    const userRef = doc(db, "users", uid);
    const docSnap = await getDoc(userRef);
    if (docSnap.exists()) {
      return docSnap.data() as UserProfile;
    }
    return null;
  } catch (err) {
    console.error("Error fetching user profile:", err);
    return null;
  }
}

/** Save/update user profile */
export async function saveUserProfile(uid: string, profile: Partial<UserProfile>): Promise<void> {
  try {
    const userRef = doc(db, "users", uid);
    await setDoc(userRef, { ...profile, updatedAt: new Date().toISOString() }, { merge: true });
  } catch (err) {
    console.error("Error saving user profile:", err);
    throw err;
  }
}

/** Fetch user periods */
export async function fetchUserPeriods(uid: string): Promise<PeriodEntry[]> {
  try {
    const periodsRef = collection(db, "users", uid, "periods");
    const q = query(periodsRef, orderBy("startDate", "desc"));
    const querySnap = await getDocs(q);
    const periods: PeriodEntry[] = [];
    querySnap.forEach((d) => {
      periods.push({ id: d.id, ...d.data() } as PeriodEntry);
    });
    return periods;
  } catch (err) {
    console.error("Error fetching period entries:", err);
    return [];
  }
}

/** Save or update period entry */
export async function savePeriodEntry(uid: string, period: PeriodEntry): Promise<void> {
  try {
    const periodRef = doc(db, "users", uid, "periods", period.id);
    await setDoc(periodRef, {
      ...period,
      updatedAt: new Date().toISOString(),
    }, { merge: true });
  } catch (err) {
    console.error("Error saving period entry:", err);
    throw err;
  }
}

/** Delete period entry */
export async function deletePeriodEntry(uid: string, periodId: string): Promise<void> {
  try {
    const periodRef = doc(db, "users", uid, "periods", periodId);
    await deleteDoc(periodRef);
  } catch (err) {
    console.error("Error deleting period entry:", err);
    throw err;
  }
}

/** Fetch user daily logs */
export async function fetchUserDailyLogs(uid: string): Promise<Record<string, DailyLog>> {
  try {
    const logsRef = collection(db, "users", uid, "logs");
    const querySnap = await getDocs(logsRef);
    const logs: Record<string, DailyLog> = {};
    querySnap.forEach((d) => {
      logs[d.id] = d.data() as DailyLog;
    });
    return logs;
  } catch (err) {
    console.error("Error fetching daily logs:", err);
    return {};
  }
}

/** Save user daily log */
export async function saveDailyLog(uid: string, log: DailyLog): Promise<void> {
  try {
    const logRef = doc(db, "users", uid, "logs", log.date);
    await setDoc(logRef, {
      ...log,
      updatedAt: new Date().toISOString(),
    }, { merge: true });
  } catch (err) {
    console.error("Error saving daily log:", err);
    throw err;
  }
}

/** Delete user daily log */
export async function deleteDailyLog(uid: string, dateStr: string): Promise<void> {
  try {
    const logRef = doc(db, "users", uid, "logs", dateStr);
    await deleteDoc(logRef);
  } catch (err) {
    console.error("Error deleting daily log:", err);
    throw err;
  }
}

/** Fetch user reminders */
export async function fetchUserReminders(uid: string): Promise<Reminder[]> {
  try {
    const remRef = collection(db, "users", uid, "reminders");
    const querySnap = await getDocs(remRef);
    const reminders: Reminder[] = [];
    querySnap.forEach((d) => {
      reminders.push({ id: d.id, ...d.data() } as Reminder);
    });
    if (reminders.length === 0) {
      // Initialize default reminders
      for (const r of defaultRemindersList) {
        await saveReminder(uid, r);
      }
      return defaultRemindersList;
    }
    return reminders;
  } catch (err) {
    console.error("Error fetching reminders:", err);
    return defaultRemindersList;
  }
}

/** Save/update reminder */
export async function saveReminder(uid: string, reminder: Reminder): Promise<void> {
  try {
    const remRef = doc(db, "users", uid, "reminders", reminder.id);
    await setDoc(remRef, {
      ...reminder,
      updatedAt: new Date().toISOString(),
    }, { merge: true });
  } catch (err) {
    console.error("Error saving reminder:", err);
    throw err;
  }
}

/** Delete reminder */
export async function deleteReminder(uid: string, reminderId: string): Promise<void> {
  try {
    const remRef = doc(db, "users", uid, "reminders", reminderId);
    await deleteDoc(remRef);
  } catch (err) {
    console.error("Error deleting reminder:", err);
    throw err;
  }
}

/** Delete all user records from Firestore */
export async function wipeAllUserData(uid: string): Promise<void> {
  try {
    // Delete profile doc
    await deleteDoc(doc(db, "users", uid));
    
    // Delete logs
    const logsSnap = await getDocs(collection(db, "users", uid, "logs"));
    const logDeletes = logsSnap.docs.map((d) => deleteDoc(d.ref));
    
    // Delete periods
    const periodsSnap = await getDocs(collection(db, "users", uid, "periods"));
    const periodDeletes = periodsSnap.docs.map((d) => deleteDoc(d.ref));
    
    // Delete reminders
    const remSnap = await getDocs(collection(db, "users", uid, "reminders"));
    const remDeletes = remSnap.docs.map((d) => deleteDoc(d.ref));

    await Promise.all([...logDeletes, ...periodDeletes, ...remDeletes]);
  } catch (err) {
    console.error("Error wiping user data:", err);
    throw err;
  }
}
