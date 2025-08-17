import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchTeams } from "../services/api";

export default function League() {
  const { leagueId } = useParams(); // dynamic from URL
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadTeams() {
      try {
        setLoading(true);
        const data = await fetchTeams(leagueId); // 👈 pass leagueId
        setTeams(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Failed to load teams");
          console.error(err);
        }
      } finally {
        setLoading(false);
      }
    }

    loadTeams();
    return () => controller.abort();
  }, [leagueId]);

  if (loading) return <p>Loading teams...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{leagueId.toUpperCase()} Teams</h2>
      <ul>
        {Array.isArray(teams) && teams.map((team) => (
          <li key={team.id}>
            <Link to={`/team/${team.id}`}>{team.full_name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
