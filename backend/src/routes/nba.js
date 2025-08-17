import { Router } from "express";
import { getNBATeams, getNBAPlayersByTeam, getNBAPlayer } from "../services/nbaService.js";

const router = Router();

// GET /api/nba/teams
router.get("/teams", async (req, res) => {
  try {
    const teams = await getNBATeams();
    res.json(teams);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch teams" });
  }
});

// GET /api/nba/teams/:id/players
router.get("/teams/:id/players", async (req, res) => {
  try {
    const players = await getNBAPlayersByTeam(req.params.id);
    res.json(players);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch players" });
  }
});

// GET /api/nba/players/:id
router.get("/players/:id", async (req, res) => {
  try {
    const player = await getNBAPlayer(req.params.id);
    res.json(player);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch player" });
  }
});

export default router;
