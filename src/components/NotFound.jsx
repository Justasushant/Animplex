import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center px-4">
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* 404 Text with Glow */}
        <motion.h1
          className="text-8xl sm:text-9xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4"
          animate={{
            textShadow: [
              '0 0 20px rgba(233, 69, 96, 0.5)',
              '0 0 40px rgba(233, 69, 96, 0.8)',
              '0 0 20px rgba(233, 69, 96, 0.5)',
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          404
        </motion.h1>

        {/* Anime Silhouette */}
        <motion.div
          className="mb-8"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <svg
            className="w-48 h-48 sm:w-64 sm:h-64 mx-auto text-primary/20"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
          </svg>
        </motion.div>

        {/* Message */}
        <motion.h2
          className="text-2xl sm:text-3xl font-semibold text-white mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          Page Not Found
        </motion.h2>

        <motion.p
          className="text-gray-400 mb-8 text-sm sm:text-base"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          Looks like this anime doesn't exist in our database... yet!
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
        >
          <button
            onClick={() => navigate('/')}
            className="bg-gradient-primary hover:shadow-glow text-white font-semibold px-8 py-3 rounded-full transition-all duration-300"
          >
            Go Home
          </button>
          <button
            onClick={() => navigate('/search')}
            className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 border border-white/20"
          >
            Search Anime
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NotFound;
