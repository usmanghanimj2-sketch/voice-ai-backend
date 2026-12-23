import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";

const app = express();
app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.post("/api/chat", async (req, res) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: req.body.message,
      config: {
        systemInstruction: "You are a helpful mobile voice assistant. Keep replies short and conversational so they sound natural when spoken aloud."
      }
    });
    res.json({ reply: response.text });
  } catch (e) {
    console.error(e);
    res.status(500).json({ reply: "Sorry, something went wrong." });
  }
});

app.get("/", (req, res) => res.send("Voice AI Backend is running!"));

app.listen(process.env.PORT || 3000);
