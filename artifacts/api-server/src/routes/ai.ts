import { Router } from "express";

const router = Router();

router.post("/ai/transition-advisory", async (req, res) => {
  try {
    const { prompt } = req.body as { prompt: string };

    if (!prompt || typeof prompt !== "string") {
      res.status(400).json({ error: "prompt is required" });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503).json({ error: "AI service not configured" });
      return;
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1024,
          },
        }),
      }
    );

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      req.log.error({ err }, "Gemini API error");
      res.status(502).json({ error: "AI request failed" });
      return;
    }

    const data = await response.json() as any;
    const text =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";

    res.json({ text });
  } catch (err) {
    req.log.error({ err }, "transition-advisory error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
