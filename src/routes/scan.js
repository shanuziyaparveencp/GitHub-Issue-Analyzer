import express from "express";
import { fetchIssues } from "../services/githubService.js";
import { db } from "../db/database.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { repo } = req.body;
  if (!repo) return res.status(400).json({ error: "repo required" });

  const issues = await fetchIssues(repo);

  const stmt = db.prepare(`
    INSERT OR REPLACE INTO issues
    (id, repo, title, body, html_url, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  issues.forEach(i => {
    stmt.run(i.id, repo, i.title, i.body || "", i.html_url, i.created_at);
  });

  stmt.finalize();

  res.json({
    repo,
    issues_fetched: issues.length,
    cached_successfully: true
  });
});

export default router;
