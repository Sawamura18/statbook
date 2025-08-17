import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchPlayers } from "../services/api";

export default function Team() {
  const { leagueId = "nba", teamId } = useParams(); // 👈 include leagueId if route has it
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPlayers() {
      try {
        setLoading(true);
        const data = await fetchPlayers(teamId, leagueId); // 👈 pass leagueId
        setPlayers(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Failed to load players");
          console.error(err);
        }
      } finally {
        setLoading(false);
      }
    }

    loadPlayers();
    return () => controller.abort();
  }, [teamId, leagueId]);

  if (loading) return <p>Loading players...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Team Roster</h2>
      <ul>
        {Array.isArray(players) && players.map((player) => (
          <li key={player.id}>
            <Link to={`/player/${player.id}`}>
              {player.first_name} {player.last_name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
