import React, { useEffect, useState } from "react";
import API from "../services/api";
import MoodTracker from "../components/MoodTracker";
import MoodGraph from "../components/MoodGraph";
import ChatBox from "../components/ChatBox";
import Recommendations from "../components/Recommendations";

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [currentMood, setCurrentMood] = useState(5);
  const [currentSleep, setCurrentSleep] = useState(5);
  const [currentTime, setCurrentTime] = useState("morning");
  const [isLoading, setIsLoading] = useState(true);

  const fetchMoods = async () => {
    try {
      const res = await API.get("/mood/list/");
      setData(res.data);
    } catch (error) {
      console.error("Error fetching moods:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMoods();
  }, []);

  const getCurrentDateTime = () => {
    const now = new Date();
    const hour = now.getHours();
    
    // Determine time of day
    if (hour >= 5 && hour < 12) {
      setCurrentTime("morning");
    } else if (hour >= 12 && hour < 17) {
      setCurrentTime("noon");
    } else {
      setCurrentTime("evening");
    }
  };

  useEffect(() => {
    getCurrentDateTime();
    const interval = setInterval(getCurrentDateTime, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="text-3xl">🧠</div>
              <h1 className="text-2xl font-bold text-gray-800">Mental Therapy AI</h1>
            </div>
            <div className="text-sm text-gray-600">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-500 to-green-500 text-white p-6 rounded-xl shadow-lg mb-8">
          <h2 className="text-xl font-semibold mb-2">Welcome back! 👋</h2>
          <p className="text-blue-100">
            How are you feeling today? Track your mood, chat with our AI, or get personalized recommendations.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-8">
            <MoodTracker refresh={fetchMoods} />
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
                <div className="text-3xl mb-2">📊</div>
                <h3 className="font-semibold text-gray-800">Total Entries</h3>
                <p className="text-2xl font-bold text-blue-600">{data.length}</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
                <div className="text-3xl mb-2">🎯</div>
                <h3 className="font-semibold text-gray-800">Current Time</h3>
                <p className="text-lg font-bold text-green-600 capitalize">{currentTime}</p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            <ChatBox />
          </div>
        </div>

        {/* Full Width Sections */}
        <div className="mt-8 space-y-8">
          <MoodGraph data={data} />
          
          <Recommendations 
            mood={currentMood} 
            sleep={currentSleep} 
            time={currentTime}
          />
        </div>

        {/* Quick Stats */}
        {data.length > 0 && (
          <div className="mt-8 bg-white p-6 rounded-xl shadow-lg border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Insights</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl mb-1">😊</div>
                <p className="text-sm text-gray-600">Best Mood</p>
                <p className="text-lg font-bold text-green-600">
                  {Math.max(...data.map(d => d.mood_level))}
                </p>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-1">😴</div>
                <p className="text-sm text-gray-600">Most Sleepy</p>
                <p className="text-lg font-bold text-orange-600">
                  {Math.max(...data.map(d => d.sleepiness_level))}
                </p>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-1">🌅</div>
                <p className="text-sm text-gray-600">Morning Entries</p>
                <p className="text-lg font-bold text-blue-600">
                  {data.filter(d => d.time_of_day === 'morning').length}
                </p>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-1">📈</div>
                <p className="text-sm text-gray-600">Avg Mood</p>
                <p className="text-lg font-bold text-purple-600">
                  {(data.reduce((sum, d) => sum + d.mood_level, 0) / data.length).toFixed(1)}
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-600">
            <p>💚 This AI assistant is here to support you, but not replace professional mental health care.</p>
            <p className="mt-2">If you're in crisis, please reach out to a mental health professional or emergency services.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
