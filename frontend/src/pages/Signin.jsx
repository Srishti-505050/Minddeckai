// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../services/axios";

// export default function Signin() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleSignin = async () => {
//     try {
//       const res = await api.post("/auth/login", {
//         email: email.trim().toLowerCase(),
//         password,
//       });

//       localStorage.setItem("token", res.data.token);
//       navigate("/dashboard");
//     } catch (err) {
//       alert("Login failed");
//     }
//   };

//   return (
//     <div>
//       <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
//       <input
//         type="password"
//         placeholder="Password"
//         onChange={(e) => setPassword(e.target.value)}
//       />
//       <button onClick={handleSignin}>Sign In</button>
//     </div>
//   );
// }
import api from "../services/axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import logo from "../assets/logo.png";

export default function Signin() {
    const [password,setPassword] =useState("");
    const [email,setEmail]=useState("");
    const navigate = useNavigate();
    const handleSignin = async () => {
      console.log("hello")
      try {
              const res = await api.post("/auth/login", {
                email: email.trim().toLowerCase(),
                password,
              });
        
              localStorage.setItem("token", res.data.token);
              navigate("/dashboard");
            } catch (err) {
              alert("Login failed");
            }
          };
    
  
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e0f2fe, #f8fafc)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* CARD */}
      <div
        style={{
          width: "380px",
          background: "white",
          borderRadius: "16px",
          padding: "32px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
          backdropFilter: "blur(8px)",
border: "1px solid rgba(255,255,255,0.4)",

        }}
      >
        {/* LOGO */}
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <img
  src={logo}
  alt="logo"
  style={{ width: "60px", cursor: "pointer" }}
  onClick={() => navigate("/")}
/>

          <h2 style={{ marginTop: "8px", fontWeight: "600" }}>
            MindDeck<span style={{ color: "#22d3ee" }}>AI</span>
          </h2>
        </div>

        <h3 style={{ textAlign: "center", marginBottom: "20px" }}>
          Sign In
        </h3>

        {/* EMAIL */}
        <label>Email Address</label>
        <input
          type="email"
          placeholder="name@example.com"
          style={inputStyle}
          onChange={(e)=>{setEmail(e.target.value)}}
        />

        {/* PASSWORD */}
        <label style={{ marginTop: "12px" }}>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          style={inputStyle}
          onChange={(e)=>{setPassword(e.target.value)}}
        />

        {/* OPTIONS */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "14px",
            marginTop: "10px",
          }}
        >
          <label>
            <input type="checkbox" /> Remember me
          </label>
          <span style={{ color: "#2563eb", cursor: "pointer" }}>
            Forgot password?
          </span>
        </div>

        {/* SIGN IN BUTTON */}
        <button
        type="button"
  onClick={handleSignin}   // 👈 बस यही add किया
  style={{
    width: "100%",
    marginTop: "20px",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: `
      radial-gradient(circle at top left, #dbeafe, transparent 40%),
      radial-gradient(circle at bottom right, #e0f2fe, transparent 40%),
      linear-gradient(135deg, #eef6ff, #f8fafc)
    `,
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
  }}
>
  Sign In
</button>


        {/* DIVIDER */}
        <div
  style={{
    textAlign: "center",
    margin: "16px 0",
    color: "#94a3b8",
    fontSize: "13px",
  }}
>
  Or continue with
</div>


        {/* GOOGLE */}
        <button
  style={{
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #e5e7eb",
    background: "#fff",
    cursor: "pointer",
    fontWeight: "500",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
  }}
>
  <img
    src="https://www.svgrepo.com/show/475656/google-color.svg"
    alt="google"
    style={{ width: "18px" }}
  />
  Google
</button>


        {/* SIGN UP */}
        <p
          style={{
            textAlign: "center",
            marginTop: "16px",
            fontSize: "14px",
          }}
        >
          Don’t have an account?{" "}
          <span
  style={{ color: "#2563eb", cursor: "pointer" }}
  onClick={() => navigate("/signup")}
>
  Sign Up
</span>

        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #e5e7eb",
  marginTop: "6px",
};








