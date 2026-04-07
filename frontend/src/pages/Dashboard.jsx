import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LayoutDashboard, Layers, PlusCircle, Calendar, BrainCircuit, LogOut, 
  UploadCloud, Flame, Award, BookOpen, Search, Bell, Menu, X, CheckCircle, AlertCircle, FileText, Loader2
} from "lucide-react";
import api from "../services/axios";
import logo from "../assets/logo.png";

export default function Dashboard() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [userName, setUserName] = useState("");

  // Dynamic stats state
  const [stats, setStats] = useState(null);
  const [isLoadingStats, setIsLoadingStats] = useState(true);
  const [recentDecks, setRecentDecks] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/signin");
    
    const handleResize = () => setSidebarOpen(window.innerWidth >= 1024);
    handleResize();
    window.addEventListener('resize', handleResize);

    // Fetch dashboard stats from backend
    const fetchStats = async () => {
      try {
        const res = await api.get("/dashboard/stats");
        console.log("Dashboard stats:", res.data);
        setStats({
          totalDecks: res.data.totalDecks,
          totalFlashcards: res.data.totalFlashcards,
          dailyDue: res.data.dailyDue,
          streak: res.data.streak,
          latestBadge: res.data.latestBadge,
        });
        setRecentDecks(res.data.recentDecks || []);
        if (res.data.userName) setUserName(res.data.userName);
      } catch (err) {
        console.error("Failed to load dashboard stats:", err);
        // Fallback to zeros
        setStats({
          totalDecks: 0,
          totalFlashcards: 0,
          dailyDue: 0,
          streak: 0,
          latestBadge: "Newbie",
        });
      } finally {
        setIsLoadingStats(false);
      }
    };

    fetchStats();

    return () => window.removeEventListener('resize', handleResize);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/signin");
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handlePDFUpload = async (file) => {
    if (!file || file.type !== "application/pdf") {
      setUploadStatus("error");
      setTimeout(() => setUploadStatus(null), 3000);
      return;
    }

    setIsUploading(true);
    setUploadStatus(null);
    const formData = new FormData();
    formData.append("pdf", file);

    try {
      const res = await api.post("/pdf/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log("AI RESPONSE 👉", res.data);
      console.log("Navigating to /study with flashcards and deck:", res.data?.flashcards, res.data?.deck);
      navigate("/study", { state: { flashcards: res.data?.flashcards || [], deckId: res.data?.deck?._id } });
      setUploadStatus("success");
      setTimeout(() => setUploadStatus(null), 4000);
    } catch (err) {
      console.error(err);
      setUploadStatus("error");
      setTimeout(() => setUploadStatus(null), 4000);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = null;
    }
  };

  const onFileInputChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handlePDFUpload(e.target.files[0]);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handlePDFUpload(e.dataTransfer.files[0]);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
  };

  // Helper to format "time ago" for recent decks
  const timeAgo = (dateStr) => {
    const now = new Date();
    const date = new Date(dateStr);
    const diffMs = now - date;
    const diffMin = Math.floor(diffMs / 60000);
    if (diffMin < 60) return `Updated ${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `Updated ${diffHr}h ago`;
    const diffDay = Math.floor(diffHr / 24);
    if (diffDay === 1) return "Updated yesterday";
    return `Updated ${diffDay} days ago`;
  };

  const deckColors = ["bg-emerald-500", "bg-amber-500", "bg-blue-500", "bg-purple-500"];

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans flex flex-row text-gray-800 overflow-hidden text-left relative">
      
      {/* SIDEBAR OVERLAY (MOBILE) */}
      <AnimatePresence>
        {isSidebarOpen && window.innerWidth < 1024 && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* SIDEBAR */}
      <motion.aside
        initial={false}
        animate={{ 
          x: isSidebarOpen ? 0 : -260,
          width: 260
        }}
        transition={{ type: "spring", bounce: 0, duration: 0.4 }}
        className="fixed lg:relative z-50 h-screen bg-white ring-1 ring-gray-200 flex flex-col justify-between shrink-0 overflow-hidden shadow-2xl lg:shadow-[4px_0_24px_rgba(0,0,0,0.02)] lg:translate-x-0"
        style={{ left: 0 }}
      >
        <div className="w-[260px] p-5 h-full flex flex-col">
          <div className="flex items-center justify-between mb-10 pl-2">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-400 p-2 rounded-xl shadow-md shadow-blue-500/20">
                <img src={logo} alt="logo" className="w-6 h-6 object-contain filter brightness-0 invert" />
              </div>
              <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                MindDeck<span className="text-blue-500">AI</span>
              </span>
            </div>
            <button className="lg:hidden text-gray-400 hover:text-gray-800 bg-gray-50 rounded-lg p-1" onClick={() => setSidebarOpen(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 space-y-1.5 overflow-y-auto hide-scrollbar">
            <NavItem icon={<LayoutDashboard size={20}/>} label="Dashboard" active />
            <NavItem icon={<Layers size={20}/>} label="My Decks" />
            <NavItem icon={<PlusCircle size={20}/>} label="Create Deck" />
            <NavItem icon={<Calendar size={20}/>} label="Revision Schedule" />
            <NavItem icon={<BrainCircuit size={20}/>} label="AI Quiz" />
          </nav>

          <div className="pt-5 border-t border-gray-100 mt-4">
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:text-red-600 hover:bg-red-50 transition-all font-medium group"
            >
              <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
              <span>Log out</span>
            </button>
          </div>
        </div>
      </motion.aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden bg-gradient-to-br from-[#f8fafc] to-[#e0f2fe]/40 w-full relative">
        {/* HEADER */}
        <header className="h-20 bg-white/60 backdrop-blur-xl border-b border-gray-200/50 px-6 sm:px-10 flex items-center justify-between shrink-0 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button className="lg:hidden text-gray-600 hover:text-gray-900 transition-colors bg-white p-2 border border-gray-200 shadow-sm rounded-lg" onClick={() => setSidebarOpen(true)}>
              <Menu size={20} />
            </button>
            <div className="relative hidden md:block">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input type="text" placeholder="Search decks..." className="pl-10 pr-4 py-2.5 bg-gray-100/80 border border-transparent focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 rounded-full text-sm outline-none transition-all w-72" />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="relative p-2.5 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-full transition-colors hidden sm:block">
              <Bell size={20} />
              <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
            </button>
            <div className="h-8 w-px bg-gray-200 mx-1 hidden sm:block"></div>
            <div className="flex items-center gap-3 cursor-pointer group hover:bg-white px-2 py-1.5 rounded-full transition-colors border border-transparent hover:border-gray-200 hover:shadow-sm">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-400 flex items-center justify-center text-white font-bold shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
                {userName ? userName.charAt(0) : "?"}
              </div>
              <span className="font-medium text-sm hidden sm:block text-gray-700 pr-2">{userName || "User"}</span>
            </div>
          </div>
        </header>

        {/* SCROLLABLE MAIN */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 lg:p-10 hide-scrollbar pb-20">
          <div className="max-w-6xl mx-auto space-y-8">
            
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row md:items-end justify-between gap-5">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">Welcome back, {userName || "User"}! 👋</h1>
                <p className="text-gray-500 mt-2 text-sm sm:text-base">Here's your flashcard learning overview for today.</p>
              </div>
              <button className="px-5 py-3 sm:py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-sm font-medium transition-all shadow-xl shadow-gray-900/10 flex items-center justify-center gap-2 hover:-translate-y-0.5 active:translate-y-0" onClick={triggerFileUpload}>
                <BrainCircuit size={18} />
                Generate Flashcards
              </button>
            </motion.div>

            {/* STATS GRID */}
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {isLoadingStats ? (
                <>
                  <SkeletonStatCard />
                  <SkeletonStatCard />
                  <SkeletonStatCard />
                  <SkeletonStatCard />
                </>
              ) : (
                <>
                  <StatCard icon={<BookOpen className="text-blue-600 fill-blue-100"/>} title="Daily Due Cards" value={stats?.dailyDue ?? 0} subtitle={`${stats?.totalFlashcards ?? 0} total cards`} bg="bg-blue-50 border-blue-100" />
                  <StatCard icon={<Flame className="text-orange-500 fill-orange-100"/>} title="Current Streak" value={`${stats?.streak ?? 0} Days`} subtitle="Keep it going!" bg="bg-orange-50 border-orange-100" />
                  <StatCard icon={<Layers className="text-purple-600 fill-purple-100"/>} title="Total Decks" value={stats?.totalDecks ?? 0} subtitle={`${stats?.totalFlashcards ?? 0} flashcards`} bg="bg-purple-50 border-purple-100" />
                  <StatCard icon={<Award className="text-teal-600 fill-emerald-100"/>} title="Latest Badge" value={stats?.latestBadge ?? "Newbie"} subtitle="Keep creating cards!" bg="bg-emerald-50 border-emerald-100" />
                </>
              )}
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* LEFT COLUMN */}
              <div className="lg:col-span-2 space-y-8">
                
                {/* AI GENERATOR UPLOAD */}
                <motion.section variants={itemVariants} className="bg-white rounded-[2rem] p-1.5 border border-gray-200/70 shadow-[0_8px_30px_rgba(0,0,0,0.04)] relative overflow-hidden group/outer">
                  <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500"></div>
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                          <BrainCircuit className="text-indigo-600 w-6 h-6"/> Generate with AI
                        </h2>
                        <p className="text-sm text-gray-500 mt-1 max-w-lg">Upload a PDF document to automatically extract definitions, concepts, and create stunning flashcard decks instantly.</p>
                      </div>
                    </div>

                    <div 
                      className={`w-full border-2 border-dashed rounded-2xl p-8 transition-all flex flex-col items-center justify-center text-center cursor-pointer relative overflow-hidden group
                        ${dragActive ? 'border-indigo-500 bg-indigo-50/50 scale-[1.02]' : 'border-gray-300 bg-gray-50/50 hover:bg-gray-50 hover:border-indigo-300'}
                        ${isUploading ? 'pointer-events-none' : ''}
                      `}
                      onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop} onClick={triggerFileUpload}
                    >
                      <input type="file" ref={fileInputRef} onChange={onFileInputChange} accept=".pdf" className="hidden" />
                      
                      {isUploading ? (
                        <div className="flex flex-col items-center animate-pulse py-4">
                          <Loader2 className="w-12 h-12 text-indigo-500 animate-spin mb-4" />
                          <h3 className="font-bold text-xl text-gray-900">Analyzing Document...</h3>
                          <p className="text-xs sm:text-sm text-indigo-700 mt-2 font-medium bg-indigo-100 px-4 py-1.5 rounded-full ring-2 ring-indigo-50">Extracting key concepts & definitions</p>
                        </div>
                      ) : uploadStatus === 'success' ? (
                        <motion.div initial={{scale:0.8, opacity:0}} animate={{scale:1, opacity:1}} className="flex flex-col items-center text-green-600 py-4">
                          <CheckCircle className="w-14 h-14 mb-3 drop-shadow-md" />
                          <h3 className="font-bold text-xl text-gray-900">Flashcards Generated!</h3>
                          <p className="text-sm text-gray-500 mt-1">Your new deck has been created successfully.</p>
                        </motion.div>
                      ) : uploadStatus === 'error' ? (
                        <motion.div initial={{scale:0.8, opacity:0}} animate={{scale:1, opacity:1}} className="flex flex-col items-center text-red-500 py-4">
                          <AlertCircle className="w-14 h-14 mb-3 drop-shadow-md" />
                          <h3 className="font-bold text-xl text-gray-900">Upload Failed</h3>
                          <p className="text-sm text-gray-500 mt-1">Please ensure the file is a valid PDF and try again.</p>
                        </motion.div>
                      ) : (
                        <div className="py-2 flex flex-col items-center">
                          <div className="w-16 h-16 rounded-2xl bg-white border border-gray-100 text-indigo-600 flex items-center justify-center mb-5 group-hover:-translate-y-2 transition-transform duration-300 shadow-xl shadow-indigo-100/50 ring-4 ring-indigo-50">
                            <UploadCloud size={30} strokeWidth={2.5}/>
                          </div>
                          <h3 className="font-bold text-gray-900 text-lg sm:text-xl">Click or drag PDF here</h3>
                          <p className="text-sm text-gray-500 mt-2 max-w-sm">
                            Our AI will read your document and magically generate a complete flashcard deck for you to study.
                          </p>
                          <div className="mt-6 px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-indigo-600 shadow-sm group-hover:shadow-md transition-all hover:bg-gray-50">
                            Browse Files
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.section>

                {/* RECENT DECKS — DYNAMIC */}
                <motion.section variants={itemVariants}>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Recent Decks</h2>
                    <button className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors bg-blue-50 hover:bg-blue-100 px-4 py-1.5 rounded-full">View all</button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    {isLoadingStats ? (
                      <>
                        <SkeletonDeckCard />
                        <SkeletonDeckCard />
                      </>
                    ) : (
                      <>
                        {recentDecks.length > 0 ? (
                          recentDecks.map((deck, i) => (
                            <DeckCard
                              key={deck._id}
                              title={deck.title}
                              count={`${deck.cardCount} cards`}
                              date={timeAgo(deck.updatedAt)}
                              color={deckColors[i % deckColors.length]}
                            />
                          ))
                        ) : (
                          <div className="col-span-2 text-center py-8 text-gray-400">
                            <Layers className="w-10 h-10 mx-auto mb-3 opacity-40" />
                            <p className="font-semibold">No decks yet</p>
                            <p className="text-sm">Upload a PDF to create your first deck!</p>
                          </div>
                        )}
                      </>
                    )}
                    <div 
                      className="rounded-2xl border-2 border-dashed border-gray-200 hover:border-blue-400 hover:bg-blue-50/50 bg-white transition-all flex flex-col items-center justify-center p-6 cursor-pointer min-h-[140px] group"
                      onClick={() => {}}
                    >
                      <PlusCircle className="w-8 h-8 text-gray-400 group-hover:text-blue-500 mb-2 transition-colors duration-300 group-hover:rotate-90" />
                      <span className="text-sm font-semibold text-gray-500 group-hover:text-blue-600 transition-colors">Create Empty Deck</span>
                    </div>
                  </div>
                </motion.section>

              </div>

              {/* RIGHT COLUMN */}
              <div className="space-y-8">
                {/* QUICK ACTIONS */}
                <motion.section variants={itemVariants} className="bg-white rounded-3xl p-7 border border-gray-200/80 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
                  <h2 className="text-lg font-bold text-gray-900 mb-5">Quick Actions</h2>
                  <div className="space-y-4">
                    <ActionBtn icon={<BookOpen className="text-blue-600" size={20}/>} title="Start Revision" desc="Review your due cards" primary />
                    <ActionBtn icon={<PlusCircle className="text-gray-700" size={20}/>} title="Create Manual Deck" desc="Build flashcards from scratch" onClick={() => {}} />
                    <ActionBtn icon={<FileText className="text-gray-700" size={20}/>} title="Import CSV" desc="Import existing deck data" onClick={() => {}} />
                  </div>
                </motion.section>

                {/* ACHIEVEMENTS — DYNAMIC */}
                <motion.section variants={itemVariants} className="bg-gradient-to-br from-indigo-900 via-blue-900 to-slate-900 rounded-3xl p-7 text-white shadow-2xl shadow-blue-900/20 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 group-hover:bg-white/10 transition-colors duration-700"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl translate-y-1/2 -translate-x-1/3"></div>
                  
                  <h2 className="text-lg font-bold mb-1 relative z-10 flex items-center gap-2">
                    {stats?.latestBadge === "100 Cards" ? "Centurion" : stats?.latestBadge === "50 Cards" ? "Card Master" : "Pro Learner"} <Flame className="w-4 h-4 text-orange-400 fill-orange-400" />
                  </h2>
                  <p className="text-indigo-200 text-sm mb-6 relative z-10">
                    {stats?.totalFlashcards ?? 0} flashcards created so far!
                  </p>
                  
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10 relative z-10 flex items-center gap-4 hover:bg-white/20 transition-colors cursor-pointer">
                    <div className="w-14 h-14 shrink-0 rounded-full bg-gradient-to-tr from-yellow-400 via-orange-400 to-red-400 flex items-center justify-center shadow-lg shadow-orange-500/30 transform -rotate-12 group-hover:rotate-0 transition-transform duration-500 border-2 border-white/30">
                      <Award className="text-white w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-base leading-tight tracking-wide">{stats?.latestBadge ?? "Newbie"}</h4>
                      <p className="text-xs font-medium text-indigo-200 mt-1">
                        {stats?.latestBadge === "100 Cards" ? "Created 100+ flashcards" :
                         stats?.latestBadge === "50 Cards"  ? "Created 50+ flashcards" :
                         stats?.latestBadge === "10 Cards"  ? "Created 10+ flashcards" :
                         "Start creating flashcards!"}
                      </p>
                    </div>
                  </div>
                </motion.section>
              </div>

            </div>
          </div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .skeleton-shimmer {
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s ease-in-out infinite;
        }
      `}} />
    </div>
  );
}

function NavItem({ icon, label, active }) {
  return (
    <div className={`flex items-center gap-3.5 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 font-semibold text-sm
      ${active ? 'bg-blue-50 text-blue-700 shadow-sm shadow-blue-100' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
    `}>
      <span className={active ? 'text-blue-600' : 'text-gray-400'}>{icon}</span>
      <span>{label}</span>
    </div>
  );
}

function StatCard({ icon, title, value, subtitle, bg }) {
  return (
    <motion.div variants={{hidden:{opacity:0, scale:0.95}, visible:{opacity:1, scale:1}}} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
      <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full ${bg} opacity-50 blur-2xl group-hover:scale-150 transition-transform duration-700`}></div>
      <div className="relative z-10">
        <div className={`w-12 h-12 rounded-2xl ${bg} flex items-center justify-center mb-4 border`}>
          {icon}
        </div>
        <p className="text-sm font-semibold text-gray-500 mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-gray-900 mb-1 tracking-tight">{value}</h3>
        <p className="text-xs font-semibold text-gray-400">{subtitle}</p>
      </div>
    </motion.div>
  );
}

function SkeletonStatCard() {
  return (
    <motion.div variants={{hidden:{opacity:0, scale:0.95}, visible:{opacity:1, scale:1}}} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] relative overflow-hidden">
      <div className="relative z-10 space-y-4">
        <div className="w-12 h-12 rounded-2xl skeleton-shimmer"></div>
        <div className="w-24 h-4 rounded skeleton-shimmer"></div>
        <div className="w-16 h-8 rounded skeleton-shimmer"></div>
        <div className="w-28 h-3 rounded skeleton-shimmer"></div>
      </div>
    </motion.div>
  );
}

function SkeletonDeckCard() {
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-sm relative overflow-hidden">
      <div className="space-y-3">
        <div className="flex justify-between">
          <div className="w-32 h-5 rounded skeleton-shimmer"></div>
          <div className="w-16 h-5 rounded skeleton-shimmer"></div>
        </div>
        <div className="w-24 h-4 rounded skeleton-shimmer"></div>
      </div>
    </div>
  );
}

function DeckCard({ title, count, date, color }) {
  return (
    <motion.div whileHover={{ y: -4, scale: 1.01 }} className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-sm hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 cursor-pointer group flex items-start gap-4 reltive overflow-hidden">
      <div className={`w-1.5 absolute left-0 top-4 bottom-4 rounded-r-full ${color} shrink-0 opacity-70 group-hover:opacity-100 transition-opacity`}></div>
      <div className="pl-2 w-full">
        <div className="flex justify-between items-start">
          <h4 className="font-bold text-gray-900 text-base group-hover:text-blue-600 transition-colors">{title}</h4>
          <span className="bg-gray-100/80 border border-gray-200 px-3 py-1 rounded-full text-xs font-bold text-gray-700">{count}</span>
        </div>
        <div className="flex items-center gap-2 mt-3 text-xs font-medium text-gray-500 bg-gray-50 w-fit px-2 py-1 rounded-md">
          <Calendar size={12} className="text-gray-400" />
          <span>{date}</span>
        </div>
      </div>
    </motion.div>
  );
}

function ActionBtn({ icon, title, desc, primary, onClick }) {
  return (
    <div 
      onClick={onClick}
      className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all duration-300 group border
        ${primary ? 'bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 hover:border-blue-300 shadow-sm shadow-blue-500/10 hover:shadow-md' : 'bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50 hover:shadow-md shadow-sm'}
      `}
    >
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 shadow-sm
        ${primary ? 'bg-white shadow-blue-200 text-blue-600' : 'bg-white border border-gray-200 shadow-gray-200/50 text-gray-600'}
      `}>
        {icon}
      </div>
      <div>
        <h4 className={`text-sm font-bold ${primary ? 'text-blue-900' : 'text-gray-900'}`}>{title}</h4>
        <p className={`text-xs mt-0.5 font-medium ${primary ? 'text-blue-600/80' : 'text-gray-500'}`}>{desc}</p>
      </div>
    </div>
  );
}
