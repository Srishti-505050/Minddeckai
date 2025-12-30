import { useNavigate } from "react-router-dom";
import bg from "../assets/space-bg.jpg";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="border-2 border-cyan-400 p-10 rounded-xl shadow-[0_0_40px_#38bdf8] w-[90%] max-w-4xl">
        <div className="flex flex-col items-center py-20">
          <h1 className="text-white text-6xl font-semibold mb-12">
            Minddeckai
          </h1>

          <div className="flex gap-8">
            <button
              onClick={() => navigate("/signup")}
              className="px-8 py-3 rounded-full text-white border border-cyan-400
                         shadow-[0_0_15px_#38bdf8] hover:shadow-[0_0_30px_#38bdf8]
                         transition"
            >
              SIGN UP
            </button>

         
            <button
  onClick={() => navigate("/signin")}
  className="px-8 py-3 rounded-full text-white border border-cyan-400
             shadow-[0_0_15px_#38bdf8] hover:shadow-[0_0_30px_#38bdf8]
             transition"
>
  SIGN IN
</button>

          </div>
        </div>
      </div>
    </div>
  );
}
