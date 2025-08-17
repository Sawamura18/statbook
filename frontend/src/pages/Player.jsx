import { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { fetchPlayerDetails } from "../services/api";

export default function Player() {
  const { leagueId = "nba", playerId } = useParams();
  const location = useLocation();
  const playerFromState = location.state?.player;
  const [player, setPlayer] = useState(playerFromState || null);

  useEffect(() => {
    if (!playerFromState) {
      async function loadPlayer() {
        const data = await fetchPlayerDetails(playerId, leagueId);
        setPlayer(data.data || data); // backend might wrap in {data: {...}}
      }
      loadPlayer();
    } else {
      setPlayer(playerFromState.data || playerFromState);
    }
  }, [playerId, leagueId, playerFromState]);

  if (!player) return <p>Loading player...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>
        {player.first_name} {player.last_name}
        {player.jersey_number ? ` (${player.jersey_number})` : ""}
      </h2>
      <p><strong>Position:</strong> {player.position || "N/A"}</p>
      <p><strong>Height:</strong> {player.height || "N/A"}</p>
      <p><strong>Weight:</strong> {player.weight || "N/A"} lbs</p>
      <p><strong>Country:</strong> {player.country || "N/A"}</p>
      <p><strong>Draft:</strong> 
        {player.draft_year 
          ? `${player.draft_year}/${player.draft_round}/${player.draft_number}`
          : "N/A"}
      </p>

      <h3>Team Info</h3>
      <p><strong>Team:</strong> {player.team?.full_name || "N/A"}</p>
      <p><strong>Conference:</strong> {player.team?.conference || "N/A"}</p>
      <p><strong>Division:</strong> {player.team?.division || "N/A"}</p>
    </div>
  );
}
