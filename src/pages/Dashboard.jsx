import bg from "../assets/space-bg.jpg";

export default function Dashboard() {
  return (
    <div
      className="min-h-screen p-6 text-white"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Glass Outer Container */}
      <div
        className="max-w-6xl mx-auto rounded-3xl p-6
                   backdrop-blur-md bg-white/5
                   border border-cyan-400
                   shadow-[0_0_40px_#38bdf8]"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-10">
          <div className="text-3xl font-semibold text-cyan-300">
            Minddeckai
          </div>
          <div className="text-2xl">🔔</div>
        </div>

        {/* Stats Section */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 mb-14">
          {/* Cards Due Circle */}
          <div
            className="relative w-44 h-44 flex items-center justify-center
                       rounded-full border-4 border-cyan-400
                       shadow-[0_0_30px_#38bdf8]"
          >
            <div className="text-center">
              <div className="text-5xl font-bold">42</div>
              <div className="text-sm text-gray-300 leading-tight">
                Cards <br /> Due Today
              </div>
            </div>
          </div>

          {/* 7 Day Streak Card */}
          <div
            className="flex items-center gap-4 px-6 py-4 rounded-2xl
                       border border-cyan-400
                       bg-black/40 backdrop-blur-md
                       shadow-[0_0_25px_#38bdf8]"
          >
            <div className="text-3xl drop-shadow-[0_0_10px_orange]">
              🔥
            </div>
            <div className="leading-tight">
              <div className="text-xl font-bold">7 Day</div>
              <div className="text-sm text-gray-300">Streak</div>
            </div>
          </div>
        </div>

        {/* Knowledge Decks */}
        <h2 className="text-xl text-center mb-6">
          Knowledge Decks
        </h2>

        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <DeckCard title="Quantum Physics" rating={3} />
          <DeckCard title="Neuroscience" rating={2} />
          <DeckCard title="Ancient History" rating={2} />
        </div>

        {/* Start Mission Button */}
        <div className="flex justify-center">
          <button
            className="px-12 py-4 rounded-xl text-lg font-medium
                       bg-gradient-to-r from-cyan-400 to-purple-500
                       shadow-[0_0_30px_#38bdf8]
                       hover:scale-105 transition"
          >
            START MISSION
          </button>
        </div>
      </div>
    </div>
  );
}

/* Deck Card Component */
function DeckCard({ title, rating }) {
  return (
    <div
      className="w-60 p-5 rounded-xl text-center
                 border border-cyan-400
                 bg-black/40 backdrop-blur-md
                 shadow-[0_0_20px_#38bdf8]"
    >
      <h3 className="mb-3 text-lg">{title}</h3>
      <div className="text-yellow-400 text-lg">
        {"★".repeat(rating)}
        {"☆".repeat(3 - rating)}
      </div>
    </div>
  );
}

