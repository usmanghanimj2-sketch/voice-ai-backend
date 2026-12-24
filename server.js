import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";

const app = express();
app.use(cors());
app.use(express.json());

const apiKey = process.env.GEMINI_API_KEY?.trim();
console.log("GEMINI_API_KEY loaded:", Boolean(apiKey));

const ai = new GoogleGenAI({ apiKey });

app.post("/api/chat", async (req, res) => {
  try {
    if (!apiKey) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is missing on Render",
        reply: "Server is missing the API key."
      });
    }

    const message = req.body?.message;
    if (!message) {
      return res.status(400).json({ error: "Missing message" });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: message,
      config: {
        systemInstruction:
          "You are a helpful mobile voice assistant. Keep replies short and conversational so they sound natural when spoken aloud."
      }
    });

    res.json({ reply: response.text || "No response text." });
  } catch (e) {
    console.error("Chat error:", e);
    res.status(500).json({
      error: e?.message || "Something went wrong.",
      reply: "Sorry, something went wrong."
    });
  }
});

app.get("/", (req, res) => res.send("Voice AI Backend is running!"));

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server listening on ${port}`);
});
