import api from "../services/axios";
import { useRef } from "react";
import logo from "../assets/logo.png";


export default function Dashboard() {
  const fileInputRef = useRef(null);

const handleGenerateAI = () => {
  fileInputRef.current.click();
};

const handlePDFUpload = async (e) => {
  const file = e.target.files[0];
  if (!file) return;


  const formData = new FormData();
  formData.append("pdf", file);

  try {
    const res = await api.post("/pdf/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    console.log("AI RESPONSE 👉", res.data);
    alert("Flashcards generated successfully 🎉");
  } catch (err) {
    console.error(err);
    alert("PDF upload failed ❌");
  }
  finally{
    e.target.value=null;
  }
};

  return (
    <>
    <input
  type="file"
  accept="application/pdf"
  ref={fileInputRef}
  onChange={handlePDFUpload}
  style={{ display: "none" }}
/>

    <div style={styles.wrapper}>
      {/* SIDEBAR */}
      <aside style={styles.sidebar}>
        <div style={styles.logoBox}>
          <img src={logo} alt="logo" style={{ width: 40 }} />
          <span style={{ marginLeft: 10, fontWeight: 600 }}>MindDeckAI</span>
        </div>

        <nav style={styles.nav}>
          <div style={styles.navItemActive}>Dashboard</div>
          <div style={styles.navItem}>My Decks</div>
          <div style={styles.navItem}>Create Deck</div>
          <div style={styles.navItem}>Revision Schedule</div>
          <div style={styles.navItem}>AI Quiz</div>
        </nav>
      </aside>

      {/* MAIN */}
      <main style={styles.main}>
        <h1 style={{ marginBottom: 20 }}>Welcome back, Alex!</h1>

        {/* TOP CARDS */}
        <div style={styles.cardsRow}>
          <div style={styles.card}>
            <p>Daily Due Cards</p>
            <h2>42</h2>
            <button style={styles.primaryBtn}>Study Now</button>
          </div>

          <div style={styles.card}>
            <p>Current Streak</p>
            <h2>🔥 7-Day Streak</h2>
            <span>10 Day Badge</span>
          </div>

          <div style={styles.card}>
            <p>Badges</p>
            <h2>🏅 100-Card Badge</h2>
            <span>Latest Achievement</span>
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <h3 style={{ marginTop: 30 }}>Quick Actions</h3>
        <div style={styles.actionsRow}>
          <button style={styles.secondaryBtn}>+ Create Manual Deck</button>
          <button onClick={handleGenerateAI} style={styles.secondaryBtn}>🧠 Generate with AI (PDF)</button>
        </div>

        {/* RECENT DECKS */}
        <h3 style={{ marginTop: 30 }}>Recent Decks</h3>
        <div style={styles.cardsRow}>
          <div style={styles.deckCard}>
            <strong>Biology 101</strong>
            <span>20 cards</span>
          </div>
          <div style={styles.deckCard}>
            <strong>History Facts</strong>
            <span>50 cards</span>
          </div>
          <div style={styles.deckCard}>
            <strong>AI Concepts</strong>
            <span>15 cards</span>
          </div>
        </div>
      </main>
    </div>
    </>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    height: "100vh",
    fontFamily: "Inter, sans-serif",
    background: "linear-gradient(135deg, #e0f2fe, #f8fafc)",
  },

  sidebar: {
    width: 240,
    background: "linear-gradient(180deg, #0f172a, #1e3a8a)",
    color: "white",
    padding: 20,
  },

  logoBox: {
    display: "flex",
    alignItems: "center",
    marginBottom: 30,
  },

  nav: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },

  navItem: {
    padding: "10px 14px",
    borderRadius: 8,
    cursor: "pointer",
    opacity: 0.85,
  },

  navItemActive: {
    padding: "10px 14px",
    borderRadius: 8,
    background: "linear-gradient(135deg, #22d3ee, #2563eb)",
    fontWeight: 600,
  },

  main: {
    flex: 1,
    padding: 30,
    overflowY: "auto",
  },

  cardsRow: {
    display: "flex",
    gap: 20,
    flexWrap: "wrap",
  },

  card: {
    background: "white",
    borderRadius: 16,
    padding: 20,
    width: 260,
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  },

  primaryBtn: {
    marginTop: 10,
    padding: "8px 12px",
    borderRadius: 8,
    border: "none",
    background: "linear-gradient(135deg, #22d3ee, #2563eb)",
    color: "white",
    cursor: "pointer",
  },

  actionsRow: {
    display: "flex",
    gap: 16,
    marginTop: 10,
  },

  secondaryBtn: {
    padding: "12px 18px",
    borderRadius: 10,
    border: "none",
    background: "white",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
    cursor: "pointer",
    fontWeight: 500,
  },

  deckCard: {
    background: "white",
    borderRadius: 14,
    padding: 16,
    width: 200,
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
};
// import { useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Dashboard() {
//   const navigate = useNavigate();

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) navigate("/signin");
//   }, []);

//   return <h1>Dashboard Opened ✅</h1>;
// }

