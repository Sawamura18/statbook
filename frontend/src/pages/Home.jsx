import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome to Statbook</h1>
      <p>Select a league:</p>
      <Link
        to="/league/nba"
        style={{
          textDecoration: "none",
          backgroundColor: "#1976d2",
          color: "white",
          padding: "10px 20px",
          borderRadius: "8px",
        }}
      >
        NBA
      </Link>
    </div>
  );
}

export default Home;
