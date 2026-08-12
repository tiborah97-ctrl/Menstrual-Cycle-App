export type LanguageCode = "en" | "tw" | "ha" | "fr" | "ar";

export interface Translations {
  appName: string;
  home: string;
  calendar: string;
  track: string;
  insights: string;
  education: string;
  profile: string;
  privacyCenter: string;
  healthAndHelp: string;
  currentDay: string;
  nextPeriod: string;
  cycleLength: string;
  periodLength: string;
  logToday: string;
  save: string;
  cancel: string;
  medicalDisclaimer: string;
}

export const translations: Record<LanguageCode, Translations> = {
  en: {
    appName: "Akoma Health",
    home: "Home",
    calendar: "Calendar",
    track: "Track",
    insights: "Insights",
    education: "Health & Help",
    profile: "Profile",
    privacyCenter: "Privacy Center",
    healthAndHelp: "Health & Care Directory",
    currentDay: "Cycle Day",
    nextPeriod: "Estimated Next Period",
    cycleLength: "Avg Cycle Length",
    periodLength: "Avg Period Length",
    logToday: "Log Today's Symptoms",
    save: "Save Entry",
    cancel: "Cancel",
    medicalDisclaimer: "Akoma is a tracking and educational companion, not a medical diagnostic tool. Consult a qualified doctor for health concerns.",
  },
  tw: {
    appName: "Akoma Health",
    home: "Fie",
    calendar: "Kalenda",
    track: "Kyerɛw",
    insights: "Nhwehwɛmu",
    education: "Apotɔw ne Mmoa",
    profile: "Nkɔmhyɛ",
    privacyCenter: "Sumi Ne Banbɔ",
    healthAndHelp: "Ayaresabea ne Nsɛm",
    currentDay: "Ayaresabea Da",
    nextPeriod: "Babia A ebedi kan",
    cycleLength: "Kɔm Tene Tenten",
    periodLength: "Da dodow",
    logToday: "Kyerɛw Ndɛ Nsɛm",
    save: "Kora",
    cancel: "Gyae",
    medicalDisclaimer: "Akoma yɛ mmoa kyerɛwkyerɛwfo, ɛnyɛ oduruyɛfo. Kɔhwehwɛ oduruyɛfo pa berɛ a wowɔ aporɔw.",
  },
  ha: {
    appName: "Akoma Health",
    home: "Gida",
    calendar: "Kalandar",
    track: "Rubutu",
    insights: "Bincike",
    education: "Lafiya da Taimako",
    profile: "Bayanai",
    privacyCenter: "Sirri da Tsaro",
    healthAndHelp: "Asibiti da Shiryarwa",
    currentDay: "Ranan Al'ada",
    nextPeriod: "Al'ada mai zuwa",
    cycleLength: "Tsawon kwanaki",
    periodLength: "Ranakun al'ada",
    logToday: "Yi rubutun yau",
    save: "Ajiye",
    cancel: "Soke",
    medicalDisclaimer: "Akoma kayan aikin koyarwa ne, ba likita bane. Tuntuɓi likita idan kuna buƙatar shawara.",
  },
  fr: {
    appName: "Akoma Health",
    home: "Accueil",
    calendar: "Calendrier",
    track: "Suivi",
    insights: "Analyses",
    education: "Santé & Aide",
    profile: "Profil",
    privacyCenter: "Confidentialité",
    healthAndHelp: "Annuaire Médical",
    currentDay: "Jour du Cycle",
    nextPeriod: "Prochaines Règles Estimées",
    cycleLength: "Durée Moyenne du Cycle",
    periodLength: "Durée Moyenne des Règles",
    logToday: "Enregistrer Aujourd'hui",
    save: "Enregistrer",
    cancel: "Annuler",
    medicalDisclaimer: "Akoma est un outil de suivi et d'éducation, pas un dispositif de diagnostic médical. Consultez un professionnel de santé.",
  },
  ar: {
    appName: "أكوما صحة",
    home: "الرئيسية",
    calendar: "التقويم",
    track: "التتبع",
    insights: "التحليلات",
    education: "الصحة والمساعدة",
    profile: "الملف الشخصي",
    privacyCenter: "الخصوصية والنزاهة",
    healthAndHelp: "دليل الرعاية الصحية",
    currentDay: "يوم الدورة",
    nextPeriod: "الدورة القادمة المتوقعة",
    cycleLength: "متوسط طول الدورة",
    periodLength: "متوسط مدة الطمث",
    logToday: "تسجيل الأعراض اليوم",
    save: "حفظ",
    cancel: "إلغاء",
    medicalDisclaimer: "تطبيق أكوما هو أداة تتبع وتعليم، وليس جهاز تشخيص طبي. استشر طبيباً متخصصاً.",
  },
};
