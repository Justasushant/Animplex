import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { watchlistAPI } from '../services/api';
import toast from 'react-hot-toast';
import { useState, useEffect } from 'react';

const AnimeCard = ({ anime, index }) => {
  const navigate = useNavigate();
  const [isInWatchlist, setIsInWatchlist] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [hoverTimeout, setHoverTimeout] = useState(null);

  useEffect(() => {
    setIsInWatchlist(watchlistAPI.isInWatchlist(anime.mal_id));
  }, [anime.mal_id]);

  const handleCardClick = () => {
    navigate(`/anime/${anime.mal_id}`);
  };

  const handleMouseEnter = () => {
    setShowPopup(true);
  };

  const handleMouseLeave = () => {
    setShowPopup(false);
  };

  const handleWatchlistToggle = (e) => {
    e.stopPropagation();
    
    if (isInWatchlist) {
      watchlistAPI.removeFromWatchlist(anime.mal_id);
      setIsInWatchlist(false);
      toast.success('Removed from Watchlist');
    } else {
      const added = watchlistAPI.addToWatchlist(anime);
      if (added) {
        setIsInWatchlist(true);
        toast.success('Added to Watchlist!');
      }
    }
  };

  return (
    <div 
      className="relative flex-shrink-0 w-[180px] sm:w-[200px] md:w-[220px] group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Main Card */}
      <motion.div
        className="relative cursor-pointer overflow-hidden rounded-md shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: index * 0.05 }}
        onClick={handleCardClick}
      >
        {/* Image Container */}
        <div className="aspect-[2/3] relative overflow-hidden bg-dark-secondary">
          <img
            src={anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url}
            alt={anime.title}
            loading="lazy"
            className={`w-full h-full object-cover transition-all duration-300 ${
              showPopup ? 'blur-sm scale-110' : 'blur-0 scale-100'
            }`}
          />

          {/* Glassmorphism Overlay - Shows on Hover */}
          <div 
            className={`absolute inset-0 bg-black/60 backdrop-blur-md transition-all duration-300 ${
              showPopup ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Watchlist Icon - Top Left */}
            <button
              onClick={handleWatchlistToggle}
              className={`absolute top-3 left-3 w-10 h-10 rounded-full backdrop-blur-xl transition-all duration-200 flex items-center justify-center z-20 ${
                isInWatchlist 
                  ? 'bg-primary/90 text-white' 
                  : 'bg-white/20 border border-white/30 text-white hover:bg-white/30'
              }`}
            >
              {isInWatchlist ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              )}
            </button>

            {/* Rating Badge - Top Right */}
            {anime.score && (
              <div className="absolute top-3 right-3 bg-yellow-500/90 backdrop-blur-sm px-2 py-1 rounded-md shadow-lg z-20">
                <span className="text-black text-xs font-bold">★ {anime.score}</span>
              </div>
            )}

            {/* Center Content */}
            <div className="absolute inset-0 flex flex-col justify-center items-center p-4 text-center">
              {/* Title */}
              <h3 className="text-white font-bold text-sm mb-2 line-clamp-2 drop-shadow-lg">
                {anime.title}
              </h3>

              {/* Genres */}
              {anime.genres && anime.genres.length > 0 && (
                <div className="flex flex-wrap gap-1 justify-center mb-2">
                  {anime.genres.slice(0, 2).map((genre) => (
                    <span
                      key={genre.mal_id}
                      className="px-2 py-0.5 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-xs text-white"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              )}

              {/* Synopsis */}
              {anime.synopsis && (
                <p className="text-gray-200 text-xs leading-relaxed line-clamp-3 drop-shadow-lg mb-2">
                  {anime.synopsis}
                </p>
              )}
            </div>

            {/* Bottom Info with Shadow */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent p-4 pt-8">
              {/* Meta Info */}
              <div className="flex items-center justify-center gap-2 mb-2 text-xs text-gray-300">
                {anime.episodes && <span>{anime.episodes} eps</span>}
                {anime.year && <span>• {anime.year}</span>}
              </div>

              {/* View More Text */}
              <div className="text-center">
                <span className="text-white font-semibold text-sm drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] hover:text-primary transition-colors">
                  View More →
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Title Below Card */}
      <div className="mt-2 px-1">
        <h3 className="text-white text-sm font-medium line-clamp-1 group-hover:text-primary transition-colors">
          {anime.title}
        </h3>
      </div>
    </div>
  );
};

export default AnimeCard;
