import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from "recharts";
import { motion } from "framer-motion";
import { TrendingUp, Activity, Calendar } from "lucide-react";

export default function MoodGraph({ data }) {
  const formatData = (rawData) => {
    return rawData.map(entry => ({
      ...entry,
      date: new Date(entry.created_at).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      }),
      time: new Date(entry.created_at).toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      })
    }));
  };

  const formattedData = formatData(data || []);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-morphism p-3 rounded-lg border border-white/20">
          <p className="text-white font-medium">{`${label}`}</p>
          <p className="text-pink-300">{`Mood: ${payload[0].value}`}</p>
          <p className="text-blue-300">{`Sleepiness: ${payload[1].value}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-morphism rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Mood Trends</h2>
          <p className="text-white/80">Track your emotional patterns over time</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 text-pink-400">
            <TrendingUp className="w-5 h-5" />
            <span className="text-sm">Mood</span>
          </div>
          <div className="flex items-center gap-2 text-blue-400">
            <Activity className="w-5 h-5" />
            <span className="text-sm">Sleep</span>
          </div>
        </div>
      </div>

      {formattedData.length === 0 ? (
        <div className="text-center py-12">
          <Calendar className="w-16 h-16 text-white/20 mx-auto mb-4" />
          <p className="text-white/60">No mood data yet. Start tracking to see your patterns!</p>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={formattedData}>
            <defs>
              <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ec4899" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#ec4899" stopOpacity={0.1}/>
              </linearGradient>
              <linearGradient id="sleepGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              dataKey="date" 
              stroke="rgba(255,255,255,0.6)"
              tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
            />
            <YAxis 
              stroke="rgba(255,255,255,0.6)"
              tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
              domain={[0, 10]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="mood_level"
              stroke="#ec4899"
              strokeWidth={2}
              fill="url(#moodGradient)"
              name="Mood Level"
            />
            <Area
              type="monotone"
              dataKey="sleepiness_level"
              stroke="#3b82f6"
              strokeWidth={2}
              fill="url(#sleepGradient)"
              name="Sleepiness Level"
            />
          </AreaChart>
        </ResponsiveContainer>
      )}

      {formattedData.length > 0 && (
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="text-center">
            <p className="text-white/60 text-sm">Average Mood</p>
            <p className="text-2xl font-bold text-pink-400">
              {Math.round(formattedData.reduce((acc, curr) => acc + curr.mood_level, 0) / formattedData.length)}
            </p>
          </div>
          <div className="text-center">
            <p className="text-white/60 text-sm">Avg Sleepiness</p>
            <p className="text-2xl font-bold text-blue-400">
              {Math.round(formattedData.reduce((acc, curr) => acc + curr.sleepiness_level, 0) / formattedData.length)}
            </p>
          </div>
          <div className="text-center">
            <p className="text-white/60 text-sm">Total Entries</p>
            <p className="text-2xl font-bold text-white">
              {formattedData.length}
            </p>
          </div>
        </div>
      )}
    </motion.div>
  );
}
