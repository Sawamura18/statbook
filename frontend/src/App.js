import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import League from "./pages/League";
import Team from "./pages/Team";
import Player from "./pages/Player";

function App() {
  return (
    <Router>
      <nav style={{ padding: "10px", background: "#eee" }}>
        <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
        <Link to="/league/nba">NBA</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/league/:leagueId" element={<League />} />
        <Route path="/team/:teamId" element={<Team />} />
        <Route path="/player/:playerId" element={<Player />} />
      </Routes>
    </Router>
  );
}

export default App;
