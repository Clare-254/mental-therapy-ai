import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import MoodTracker from "../components/MoodTracker";
import MoodGraph from "../components/MoodGraph";
import ChatBox from "../components/ChatBox";
import Recommendations from "../components/Recommendations";

interface MoodEntry {
  id: number;
  mood_level: number;
  sleepiness_level: number;
  time_of_day: string;
  created_at: string;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState<MoodEntry[]>([]);
  const [currentMood, setCurrentMood] = useState(5);
  const [currentSleep, setCurrentSleep] = useState(5);
  const [currentTime, setCurrentTime] = useState("morning");

  const fetchMoods = async () => {
    try {
      const res = await API.get("/mood/list/");
      setData(res.data);
    } catch (error) {
      console.error("Error fetching moods:", error);
    }
  };

  useEffect(() => {
    fetchMoods();
  }, []);

  const getCurrentDateTime = () => {
    const now = new Date();
    const hour = now.getHours();
    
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
    const interval = setInterval(getCurrentDateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #dbeafe, #dcfce7)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif'
    }}>
      {/* Header */}
      <header style={{
        backgroundColor: 'white',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        borderBottom: '1px solid #e5e7eb'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '16px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ fontSize: '32px' }}>🧠</div>
            <h1 style={{
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#1f2937',
              margin: 0
            }}>Mental Therapy AI</h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <nav style={{ display: 'flex', gap: '8px' }}>
              <button 
                onClick={() => navigate('/profile')}
                style={{
                  backgroundColor: 'transparent',
                  color: '#6b7280',
                  fontWeight: '500',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                👤 Profile
              </button>
              <button 
                onClick={() => navigate('/history')}
                style={{
                  backgroundColor: 'transparent',
                  color: '#6b7280',
                  fontWeight: '500',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                📊 History
              </button>
              <button 
                onClick={() => navigate('/settings')}
                style={{
                  backgroundColor: 'transparent',
                  color: '#6b7280',
                  fontWeight: '500',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                ⚙️ Settings
              </button>
              <button 
                onClick={() => navigate('/help')}
                style={{
                  backgroundColor: 'transparent',
                  color: '#6b7280',
                  fontWeight: '500',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                💚 Help
              </button>
            </nav>
            <div style={{ fontSize: '14px', color: '#6b7280' }}>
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
      <main style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '32px 24px'
      }}>
        {/* Welcome Section */}
        <div style={{
          background: 'linear-gradient(to right, #3b82f6, #10b981)',
          color: 'white',
          padding: '24px',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          marginBottom: '32px'
        }}>
          <h2 style={{
            fontSize: '20px',
            fontWeight: '600',
            marginBottom: '8px'
          }}>Welcome back! 👋</h2>
          <p style={{
            fontSize: '16px',
            color: '#dbeafe',
            margin: 0
          }}>
            How are you feeling today? Track your mood, chat with our AI, or get personalized recommendations.
          </p>
        </div>

        {/* AI Chat Section - Full Width */}
        <div style={{ marginBottom: '32px' }}>
          <ChatBox />
        </div>

        {/* Mood Tracker and Data Visualization Side by Side */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '32px',
          marginBottom: '32px'
        }}>
          {/* Left Column - Mood Tracker */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <MoodTracker 
              currentMood={currentMood}
              currentSleep={currentSleep}
              currentTime={currentTime}
              setCurrentMood={setCurrentMood}
              setCurrentSleep={setCurrentSleep}
              refresh={fetchMoods} 
            />
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px'
            }}>
              <div style={{
                backgroundColor: 'white',
                padding: '16px',
                borderRadius: '8px',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                border: '1px solid #e5e7eb'
              }}>
                <div style={{ fontSize: '32px', marginBottom: '8px' }}>📊</div>
                <h3 style={{
                  fontWeight: '600',
                  color: '#1f2937',
                  margin: '0 0 4px 0'
                }}>Total Entries</h3>
                <p style={{
                  fontSize: '24px',
                  fontWeight: 'bold',
                  color: '#3b82f6',
                  margin: 0
                }}>{data.length}</p>
              </div>
              <div style={{
                backgroundColor: 'white',
                padding: '16px',
                borderRadius: '8px',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                border: '1px solid #e5e7eb'
              }}>
                <div style={{ fontSize: '32px', marginBottom: '8px' }}>🎯</div>
                <h3 style={{
                  fontWeight: '600',
                  color: '#1f2937',
                  margin: '0 0 4px 0'
                }}>Current Time</h3>
                <p style={{
                  fontSize: '18px',
                  fontWeight: 'bold',
                  color: '#10b981',
                  margin: 0,
                  textTransform: 'capitalize'
                }}>{currentTime}</p>
              </div>
            </div>
          </div>

          {/* Right Column - Data Visualization */}
          <div>
            <MoodGraph data={data} />
          </div>
        </div>

        {/* Recommendations Section */}
        <div style={{ marginBottom: '32px' }}>
          <Recommendations 
            mood={currentMood} 
            sleep={currentSleep} 
            time={currentTime}
          />
        </div>

        {/* Quick Stats */}
        {data.length > 0 && (
          <div style={{
            backgroundColor: 'white',
            padding: '24px',
            borderRadius: '12px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            border: '1px solid #e5e7eb',
            marginTop: '32px'
          }}>
            <h3 style={{
              fontSize: '18px',
              fontWeight: '600',
              color: '#1f2937',
              marginBottom: '16px'
            }}>Quick Insights</h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr 1fr',
              gap: '16px'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '32px', marginBottom: '4px' }}>😊</div>
                <p style={{ fontSize: '14px', color: '#6b7280', margin: '0 0 4px 0' }}>
                  Best Mood
                </p>
                <p style={{
                  fontSize: '18px',
                  fontWeight: 'bold',
                  color: '#10b981',
                  margin: 0
                }}>
                  {Math.max(...data.map(d => d.mood_level))}
                </p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '32px', marginBottom: '4px' }}>😴</div>
                <p style={{ fontSize: '14px', color: '#6b7280', margin: '0 0 4px 0' }}>
                  Most Sleepy
                </p>
                <p style={{
                  fontSize: '18px',
                  fontWeight: 'bold',
                  color: '#f97316',
                  margin: 0
                }}>
                  {Math.max(...data.map(d => d.sleepiness_level))}
                </p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '32px', marginBottom: '4px' }}>🌅</div>
                <p style={{ fontSize: '14px', color: '#6b7280', margin: '0 0 4px 0' }}>
                  Morning Entries
                </p>
                <p style={{
                  fontSize: '18px',
                  fontWeight: 'bold',
                  color: '#3b82f6',
                  margin: 0
                }}>
                  {data.filter(d => d.time_of_day === 'morning').length}
                </p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '32px', marginBottom: '4px' }}>📈</div>
                <p style={{ fontSize: '14px', color: '#6b7280', margin: '0 0 4px 0' }}>
                  Avg Mood
                </p>
                <p style={{
                  fontSize: '18px',
                  fontWeight: 'bold',
                  color: '#8b5cf6',
                  margin: 0
                }}>
                  {(data.reduce((sum, d) => sum + d.mood_level, 0) / data.length).toFixed(1)}
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={{
        backgroundColor: 'white',
        borderTop: '1px solid #e5e7eb',
        marginTop: '48px'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '24px'
        }}>
          <div style={{
            textAlign: 'center',
            fontSize: '14px',
            color: '#6b7280'
          }}>
            <p style={{ margin: '0 0 8px 0' }}>
              💚 This AI assistant is here to support you, but not replace professional mental health care.
            </p>
            <p style={{ margin: 0 }}>
              If you're in crisis, please reach out to a mental health professional or emergency services.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
