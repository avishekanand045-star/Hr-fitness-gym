import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini AI client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", gym: "HR Fitness Dumka" });
});

// AI Fitness Coach endpoint
app.post("/api/coach", async (req, res) => {
  try {
    const { goal, experience, dietaryPreference, bodyWeight, target, prompt } = req.body;

    const userMessage = prompt || `Create a tailored workout routine and Indian nutrition strategy for a ${experience || "beginner"} targeting ${goal || "general fitness and muscle gain"} weighing ${bodyWeight || 70}kg aiming for ${target || "lean athletic physique"}. Dietary preference: ${dietaryPreference || "Vegetarian"}.`;

    const ai = getGeminiClient();
    if (!ai) {
      // Fallback rich curated response if no key is supplied
      return res.json({
        success: true,
        isFallback: true,
        response: `### 🏋️‍♂️ HR Fitness Dumka Tailored Protocol\n\n**Goal Focus:** ${goal || "Lean Muscle & Strength"}\n**Dietary Pattern:** ${dietaryPreference || "High Protein"}\n\n#### 📅 4-Day Suggested Training Split:\n- **Day 1: Push Power** (Barbell Bench Press, Overhead Military Press, Incline DB Press, Tricep Dips, Lateral Raises)\n- **Day 2: Pull & Core** (Barbell Deadlift, Lat Pulldowns, Seated Cable Rows, Barbell Bicep Curls, Hanging Leg Raises)\n- **Day 3: Rest / Steam Sauna & Mobility Recovery**\n- **Day 4: Legs & Posterior Chain** (Barbell Back Squats, Romanian Deadlifts, Leg Press, Walking Dumbbell Lunges, Standing Calf Raises)\n- **Day 5: HIIT & Functional Turf** (Sled Pushes on our 30m Turf, Battle Ropes, Kettlebell Swings, Tabata Core)\n\n#### 🥗 Indian Nutrition & Fuel Guidelines:\n- **Protein Target:** ~${Math.round(Number(bodyWeight || 70) * 1.8)}g daily.\n- **Top Sources:** Paneer (150-200g), Soya chunks, Moong dal sprouts, Whey isolate post-workout at our Fuel Bar, boiled eggs/chicken if non-veg, curd/Greek yogurt.\n- **Hydration:** 3.5 to 4 Liters daily with electrolytes.\n\n*Drop by the trainer desk at HR Fitness Dumka (VIP Road) for your free InBody 570 scan and form check with Coach Harsh Singh!*`
      });
    }

    const systemInstruction = `You are "Coach HR", the head elite fitness & bodybuilding consultant at "HR Fitness Dumka", the premier luxury gym in Dumka, Jharkhand.
Your tone is motivating, scientific, encouraging, energetic, and culturally attuned to Indian gym-goers (mentioning wholesome Indian foods like paneer, dal, sprouts, eggs, chicken, sattu, ghee in moderation, whey protein).
Provide structured formatting using bold headers, bullet points, sets/reps guidance, and warm encouragement to visit HR Fitness Dumka for hands-on coaching and posture analysis. Keep replies crisp, actionable, and between 180-350 words.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: userMessage,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return res.json({
      success: true,
      response: response.text || "Keep pushing your limits at HR Fitness Dumka! Consistency builds champions.",
    });
  } catch (error: any) {
    console.error("Gemini Coach Error:", error);
    return res.status(500).json({
      success: false,
      error: "Unable to reach AI coach right now. Please try again or consult our trainers directly on the gym floor!",
    });
  }
});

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
    console.log(`HR Fitness Dumka server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
