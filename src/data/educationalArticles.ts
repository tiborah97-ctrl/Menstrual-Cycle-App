import { EducationalArticle, HealthContact } from "../types";

export const EDUCATIONAL_ARTICLES: EducationalArticle[] = [
  {
    id: "art-1",
    title: "Understanding Your Menstrual Cycle: The 4 Phases",
    category: "Cycle Science",
    readTime: "4 min read",
    summary: "Your period is just one part of a monthly 4-phase hormonal rhythm. Learn how your energy and mood change across the month.",
    content: [
      "The menstrual cycle is a natural, monthly process regulated by hormones including estrogen and progesterone.",
      "A typical cycle lasts between 21 and 35 days, measured from the first day of bleeding up to the day before your next period.",
      "The four distinct phases are:",
      "1. Menstrual Phase (Days 1–5): Estrogen and progesterone drop, causing the uterus lining to shed. Energy is naturally lower.",
      "2. Follicular Phase (Days 6–13): Estrogen rises, stimulating follicle growth in ovaries. You may feel energized and clear-headed.",
      "3. Ovulation Window (Days 14–16): Estrogen peaks and an egg is released. Your fertile window is highest during this time.",
      "4. Luteal Phase (Days 17–28): Progesterone increases. You might experience premenstrual symptoms like mild bloating or mood changes."
    ],
    tips: [
      "Track your energy levels daily to spot your personal power days.",
      "Do not panic if your cycle varies by 2-3 days month to month; slight variation is normal.",
      "Keep a log for 3 full cycles to discover your unique baseline."
    ],
    localContext: "Across Ghana and West Africa, many women are taught to only focus on period days. Understanding the full 28-day hormonal rhythm helps you plan work, study, and self-care effectively.",
    iconName: "Activity"
  },
  {
    id: "art-2",
    title: "Relieving Period Pain: Safe & Natural Local Remedies",
    category: "Pain & Self-Care",
    readTime: "5 min read",
    summary: "Discover natural remedies like ginger, warm Sobolo (hibiscus), and heat pads to soothe cramps and pelvic tension safely.",
    content: [
      "Dysmenorrhea (period pain) is caused by uterine contractions triggered by hormone-like chemicals called prostaglandins.",
      "Natural remedies available in local African markets can provide significant gentle relief:",
      "• Fresh Ginger Tea: Ginger has proven anti-inflammatory properties that calm uterine contractions.",
      "• Sobolo / Hibiscus Tea (Unsweetened or lightly spiced): High in antioxidants and vitamin C, soothing for hydration and gentle smooth muscle relaxation.",
      "• Heat Therapy: A warm water bottle or warm bath relaxes pelvic muscles and increases blood circulation.",
      "• Gentle Stretching & Light Walking: Encourages endorphin release, the body's natural painkiller.",
      "• Hydration with Warm Water: Prevents fluid retention and bloating that can worsen abdominal pressure."
    ],
    tips: [
      "Drink warm ginger tea starting 1-2 days before expected bleeding.",
      "Avoid heavy refined sugars or excess caffeine during your period to reduce inflammation.",
      "If pain prevents you from working or studying despite medication, consult a healthcare provider to check for conditions like fibroids or endometriosis."
    ],
    localContext: "Using locally sourced fresh ginger, cloves (pepre), and hibiscus (sobolo leaves) provides accessible, affordable, and soothing pain support without over-relying on harsh synthetic analgesics.",
    iconName: "Heart"
  },
  {
    id: "art-3",
    title: "PMS & Mood Changes: Nurturing Emotional Balance",
    category: "Pain & Self-Care",
    readTime: "4 min read",
    summary: "Why mood shifts happen before your period and how magnesium, vitamin B6, and self-compassion help restore calm.",
    content: [
      "Premenstrual Syndrome (PMS) affects up to 80% of women. Symptoms often peak in the luteal phase (the week before your period).",
      "Common emotional signs include irritability, feeling overwhelmed, mild anxiety, or unexplained sadness.",
      "These shifts are linked to fluctuating progesterone and serotonin levels in the brain.",
      "Nourishing strategies to restore balance:",
      "• Magnesium-rich foods: Plantains, dark green leafy vegetables (Kontomire), peanuts, and cocoa help calm the nervous system.",
      "• Vitamin B6: Found in legumes, bananas, and whole grains, supporting serotonin production.",
      "• Quality Sleep: Prioritize 7-8 hours of restful sleep in a dark, cool room.",
      "• Emotional Boundaries: Give yourself permission to say no to unnecessary stress during the premenstrual week."
    ],
    tips: [
      "Log your mood shifts alongside cycle days to see if they occur at the exact same point each month.",
      "Practice 5 minutes of deep belly breathing when feeling overwhelmed.",
      "Remind yourself that premenstrual feelings are temporary hormonal responses, not personal failures."
    ],
    localContext: "Culturally, women are often expected to maintain high energy levels without pause. Recognizing PMS empowers you to adjust your pace with self-compassion.",
    iconName: "Smile"
  },
  {
    id: "art-4",
    title: "Menstrual Hygiene & Health Products in West Africa",
    category: "Hygiene & Products",
    readTime: "4 min read",
    summary: "Comparing disposable pads, reusable cloth pads, menstrual cups, and best practices for vaginal health.",
    content: [
      "Proper menstrual hygiene prevents bacterial infections and protects long-term reproductive health.",
      "Overview of options in African markets:",
      "• Disposable Sanitary Pads: Convenient and widely available. Change every 4–6 hours to prevent bacterial growth.",
      "• Reusable Cloth Pads: Eco-friendly and cost-effective. Must be washed with clean water and mild soap, then dried completely in direct sunlight for UV sanitation.",
      "• Menstrual Cups: Medical-grade silicone cups that collect fluid for up to 12 hours. Highly economical long-term; requires boiled water for sterilization between cycles.",
      "Vaginal Cleansing Facts:",
      "The vagina is self-cleaning! Do NOT use scented soaps, douching fluids, or harsh antiseptics inside. Wash only the outer vulva with plain clean water."
    ],
    tips: [
      "Always wash your hands with soap before and after changing period products.",
      "Store unused pads in a clean, dry cloth bag away from damp bathroom environments.",
      "Wear breathable cotton underwear to reduce moisture buildup and bacterial imbalances."
    ],
    localContext: "In many communities, drying reusable pads indoors due to stigma can trap moisture and cause fungal infections. Always ensure full sunlight drying or iron heat treatment for hygiene.",
    iconName: "ShieldCheck"
  },
  {
    id: "art-5",
    title: "Nutrition for African Women: Replenishing Iron & Energy",
    category: "Nutrition & West Africa",
    readTime: "5 min read",
    summary: "How indigenous West African ingredients like Kontomire, millet, beans, and oranges keep your iron levels high.",
    content: [
      "During menstruation, blood loss can deplete your body's iron stores, leading to fatigue, dizziness, or lightheadedness.",
      "West African cuisine offers nutrient-dense foods perfect for cycle health:",
      "• Kontomire (Cocoyam / Taro Leaves) & Spinach: Packed with non-heme iron. Pair with Vitamin C (oranges, tomatoes, lemon) to double iron absorption!",
      "• Black-eyed Beans & Bambara Nuts: Excellent plant protein, fiber, and iron source for steady blood sugar.",
      "• Hausa Koko / Millet & Sorghum: Rich in magnesium, B vitamins, and zinc for hormone synthesis.",
      "• Pawpaw (Papaya) & Citrus: Papaya contains papain enzymes that reduce inflammation, plus rich Vitamin C.",
      "• Fish & Eggs: Rich in heme-iron and omega-3 fatty acids to lower uterine inflammation."
    ],
    tips: [
      "Avoid drinking strong black tea or coffee immediately with iron-rich meals, as tannins can reduce iron absorption.",
      "Cook Kontomire stew with tomatoes and palm oil or healthy oil for maximal fat-soluble vitamin uptake.",
      "Snack on roasted groundnuts or pumpkin seeds during your luteal phase."
    ],
    localContext: "Traditional Ghanaian stews like Kontomire and Abom with boiled plantain are ideal blood-building meals during and after your period.",
    iconName: "Apple"
  },
  {
    id: "art-6",
    title: "Debunking Common Period Myths in Ghana & West Africa",
    category: "Myths vs Facts",
    readTime: "5 min read",
    summary: "Clearing up harmful misconceptions about drinking cold water, exercising, and menstrual blood purification.",
    content: [
      "Myth 1: 'Drinking cold water during your period solidifies blood or causes cramps.'",
      "Fact: Water enters your digestive stomach, not your uterus. Cold water will not freeze uterine blood! Drinking adequate water (cold or warm) reduces bloating.",
      "Myth 2: 'You shouldn't exercise while on your period.'",
      "Fact: Light exercise, dancing, and stretching release endorphins that reduce cramps and lift mood.",
      "Myth 3: 'Menstrual blood is dirty or poisonous blood leaving the body.'",
      "Fact: Menstrual blood is a healthy mixture of blood and shed uterine lining tissue, prepared naturally for potential pregnancy.",
      "Myth 4: 'You cannot get pregnant during your period.'",
      "Fact: While rare, sperm can survive inside the reproductive tract for up to 5 days. If you have a short cycle or irregular ovulation, pregnancy is still possible."
    ],
    tips: [
      "Share evidence-based facts with younger sisters and friends to combat unnecessary shame.",
      "Focus on how your body feels rather than old superstitious taboos.",
      "Always consult qualified healthcare professionals for reproductive questions."
    ],
    localContext: "Generational myths often create unnecessary fear and shame. Replacing myths with physiological facts gives young women confidence and body autonomy.",
    iconName: "HelpCircle"
  },
  {
    id: "art-7",
    title: "When to Seek Medical Care: Red Flag Symptoms",
    category: "Medical Care",
    readTime: "4 min read",
    summary: "Recognizing heavy bleeding, severe incapacitating pain, irregular cycles, and knowing how to speak with a doctor.",
    content: [
      "While period discomfort is common, extreme pain or excessive bleeding should never be ignored.",
      "Consult a doctor or nurse if you experience any of these red flags:",
      "• Heavy Bleeding (Menorrhagia): Soaking through 1 or more pads every hour for consecutive hours, or passing blood clots larger than a 50 pesewa coin.",
      "• Severe Incapacitating Pain: Pain that keeps you in bed despite painkillers, or pain outside of your period window.",
      "• Irregular Cycles: Cycles shorter than 21 days, longer than 35 days, or missing periods for 3 consecutive months (amenorrhea).",
      "• Intermenstrual Spotting: Bleeding between periods or after sexual intercourse.",
      "• Signs of Infection: Foul-smelling discharge, unusual pelvic fever, or severe burning sensation."
    ],
    tips: [
      "Export your Akoma cycle history report to show your doctor precise dates and symptom intensity.",
      "Never feel embarrassed to seek medical help; your reproductive health is a fundamental priority.",
      "Write down your main questions before visiting the clinic."
    ],
    localContext: "In Ghana, Marie Stopes Ghana clinics, district hospitals, and regional healthcare centers offer supportive, confidential reproductive health services.",
    iconName: "AlertTriangle"
  }
];

export const GHANA_HEALTH_CONTACTS: HealthContact[] = [
  {
    name: "Marie Stopes Ghana Confidential Helpline",
    region: "Nationwide (Ghana)",
    phone: "0800-20-20-20 (Toll Free) / 0556-488-888",
    type: "Helpline",
    description: "Free, non-judgmental, confidential counseling on reproductive health, family planning, and women's wellness."
  },
  {
    name: "Ghana Health Service Reproductive Health Division",
    region: "Accra / All Regions",
    phone: "0302-680-112",
    type: "Hospital",
    description: "National public health directory for adolescent and women's wellness clinics across Ghana."
  },
  {
    name: "Korle Bu Teaching Hospital - Dept of Obstetrics & Gynaecology",
    region: "Accra, Greater Accra",
    phone: "0302-665-401",
    type: "Hospital",
    description: "Premier tertiary medical center for complex gynecological care and specialist consultation."
  },
  {
    name: "Komfo Anokye Teaching Hospital (KATH)",
    region: "Kumasi, Ashanti Region",
    phone: "0322-022-301",
    type: "Hospital",
    description: "Major referral hospital and gynecological care center in central Ghana."
  },
  {
    name: "Planned Parenthood Association of Ghana (PPAG)",
    region: "Nationwide",
    phone: "0302-302-239",
    type: "Clinic",
    description: "Youth-friendly and women-centered reproductive health services and education."
  }
];
