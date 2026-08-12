// Health & Calendar Integration Bridge for Mobile Devices

export interface CalendarEvent {
  title: string;
  startDate: string; // YYYY-MM-DD
  endDate: string;   // YYYY-MM-DD
  description: string;
}

/**
 * Generate an .ics (iCalendar) file payload for exporting period reminders
 * to device calendars (Apple Calendar, Google Calendar, Outlook).
 */
export function generateICSCalendarFile(events: CalendarEvent[]): string {
  let icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Akoma Health//Womens Cycle Companion//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
  ];

  events.forEach((ev, idx) => {
    const startFormatted = ev.startDate.replace(/-/g, "");
    const endFormatted = ev.endDate.replace(/-/g, "");

    icsLines.push(
      "BEGIN:VEVENT",
      `UID:akoma-event-${startFormatted}-${idx}@akomahealth.app`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
      `DTSTART;VALUE=DATE:${startFormatted}`,
      `DTEND;VALUE=DATE:${endFormatted}`,
      `SUMMARY:${ev.title}`,
      `DESCRIPTION:${ev.description}`,
      "STATUS:CONFIRMED",
      "END:VEVENT"
    );
  });

  icsLines.push("END:VCALENDAR");
  return icsLines.join("\r\n");
}

/**
 * Download generated .ics file to user device or launch native calendar picker
 */
export function downloadCalendarICS(events: CalendarEvent[]) {
  const content = generateICSCalendarFile(events);
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `akoma_cycle_reminders.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Apple Health & Google Health Connect Modular Bridge
 * Handled gracefully without requesting permissions automatically.
 */
export interface HealthSyncStatus {
  appleHealthConnected: boolean;
  googleHealthConnectConnected: boolean;
  lastSyncTime: string | null;
}

export async function requestAppleHealthPermissions(): Promise<boolean> {
  // Native Capacitor Apple Health Plugin Hook Placeholder
  console.log("Requesting Apple HealthKit permissions upon explicit user toggle...");
  return true;
}

export async function requestGoogleHealthConnectPermissions(): Promise<boolean> {
  // Native Capacitor Google Health Connect Plugin Hook Placeholder
  console.log("Requesting Google Health Connect permissions upon explicit user toggle...");
  return true;
}
