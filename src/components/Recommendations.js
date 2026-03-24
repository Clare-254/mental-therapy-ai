import React, { useState } from "react";
import { motion } from "framer-motion";
import { Play, Music, Book, Film, RefreshCw, ExternalLink, Heart, Star } from "lucide-react";
import API from "../services/api";

export default function Recommendations({ mood, sleep, time }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchData = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await API.post("/recommend/", {
        mood: mood || 5,
        sleepiness: sleep || 5,
        time_of_day: time || "morning"
      });
      setData(res.data);
    } catch (error) {
      setError("Unable to fetch recommendations. Please try again.");
      console.error("Recommendation error:", error);
    } finally {
      setLoading(false);
    }
  };

  const RecommendationCard = ({ item, type, index }) => {
    const icons = {
      video: Play,
      music: Music,
      book: Book,
      movie: Film
    };
    
    const Icon = icons[type];
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        whileHover={{ y: -5 }}
        className="glass-morphism rounded-xl p-4 hover:bg-white/10 transition-all cursor-pointer group"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 therapeutic-gradient rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h4 className="text-white font-semibold mb-1 line-clamp-2">
              {item.title || item.snippet?.title || "Untitled"}
            </h4>
            <p className="text-white/60 text-sm mb-2 line-clamp-2">
              {item.description || item.snippet?.description || "No description available"}
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-xs text-white/60">4.5</span>
                </div>
                <span className="text-xs text-white/40 capitalize">{type}</span>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all"
              >
                <ExternalLink className="w-4 h-4 text-white/60" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  const getCategoryEmoji = (category) => {
    switch (category) {
      case "uplifting": return "🌈";
      case "calm": return "🧘";
      case "motivational": return "🚀";
      case "relaxing": return "🌊";
      default: return "✨";
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case "uplifting": return "from-yellow-400 to-orange-500";
      case "calm": return "from-blue-400 to-green-500";
      case "motivational": return "from-purple-400 to-pink-500";
      case "relaxing": return "from-cyan-400 to-blue-500";
      default: return "from-gray-400 to-gray-600";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-morphism rounded-2xl p-6 max-w-4xl mx-auto"
    >
      {/* Header */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">Personalized Recommendations</h2>
        <p className="text-white/80">Content curated for your current mood</p>
      </div>

      {/* Fetch Button */}
      {!data && !loading && (
        <div className="text-center py-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={fetchData}
            className="therapeutic-gradient text-white font-semibold py-4 px-8 rounded-full flex items-center gap-3 mx-auto"
          >
            <Heart className="w-5 h-5" />
            Help Me Feel Better
          </motion.button>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="text-center py-12">
          <div className="inline-flex items-center gap-3">
            <RefreshCw className="w-6 h-6 text-white animate-spin" />
            <span className="text-white/60">Finding perfect content for you...</span>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="text-center py-8">
          <p className="text-red-400 mb-4">{error}</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={fetchData}
            className="bg-red-500/20 border border-red-500/40 text-red-300 px-6 py-2 rounded-lg"
          >
            Try Again
          </motion.button>
        </div>
      )}

      {/* Recommendations */}
      {data && !loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {/* Category Badge */}
          <div className="text-center mb-6">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${getCategoryColor(data.category)}`}>
              <span className="text-lg">{getCategoryEmoji(data.category)}</span>
              <span className="text-white font-medium capitalize">{data.category}</span>
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid gap-4">
            {/* Videos */}
            {data.videos?.items?.slice(0, 3).map((video, index) => (
              <RecommendationCard key={`video-${index}`} item={video} type="video" index={index} />
            ))}
            
            {/* Books */}
            {data.books?.items?.slice(0, 3).map((book, index) => (
              <RecommendationCard key={`book-${index}`} item={book} type="book" index={index + 3} />
            ))}
            
            {/* Music */}
            {data.music?.slice(0, 3).map((track, index) => (
              <RecommendationCard key={`music-${index}`} item={track} type="music" index={index + 6} />
            ))}
            
            {/* Movies */}
            {data.movies?.results?.slice(0, 3).map((movie, index) => (
              <RecommendationCard key={`movie-${index}`} item={movie} type="movie" index={index + 9} />
            ))}
          </div>

          {/* Refresh Button */}
          <div className="text-center mt-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={fetchData}
              className="bg-white/10 border border-white/20 text-white px-6 py-2 rounded-full flex items-center gap-2 mx-auto hover:bg-white/20 transition-all"
            >
              <RefreshCw className="w-4 h-4" />
              Get New Recommendations
            </motion.button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
