import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Hero = ({ anime }) => {
  const navigate = useNavigate();
  const [currentBg, setCurrentBg] = useState(0);

  useEffect(() => {
    if (!anime || anime.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % Math.min(anime.length, 5));
    }, 8000);

    return () => clearInterval(interval);
  }, [anime]);

  if (!anime || anime.length === 0) {
    return null;
  }

  const currentAnime = anime[currentBg];

  return (
    <div className="relative h-[70vh] sm:h-[80vh] md:h-[90vh] overflow-hidden">
      {/* Background Images with Parallax */}
      {anime.slice(0, 5).map((item, index) => (
        <motion.div
          key={item.mal_id}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: currentBg === index ? 1 : 0 }}
          transition={{ duration: 1.5 }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${item.images?.jpg?.large_image_url || item.images?.jpg?.image_url})`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-bg via-dark-bg/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent" />
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <motion.div
          className="max-w-2xl"
          key={currentAnime.mal_id}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Title */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-lg"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            {currentAnime.title}
          </motion.h1>

          {/* Meta Info */}
          <motion.div
            className="flex items-center gap-4 mb-4 text-sm sm:text-base"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <span className="text-yellow-400 font-semibold flex items-center gap-1">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {currentAnime.score || 'N/A'}
            </span>
            {currentAnime.episodes && (
              <span className="text-gray-300">{currentAnime.episodes} Episodes</span>
            )}
            {currentAnime.year && (
              <span className="text-gray-300">{currentAnime.year}</span>
            )}
          </motion.div>

          {/* Synopsis */}
          <motion.p
            className="text-gray-300 text-sm sm:text-base mb-8 line-clamp-3 sm:line-clamp-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            {currentAnime.synopsis || 'No synopsis available.'}
          </motion.p>

          {/* Buttons */}
          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <button
              onClick={() => navigate(`/anime/${currentAnime.mal_id}`)}
              className="bg-gradient-primary hover:shadow-glow text-white font-semibold px-6 sm:px-8 py-3 rounded-full transition-all duration-300 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
              </svg>
              More Info
            </button>
            
            <button
              onClick={() => navigate(`/anime/${currentAnime.mal_id}`)}
              className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold px-6 sm:px-8 py-3 rounded-full transition-all duration-300 border border-white/20"
            >
              Watch Trailer
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-8 right-8 flex gap-2 z-20">
        {anime.slice(0, 5).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentBg(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              currentBg === index ? 'bg-primary w-8' : 'bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;
