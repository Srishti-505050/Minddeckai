import logo from "../assets/logo.png";

export default function SplashScreen() {
  return (
    <div
      style={{
        height: "100vh",
        background: "linear-gradient(135deg, #020617, #0f172a)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <img
        src={logo}
        alt="logo"
        style={{
          width: "120px",
          animation: "logoZoom 2.2s ease-in-out forwards",
        }}
      />

      <style>
        {`
          @keyframes logoZoom {
            0% {
              transform: scale(0.6);
              opacity: 0;
            }
            50% {
              opacity: 1;
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }
        `}
      </style>
    </div>
  );
}
9

/* ADD THIS IN index.css */







