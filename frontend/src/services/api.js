const BASE_URL = "http://localhost:5000/api";

export async function fetchTeams() {
  const res = await fetch(`${BASE_URL}/nba/teams`);
  return res.json();
}

export async function fetchPlayers(teamId) {
  const res = await fetch(`${BASE_URL}/nba/teams/${teamId}/players`);
  return res.json();
}

export async function fetchPlayerDetails(playerId) {
  const res = await fetch(`${BASE_URL}/nba/players/${playerId}`);
  return res.json();
}
