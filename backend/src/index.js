import dotenv from "dotenv";
dotenv.config();
import express from "express";
import nbaRoutes from "./routes/nba.js";
import cors from "cors";


const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use(express.json());

app.use("/api/nba", nbaRoutes);

app.get("/", (req, res) => {
  res.send("Statbook Backend (ESM) ✅");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
