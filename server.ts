import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

// Parse request bodies as JSON
app.use(express.json());

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// AI Agent support chat endpoint
app.post("/api/support/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Format chat history for Gemini API
    const contents = [];
    if (history && Array.isArray(history)) {
      for (const msg of history) {
        contents.push({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        });
      }
    }
    // Append the latest user message
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: "You are the friendly, intelligent, and certified AI financial concierge of Loan Mate (an advanced digital lending marketplace in India). Answer questions accurately regarding personal loans (ranging from ₹10,000 up to ₹15,00,000), mortgages / home loans (up to ₹1.5 Crores), and business loans (up to ₹25 Lakhs) with dynamic, transparent processing. Provide solutions, calculations, interest advice (average rate is around 5.99% - 9% with zero prepayment penalty), and steps to apply. Write response beautifully in structured markdown or bullets. Address concerns carefully, professionally, and make all references in Indian Rupees (₹).",
      }
    });

    const reply = response.text || "I apologize, but I am unable to formulate a response right now. Please try again soon!";
    res.json({ reply });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ 
      error: "Internal error processing support query.", 
      details: error.message 
    });
  }
});

// Configure Vite integration for dev vs prod running modes
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in development mode with Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in production mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Loan Mate Application running perfectly on http://0.0.0.0:${PORT}`);
  });
}

startServer();
