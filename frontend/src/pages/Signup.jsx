import api from "../services/axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSignup = async () => {
    try {
      const res = await api.post("/auth/register", {
        name,
        email,
        password,
      });
  
      localStorage.setItem("token", res.data.token);
      alert("Signup successful");
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };
  

  return (
    <div className="signup-page">
      <div className="signup-card">
        <h1 className="title">MindDeck AI</h1>
        <p className="subtitle">Create your account</p>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

<button className="signup-btn" onClick={handleSignup}>
  Sign Up
</button>


        <p className="footer-text">
          Already have an account?{" "}
          <span onClick={() => navigate("/signin")}>Sign In</span>
        </p>
      </div>

      {/* INLINE CSS – so UI will 100% work */}
      <style>{`
        .signup-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #cfe9ff, #9dd7ff);
        }

        .signup-card {
          background: white;
          padding: 32px;
          border-radius: 18px;
          width: 360px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
          text-align: center;
        }

        .title {
          font-size: 26px;
          margin-bottom: 6px;
        }

        .subtitle {
          color: #555;
          margin-bottom: 20px;
        }

        input {
          width: 100%;
          padding: 12px;
          margin-bottom: 14px;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 14px;
        }

        .signup-btn {
          width: 100%;
          padding: 12px;
          border-radius: 999px;
          border: none;
          background: linear-gradient(to right, #06b6d4, #2563eb);
          color: white;
          font-size: 16px;
          cursor: pointer;
        }

        .footer-text {
          margin-top: 16px;
          font-size: 14px;
        }

        .footer-text span {
          color: #2563eb;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}












