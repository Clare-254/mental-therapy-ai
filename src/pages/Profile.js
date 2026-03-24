import React, { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Calendar, Shield, Bell, Palette, Globe, Lock } from "lucide-react";

export default function Profile() {
  const [activeTab, setActiveTab] = useState("general");
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  const tabs = [
    { id: "general", label: "General", icon: User },
    { id: "security", label: "Security", icon: Shield },
    { id: "preferences", label: "Preferences", icon: Palette },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "general":
        return (
          <div className="space-y-6">
            <div className="glass-morphism rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Profile Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-white/60 text-sm">Full Name</label>
                  <input
                    type="text"
                    defaultValue="John Doe"
                    className="w-full mt-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-white/40"
                  />
                </div>
                <div>
                  <label className="text-white/60 text-sm">Email</label>
                  <div className="flex items-center gap-2 mt-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg">
                    <Mail className="w-4 h-4 text-white/40" />
                    <span className="text-white/60">john.doe@example.com</span>
                  </div>
                </div>
                <div>
                  <label className="text-white/60 text-sm">Member Since</label>
                  <div className="flex items-center gap-2 mt-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg">
                    <Calendar className="w-4 h-4 text-white/40" />
                    <span className="text-white/60">March 2024</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-morphism rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Statistics</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-pink-400">47</p>
                  <p className="text-white/60 text-sm">Mood Entries</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-blue-400">23</p>
                  <p className="text-white/60 text-sm">Chat Sessions</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-green-400">15</p>
                  <p className="text-white/60 text-sm">Day Streak</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-purple-400">8.2</p>
                  <p className="text-white/60 text-sm">Avg Mood</p>
                </div>
              </div>
            </div>
          </div>
        );

      case "security":
        return (
          <div className="space-y-6">
            <div className="glass-morphism rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Password</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-white/60 text-sm">Current Password</label>
                  <input
                    type="password"
                    className="w-full mt-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-white/40"
                  />
                </div>
                <div>
                  <label className="text-white/60 text-sm">New Password</label>
                  <input
                    type="password"
                    className="w-full mt-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-white/40"
                  />
                </div>
                <div>
                  <label className="text-white/60 text-sm">Confirm New Password</label>
                  <input
                    type="password"
                    className="w-full mt-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-white/40"
                  />
                </div>
              </div>
            </div>

            <div className="glass-morphism rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Two-Factor Authentication</h3>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white mb-1">Add an extra layer of security</p>
                  <p className="text-white/60 text-sm">Use authenticator app for 2FA</p>
                </div>
                <button className="bg-green-500/20 border border-green-500/40 text-green-300 px-4 py-2 rounded-lg">
                  Enable
                </button>
              </div>
            </div>
          </div>
        );

      case "preferences":
        return (
          <div className="space-y-6">
            <div className="glass-morphism rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Notifications</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bell className="w-5 h-5 text-white/60" />
                    <div>
                      <p className="text-white">Daily Reminders</p>
                      <p className="text-white/60 text-sm">Get reminded to log your mood</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setNotifications(!notifications)}
                    className={`w-12 h-6 rounded-full transition-all ${
                      notifications ? "bg-green-500" : "bg-white/20"
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-all ${
                      notifications ? "translate-x-6" : "translate-x-0.5"
                    }`} />
                  </button>
                </div>
              </div>
            </div>

            <div className="glass-morphism rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Appearance</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Palette className="w-5 h-5 text-white/60" />
                    <div>
                      <p className="text-white">Dark Mode</p>
                      <p className="text-white/60 text-sm">Easier on the eyes</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={`w-12 h-6 rounded-full transition-all ${
                      darkMode ? "bg-green-500" : "bg-white/20"
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-all ${
                      darkMode ? "translate-x-6" : "translate-x-0.5"
                    }`} />
                  </button>
                </div>
              </div>
            </div>

            <div className="glass-morphism rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Language</h3>
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-white/60" />
                <select className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-white/40">
                  <option>English</option>
                  <option>Spanish</option>
                  <option>French</option>
                  <option>German</option>
                </select>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen gradient-bg">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-white mb-8">Profile Settings</h1>

          {/* Tabs */}
          <div className="flex gap-2 mb-8 bg-white/5 p-1 rounded-xl">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all flex-1 justify-center ${
                    activeTab === tab.id
                      ? "bg-white/20 text-white"
                      : "text-white/60 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          {renderTabContent()}

          {/* Save Button */}
          <div className="mt-8 flex justify-end">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="therapeutic-gradient text-white font-semibold py-3 px-8 rounded-lg"
            >
              Save Changes
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
