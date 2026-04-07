import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import SplashScreen from "./components/SplashScreen";
import LandingPage from "./pages/LandingPage";
import Signin from "./pages/Signin";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import StudyOptions from "./pages/StudyOptions";
import FlashcardsPage from "./pages/FlashcardsPage";
import Summary from "./pages/Summary";

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500); // smooth splash duration

    return () => clearTimeout(timer);
  }, []);

  // ✅ Splash ONLY ONCE
  if (showSplash) {
    return <SplashScreen />;
  }

  // ✅ After splash → routing
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={ <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>} />
    <Route path="/study" element={<StudyOptions/>}/>
    <Route path="/flashcards" element={<FlashcardsPage/>}/>
    <Route path="/summary/:deckId" element={<Summary/>}/>
    </Routes>
  );
}

export default App;






















