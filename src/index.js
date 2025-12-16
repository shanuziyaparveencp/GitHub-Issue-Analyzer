import express from "express";
import dotenv from "dotenv";
import scanRoute from "./routes/scan.js";
import analyzeRoute from "./routes/analyse.js";
import "./db/database.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use("/scan", scanRoute);
app.use("/analyze", analyzeRoute);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
