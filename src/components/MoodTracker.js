import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Moon, Sun, Cloud } from "lucide-react";
import API from "../services/api";

export default function MoodTracker({ currentMood, currentSleep, currentTime, setCurrentMood, setCurrentSleep, refresh }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const submitMood = async () => {
    setIsSubmitting(true);
    try {
      await API.post("/mood/add/", {
        mood_level: currentMood,
        sleepiness_level: currentSleep,
        time_of_day: currentTime
      });
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
      refresh();
    } catch (error) {
      console.error("Error submitting mood:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getMoodEmoji = (level) => {
    if (level <= 3) return "😔";
    if (level <= 5) return "😐";
    if (level <= 7) return "🙂";
    return "😊";
  };

  const getTimeIcon = (timeOfDay) => {
    switch (timeOfDay) {
      case "morning": return <Sun className="w-5 h-5" />;
      case "noon": return <Cloud className="w-5 h-5" />;
      case "evening": return <Moon className="w-5 h-5" />;
      default: return <Sun className="w-5 h-5" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-morphism rounded-2xl p-6 max-w-md mx-auto"
    >
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">How are you feeling?</h2>
        <p className="text-white/80">Track your emotional state</p>
      </div>

      {/* Mood Slider */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <label className="text-white font-medium flex items-center gap-2">
            <Heart className="w-5 h-5 text-pink-400" />
            Mood Level
          </label>
          <span className="text-2xl">{getMoodEmoji(currentMood)}</span>
        </div>
        <div className="relative">
          <input
            type="range"
            min="1"
            max="10"
            value={currentMood}
            onChange={(e) => setCurrentMood(parseInt(e.target.value))}
            className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, #ef4444 0%, #eab308 50%, #22c55e 100%)`
            }}
          />
          <div className="flex justify-between text-xs text-white/60 mt-1">
            <span>1</span>
            <span>5</span>
            <span>10</span>
          </div>
        </div>
        <p className="text-center text-white/80 mt-2">Level: {currentMood}</p>
      </div>

      {/* Sleepiness Slider */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <label className="text-white font-medium flex items-center gap-2">
            <Moon className="w-5 h-5 text-blue-400" />
            Sleepiness Level
          </label>
          <span className="text-lg">😴</span>
        </div>
        <div className="relative">
          <input
            type="range"
            min="1"
            max="10"
            value={currentSleep}
            onChange={(e) => setCurrentSleep(parseInt(e.target.value))}
            className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #3b82f6 0%, #8b5cf6 100%)`
            }}
          />
          <div className="flex justify-between text-xs text-white/60 mt-1">
            <span>Alert</span>
            <span>Moderate</span>
            <span>Very Sleepy</span>
          </div>
        </div>
        <p className="text-center text-white/80 mt-2">Level: {currentSleep}</p>
      </div>

      {/* Time of Day */}
      <div className="mb-6">
        <label className="text-white font-medium block mb-3">Time of Day</label>
        <div className="grid grid-cols-3 gap-2">
          {["morning", "noon", "evening"].map((timeOfDay) => (
            <button
              key={timeOfDay}
              onClick={() => setCurrentTime(timeOfDay)}
              className={`p-3 rounded-lg border transition-all ${
                currentTime === timeOfDay
                  ? "bg-white/20 border-white/40 text-white"
                  : "bg-white/5 border-white/20 text-white/60 hover:bg-white/10"
              }`}
            >
              <div className="flex flex-col items-center gap-1">
                {getTimeIcon(timeOfDay)}
                <span className="text-sm capitalize">{timeOfDay}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={submitMood}
        disabled={isSubmitting}
        className="w-full therapeutic-gradient text-white font-semibold py-3 px-6 rounded-lg transition-all disabled:opacity-50"
      >
        {isSubmitting ? "Saving..." : "Save Mood Entry"}
      </motion.button>

      {/* Success Message */}
      {showSuccess && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 bg-green-500/20 border border-green-500/40 rounded-lg text-green-100 text-center"
        >
          ✓ Mood entry saved successfully!
        </motion.div>
      )}
    </motion.div>
  );
}
