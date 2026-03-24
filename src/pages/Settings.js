import React, { useState } from "react";
import { motion } from "framer-motion";
import { Bell, Shield, Database, HelpCircle, Trash2, RefreshCw, Moon, Sun } from "lucide-react";

export default function Settings() {
  const [notifications, setNotifications] = useState({
    daily: true,
    weekly: false,
    insights: true,
    recommendations: true
  });

  const [privacy, setPrivacy] = useState({
    dataSharing: false,
    analytics: true,
    crashReports: true
  });

  const handleNotificationChange = (key) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handlePrivacyChange = (key) => {
    setPrivacy(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const clearData = () => {
    if (window.confirm("Are you sure you want to clear all your data? This action cannot be undone.")) {
      // Implement clear data functionality
      console.log("Clearing data...");
    }
  };

  const exportData = () => {
    // Implement export data functionality
    console.log("Exporting data...");
  };

  return (
    <div className="min-h-screen gradient-bg">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <h1 className="text-3xl font-bold text-white mb-8">Settings</h1>

          {/* Notifications */}
          <div className="glass-morphism rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <Bell className="w-6 h-6 text-white/60" />
              <h2 className="text-xl font-semibold text-white">Notifications</h2>
            </div>
            
            <div className="space-y-4">
              {[
                { key: "daily", label: "Daily Mood Reminders", desc: "Get reminded to log your mood daily" },
                { key: "weekly", label: "Weekly Insights", desc: "Receive weekly mood analysis" },
                { key: "insights", label: "Personal Insights", desc: "Notifications about your mood patterns" },
                { key: "recommendations", label: "Content Recommendations", desc: "Get personalized content suggestions" }
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-white font-medium">{item.label}</p>
                    <p className="text-white/60 text-sm">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => handleNotificationChange(item.key)}
                    className={`w-12 h-6 rounded-full transition-all ${
                      notifications[item.key] ? "bg-green-500" : "bg-white/20"
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-all ${
                      notifications[item.key] ? "translate-x-6" : "translate-x-0.5"
                    }`} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Privacy & Security */}
          <div className="glass-morphism rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-6 h-6 text-white/60" />
              <h2 className="text-xl font-semibold text-white">Privacy & Security</h2>
            </div>
            
            <div className="space-y-4">
              {[
                { key: "dataSharing", label: "Data Sharing", desc: "Share anonymized data for research" },
                { key: "analytics", label: "Analytics", desc: "Help us improve with usage analytics" },
                { key: "crashReports", label: "Crash Reports", desc: "Automatically report app crashes" }
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-white font-medium">{item.label}</p>
                    <p className="text-white/60 text-sm">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => handlePrivacyChange(item.key)}
                    className={`w-12 h-6 rounded-full transition-all ${
                      privacy[item.key] ? "bg-green-500" : "bg-white/20"
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-all ${
                      privacy[item.key] ? "translate-x-6" : "translate-x-0.5"
                    }`} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Data Management */}
          <div className="glass-morphism rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <Database className="w-6 h-6 text-white/60" />
              <h2 className="text-xl font-semibold text-white">Data Management</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-white font-medium">Export Your Data</p>
                  <p className="text-white/60 text-sm">Download all your mood and chat history</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={exportData}
                  className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white hover:bg-white/20 transition-all flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Export
                </motion.button>
              </div>
              
              <div className="flex items-center justify-between py-3 border-t border-white/10">
                <div>
                  <p className="text-white font-medium text-red-400">Clear All Data</p>
                  <p className="text-white/60 text-sm">Permanently delete all your data</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={clearData}
                  className="px-4 py-2 bg-red-500/20 border border-red-500/40 rounded-lg text-red-300 hover:bg-red-500/30 transition-all flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Clear
                </motion.button>
              </div>
            </div>
          </div>

          {/* Help & Support */}
          <div className="glass-morphism rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <HelpCircle className="w-6 h-6 text-white/60" />
              <h2 className="text-xl font-semibold text-white">Help & Support</h2>
            </div>
            
            <div className="space-y-4">
              <div className="py-3">
                <p className="text-white font-medium mb-2">About Sway AI Therapy</p>
                <p className="text-white/60 text-sm mb-4">
                  Version 1.0.0 • Your mental wellness companion
                </p>
                <div className="space-y-2">
                  <a href="#" className="block text-white/60 hover:text-white text-sm">
                    Privacy Policy →
                  </a>
                  <a href="#" className="block text-white/60 hover:text-white text-sm">
                    Terms of Service →
                  </a>
                  <a href="#" className="block text-white/60 hover:text-white text-sm">
                    Contact Support →
                  </a>
                  <a href="#" className="block text-white/60 hover:text-white text-sm">
                    FAQ →
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Resources */}
          <div className="glass-morphism rounded-2xl p-6 border-2 border-red-500/30">
            <h2 className="text-xl font-semibold text-red-400 mb-4">Emergency Resources</h2>
            <p className="text-white/80 mb-4">
              If you're in crisis or need immediate help, please reach out to:
            </p>
            <div className="space-y-2">
              <div className="flex items-center justify-between py-2 px-4 bg-white/5 rounded-lg">
                <span className="text-white">Crisis Hotline</span>
                <span className="text-white/60">988</span>
              </div>
              <div className="flex items-center justify-between py-2 px-4 bg-white/5 rounded-lg">
                <span className="text-white">Emergency Services</span>
                <span className="text-white/60">911</span>
              </div>
              <div className="flex items-center justify-between py-2 px-4 bg-white/5 rounded-lg">
                <span className="text-white">Text Crisis Line</span>
                <span className="text-white/60">HOME to 741741</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
