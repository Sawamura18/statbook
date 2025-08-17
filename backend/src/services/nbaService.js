import axios from "axios";

const BASE_URL = "https://api.balldontlie.io/v1";

function createAxiosInstance() {
  const API_KEY = process.env.BALLDONTLIE_API_KEY;
  return axios.create({
    baseURL: BASE_URL,
    headers: API_KEY ? { Authorization: API_KEY } : {}
  });
}

// Fetch all NBA teams
export async function getNBATeams() {
  const axiosInstance = createAxiosInstance();
  const res = await axiosInstance.get("/teams");
  return res.data.data;
}

// Fetch players (basic search by team id)
export async function getNBAPlayersByTeam(teamId) {
  const axiosInstance = createAxiosInstance();
  const res = await axiosInstance.get("/players", {
    params: { "team_ids[]": teamId, per_page: 25 } // <-- corrected param
  });
  return res.data.data;
}

// Fetch player details
export async function getNBAPlayer(playerId) {
  const axiosInstance = createAxiosInstance();
  const res = await axiosInstance.get(`/players/${playerId}`);
  return res.data;
}
