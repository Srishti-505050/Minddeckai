import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/axios";
import { ArrowLeft } from "lucide-react";

export default function Summary() {
  const { deckId } = useParams();
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await api.get(`/decks/${deckId}`);
        console.log(res.data);
        
        // Correct data extraction with safe fallback
        setSummary(res.data.summary || res.data.deck?.summary || "");
      } catch (error) {
        console.error("Error fetching summary:", error);
      } finally {
        setLoading(false);
      }
    };

    if (deckId) {
      fetchSummary();
    }
  }, [deckId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-xl text-indigo-600 font-semibold animate-pulse">Loading summary...</div>
      </div>
    );
  }

  // Add UI fallback
  if (!summary) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
        <div className="bg-white px-10 py-14 shadow-2xl rounded-3xl max-w-2xl w-full text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">No summary found</h2>
          <p className="text-gray-600 mb-8">This deck doesn't have a summary available.</p>
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2 rounded-lg bg-indigo-600 text-white font-semibold shadow hover:bg-indigo-700 transition flex items-center justify-center gap-2 mx-auto"
          >
            <ArrowLeft size={20} /> Go Back
          </button>
        </div>
      </div>
    );
  }

  // Ensure summary renders properly inside JSX
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="px-8 py-10">
          <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-100">
            <h1 className="text-3xl font-extrabold text-gray-900">Deck Summary</h1>
            <button
              onClick={() => navigate(-1)}
              className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors"
              title="Go Back"
            >
              <ArrowLeft size={24} />
            </button>
          </div>
          
          <div className="prose prose-indigo max-w-none">
            <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {summary}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
