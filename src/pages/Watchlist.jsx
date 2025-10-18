import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { watchlistAPI } from '../services/api';
import AnimeCard from '../components/AnimeCard';

const Watchlist = () => {
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    loadWatchlist();
  }, []);

  const loadWatchlist = () => {
    const data = watchlistAPI.getWatchlist();
    // Sort by most recently added
    data.sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt));
    setWatchlist(data);
  };

  // Listen to storage events to update when watchlist changes
  useEffect(() => {
    const handleStorageChange = () => {
      loadWatchlist();
    };

    window.addEventListener('storage', handleStorageChange);
    // Also listen to custom event for same-tab updates
    window.addEventListener('watchlistUpdated', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('watchlistUpdated', handleStorageChange);
    };
  }, []);

  return (
    <motion.div
      className="min-h-screen bg-dark-bg pt-24 sm:pt-28 pb-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="mb-8 sm:mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            My Watchlist
          </h1>
          <p className="text-gray-400">
            {watchlist.length > 0
              ? `You have ${watchlist.length} anime in your watchlist`
              : 'Your watchlist is empty'}
          </p>
        </motion.div>

        {/* Watchlist Grid */}
        {watchlist.length > 0 ? (
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {watchlist.map((anime, index) => (
              <motion.div
                key={anime.mal_id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <AnimeCard anime={anime} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            className="text-center py-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Empty State */}
            <motion.div
              className="mb-6"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <svg
                className="w-32 h-32 mx-auto text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            </motion.div>
            
            <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-4">
              Your Watchlist is Empty
            </h3>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              Start adding anime to your watchlist to keep track of what you want to watch!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/"
                className="bg-gradient-primary hover:shadow-glow text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 inline-block"
              >
                Browse Anime
              </a>
              <a
                href="/search"
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 border border-white/20 inline-block"
              >
                Search Anime
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default Watchlist;
