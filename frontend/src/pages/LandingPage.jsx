import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={bg}>
      <img src={logo} style={{ width: 120 }} />
      <h1 style={title}>MindDeckAI</h1>

      <div style={{ display: "flex", gap: "20px" }}>
        <button style={btnPrimary} onClick={() => navigate("/signin")}>
          Sign In
        </button>

        <button style={btnSecondary} onClick={() => navigate("/signup")}>
          Sign Up
        </button>
      </div>
    </div>
  );
}

const bg = {
  height: "100vh",
  background: "linear-gradient(135deg, #020617, #0f172a)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  color: "white",
};

const title = {
  margin: "20px 0 40px",
  fontSize: "42px",
};

const btnPrimary = {
  padding: "14px 40px",
  fontSize: "16px",
  borderRadius: "30px",
  border: "none",
  cursor: "pointer",
  background: "linear-gradient(135deg,#22d3ee,#2563eb)",
  color: "white",
};

const btnSecondary = {
  ...btnPrimary,
  background: "transparent",
  border: "1px solid #38bdf8",
};










