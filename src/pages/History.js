import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, Filter, Download, TrendingUp, TrendingDown, Minus } from "lucide-react";
import API from "../services/api";

export default function History() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  useEffect(() => {
    applyFilter();
  }, [data, filter]);

  const fetchHistory = async () => {
    try {
      const res = await API.get("/mood/list/");
      setData(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching history:", error);
      setLoading(false);
    }
  };

  const applyFilter = () => {
    if (filter === "all") {
      setFilteredData(data);
    } else {
      setFilteredData(data.filter(entry => entry.time_of_day === filter));
    }
  };

  const getMoodIcon = (level) => {
    if (level >= 7) return <TrendingUp className="w-4 h-4 text-green-400" />;
    if (level <= 4) return <TrendingDown className="w-4 h-4 text-red-400" />;
    return <Minus className="w-4 h-4 text-yellow-400" />;
  };

  const getMoodColor = (level) => {
    if (level >= 7) return "text-green-400";
    if (level <= 4) return "text-red-400";
    return "text-yellow-400";
  };

  const getSleepColor = (level) => {
    if (level <= 3) return "text-green-400";
    if (level <= 6) return "text-yellow-400";
    return "text-blue-400";
  };

  const getTimeIcon = (timeOfDay) => {
    switch (timeOfDay) {
      case "morning": return "🌅";
      case "noon": return "☀️";
      case "evening": return "🌙";
      default: return "🌅";
    }
  };

  const exportData = () => {
    const csv = [
      ["Date", "Time", "Mood Level", "Sleepiness Level", "Time of Day"],
      ...data.map(entry => [
        new Date(entry.created_at).toLocaleDateString(),
        new Date(entry.created_at).toLocaleTimeString(),
        entry.mood_level,
        entry.sleepiness_level,
        entry.time_of_day
      ])
    ].map(row => row.join(",")).join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mood-history.csv";
    a.click();
  };

  if (loading) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-white/60">Loading your history...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-bg">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Mood History</h1>
              <p className="text-white/80">Track your emotional journey over time</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={exportData}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white hover:bg-white/20 transition-all"
            >
              <Download className="w-4 h-4" />
              Export Data
            </motion.button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="glass-morphism rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white/60 text-sm">Total Entries</span>
                <Calendar className="w-4 h-4 text-white/40" />
              </div>
              <p className="text-2xl font-bold text-white">{data.length}</p>
            </div>
            <div className="glass-morphism rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white/60 text-sm">Avg Mood</span>
                {getMoodIcon(data.length > 0 ? Math.round(data.reduce((acc, curr) => acc + curr.mood_level, 0) / data.length) : 5)}
              </div>
              <p className={`text-2xl font-bold ${getMoodColor(data.length > 0 ? Math.round(data.reduce((acc, curr) => acc + curr.mood_level, 0) / data.length) : 5)}`}>
                {data.length > 0 ? Math.round(data.reduce((acc, curr) => acc + curr.mood_level, 0) / data.length) : 0}
              </p>
            </div>
            <div className="glass-morphism rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white/60 text-sm">Best Day</span>
                <TrendingUp className="w-4 h-4 text-green-400" />
              </div>
              <p className="text-2xl font-bold text-green-400">
                {data.length > 0 ? Math.max(...data.map(d => d.mood_level)) : 0}
              </p>
            </div>
            <div className="glass-morphism rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white/60 text-sm">Current Streak</span>
                <span className="text-2xl">🔥</span>
              </div>
              <p className="text-2xl font-bold text-orange-400">15</p>
            </div>
          </div>

          {/* Filter */}
          <div className="glass-morphism rounded-xl p-4 mb-6">
            <div className="flex items-center gap-4">
              <Filter className="w-5 h-5 text-white/60" />
              <div className="flex gap-2">
                {["all", "morning", "noon", "evening"].map((filterOption) => (
                  <button
                    key={filterOption}
                    onClick={() => setFilter(filterOption)}
                    className={`px-4 py-2 rounded-lg transition-all capitalize ${
                      filter === filterOption
                        ? "bg-white/20 text-white"
                        : "text-white/60 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {filterOption === "all" ? "All Time" : filterOption}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* History List */}
          <div className="space-y-3">
            {filteredData.length === 0 ? (
              <div className="glass-morphism rounded-xl p-12 text-center">
                <Calendar className="w-16 h-16 text-white/20 mx-auto mb-4" />
                <p className="text-white/60">No mood entries found for this filter.</p>
              </div>
            ) : (
              filteredData.map((entry, index) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="glass-morphism rounded-xl p-4 hover:bg-white/5 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-2xl">{getTimeIcon(entry.time_of_day)}</div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-white font-medium">
                            {new Date(entry.created_at).toLocaleDateString('en-US', { 
                              weekday: 'short',
                              month: 'short', 
                              day: 'numeric' 
                            })}
                          </span>
                          <span className="text-white/40 text-sm">
                            {new Date(entry.created_at).toLocaleTimeString('en-US', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </span>
                          <span className="px-2 py-1 bg-white/10 rounded text-xs text-white/60 capitalize">
                            {entry.time_of_day}
                          </span>
                        </div>
                        <div className="flex items-center gap-6 text-sm">
                          <div className="flex items-center gap-2">
                            <span className="text-white/60">Mood:</span>
                            <span className={`font-semibold ${getMoodColor(entry.mood_level)}`}>
                              {entry.mood_level}/10
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-white/60">Sleep:</span>
                            <span className={`font-semibold ${getSleepColor(entry.sleepiness_level)}`}>
                              {entry.sleepiness_level}/10
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getMoodIcon(entry.mood_level)}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
