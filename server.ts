import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy GoogleGenAI initialization
let aiClient: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiClient;
}

// API Routes
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", app: "Akoma Health", region: "West Africa / Ghana" });
});

// Endpoint for Personalized Daily Cycle & Wellness Insight using Gemini
app.post("/api/insights", async (req, res) => {
  try {
    const { cycleDay, cyclePhase, symptoms = [], moods = [], goal = "Wellness tracking", country = "Ghana" } = req.body;

    const ai = getGeminiClient();

    if (!ai) {
      // Fallback response if GEMINI_API_KEY is not configured
      return res.json({
        insight: getFallbackInsight(cyclePhase, symptoms, moods),
        isAI: false,
        disclaimer: "Predictions and recommendations are for educational and self-care purposes only and do not constitute medical diagnosis or healthcare provider advice."
      });
    }

    const prompt = `You are Akoma AI, a gentle, culturally empathetic, and evidence-based women's reproductive health companion designed for women in ${country} and West Africa.
User Context:
- Current Cycle Day: ${cycleDay}
- Current Cycle Phase: ${cyclePhase}
- Symptoms today: ${symptoms.length ? symptoms.join(", ") : "None reported"}
- Mood today: ${moods.length ? moods.join(", ") : "None reported"}
- App Goal: ${goal}

Generate a concise, encouraging, and actionable daily wellness tip (maximum 3 short bullet points or 3 sentences). 
Include practical nutrition, hydration, self-care, or rest advice relevant to their current phase.
Keep the tone warm, respectful, privacy-conscious, and uplifting.
Always end with a gentle disclaimer that this is educational guidance, not medical diagnosis.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        temperature: 0.7,
        systemInstruction: "You provide non-diagnostic, compassionate, evidence-based women's cycle and holistic health insights with a focus on West African wellness, nutrition, and self-care.",
      },
    });

    const text = response.text || getFallbackInsight(cyclePhase, symptoms, moods);

    res.json({
      insight: text,
      isAI: true,
      disclaimer: "Predictions and insights are for educational self-care purposes and are not medical diagnoses. Consult a qualified healthcare professional for medical concerns."
    });
  } catch (error) {
    console.error("Gemini API error:", error);
    res.json({
      insight: getFallbackInsight(req.body.cyclePhase, req.body.symptoms, req.body.moods),
      isAI: false,
      disclaimer: "Predictions and insights are for educational self-care purposes and are not medical diagnoses."
    });
  }
});

function getFallbackInsight(cyclePhase?: string, symptoms: string[] = [], moods: string[] = []): string {
  if (cyclePhase === "Menstrual phase" || symptoms.includes("Cramps")) {
    return "• Prioritize warm herbal teas (like ginger or hibiscus/sobolo) and restful movement to ease pelvic tension.\n• Hydrate consistently with warm water and use a hot water bottle for lumbar or abdominal soothing.\n• Listen to your body and give yourself permission to take things slow today.";
  }
  if (cyclePhase === "Follicular phase") {
    return "• Your energy levels are naturally rising as estrogen increases. Excellent time for focus, goal planning, and vibrant workouts.\n• Incorporate iron-rich leafy greens (like Kontomire or spinach) and vitamin C fruits to support energy.\n• Hydrate well to fuel your active metabolism.";
  }
  if (cyclePhase === "Ovulation window") {
    return "• Estrogen and LH peak around now, often giving you heightened social confidence, skin radiance, and energy.\n• Stay hydrated and incorporate healthy fats and antioxidant-rich foods into your meals.\n• Pay attention to natural cervical fluid changes as a body awareness metric.";
  }
  if (cyclePhase === "Luteal phase") {
    return "• Progesterone is dominant, which may shift your focus inward. Magnesium-rich foods (like dark cocoa or plantains) can support balanced mood.\n• Light stretching, evening walks, and steady hydration help minimize pre-period bloating.\n• Practice gentle evening wind-down routines to support restorative sleep.";
  }
  return "• Track your daily hydration and mood to build long-term pattern awareness.\n• Nourish yourself with balanced meals and listen to your body's natural rhythms.\n• Remember: your cycle is a vital health sign and every phase has a unique purpose.";
}

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Akoma Health server running on http://localhost:${PORT}`);
  });
}

startServer();
