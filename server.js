import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: "12mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/analyze", async (req, res) => {
  try {
    const { market, symbol, timeframe, notes, imageData } = req.body || {};
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ error: "AI is not configured yet. Add OPENAI_API_KEY to your .env file and restart the app." });
    }
    if (!market || !symbol || !timeframe) {
      return res.status(400).json({ error: "Please select a market, instrument and timeframe." });
    }

    const instructions = `You are NYARIKI FX AI, a cautious technical-analysis assistant.
Analyze only the supplied chart image and/or user notes. Do not claim to have live market data.
If evidence is unclear, say WAIT / NO TRADE. Never guarantee outcomes.
Return concise, structured analysis with:
1) Bias: bullish / bearish / ranging / unclear
2) Setup: BUY / SELL / WAIT (WAIT is acceptable and preferred if uncertain)
3) Evidence: trend/structure, support-resistance, liquidity, momentum if visible
4) Possible entry area, stop-loss idea, and up to two take-profit areas ONLY if chart scale and levels are readable; otherwise say not enough data
5) Invalidation condition
6) Confidence: low / medium / high, with a short reason
7) Risk reminder: risk no more than 0.5%-1% per trade; user must verify price and spread.
Do not invent exact prices. Distinguish observations from assumptions. This is educational analysis, not financial advice.`;

    const content = [
      { type: "input_text", text: `Market: ${market}\nInstrument: ${symbol}\nTimeframe: ${timeframe}\nTrader notes: ${notes || "None"}\nAnalyze the supplied material.` }
    ];
    if (imageData && /^data:image\/(png|jpeg|jpg|webp);base64,/.test(imageData)) {
      content.push({ type: "input_image", image_url: imageData });
    }

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        instructions,
        input: [{ role: "user", content }],
        max_output_tokens: 900
      })
    });
    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: data.error?.message || "AI request failed." });
    }
    const output = (data.output || [])
      .flatMap(item => item.content || [])
      .filter(item => item.type === "output_text")
      .map(item => item.text)
      .join("\n");
    res.json({ analysis: output || "No analysis was returned. Please try again." });
  } catch (err) {
    res.status(500).json({ error: "Server error while analyzing. Please try again." });
  }
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`NYARIKI FX AI running at http://localhost:${port}`));