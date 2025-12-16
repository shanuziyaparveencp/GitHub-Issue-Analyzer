import express from "express";
import { db } from "../db/database.js";
import { analyzeWithLLM } from "../services/llmService.js";

const router = express.Router();

router.post("/", (req, res) => {
  const { repo, prompt } = req.body;
  if (!repo || !prompt)
    return res.status(400).json({ error: "repo and prompt required" });

  db.all(
    "SELECT title, body FROM issues WHERE repo = ?",
    [repo],
    async (err, rows) => {
      if (!rows || rows.length === 0)
        return res.status(404).json({ error: "No issues cached" });

      const combinedPrompt = `${prompt}\n\n${rows
        .map((i, idx) => `${idx + 1}. ${i.title}: ${i.body}`)
        .join("\n")}`;

      const analysis = await analyzeWithLLM(combinedPrompt);
      res.json({ analysis });
    }
  );
});

export default router;
