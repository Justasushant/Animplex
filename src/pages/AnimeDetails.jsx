import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { animeAPI, watchlistAPI } from '../services/api';
import { PageLoader } from '../components/Loader';
import toast from 'react-hot-toast';

const AnimeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isInWatchlist, setIsInWatchlist] = useState(false);

  useEffect(() => {
    const fetchAnimeDetails = async () => {
      try {
        setLoading(true);
        const data = await animeAPI.getAnimeById(id);
        setAnime(data);
        setIsInWatchlist(watchlistAPI.isInWatchlist(parseInt(id)));
        setLoading(false);
      } catch (error) {
        console.error('Error fetching anime details:', error);
        setLoading(false);
        toast.error('Failed to load anime details');
      }
    };

    fetchAnimeDetails();
  }, [id]);

  const handleWatchlistToggle = () => {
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

  if (loading) {
    return <PageLoader />;
  }

  if (!anime) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <p className="text-gray-400">Anime not found</p>
      </div>
    );
  }

  const trailerUrl = anime.trailer?.embed_url;

  return (
    <motion.div
      className="min-h-screen bg-dark-bg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Banner */}
      <div className="relative h-[50vh] sm:h-[60vh] md:h-[70vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url})`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-bg via-dark-bg/80 to-dark-bg/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent" />
        
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-24 left-4 sm:left-8 z-10 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full backdrop-blur-sm transition-all"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Poster */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="sticky top-24">
              <img
                src={anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url}
                alt={anime.title}
                className="w-full rounded-lg shadow-2xl"
              />
              
              {/* Action Buttons */}
              <div className="mt-6 space-y-3">
                {trailerUrl && (
                  <a
                    href={trailerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-gradient-primary hover:shadow-glow text-white font-semibold py-3 rounded-full text-center transition-all duration-300"
                  >
                    ▶ Watch Trailer
                  </a>
                )}
                
                <button
                  onClick={handleWatchlistToggle}
                  className={`w-full font-semibold py-3 rounded-full transition-all duration-300 ${
                    isInWatchlist
                      ? 'bg-primary text-white hover:bg-primary/80'
                      : 'bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border border-white/20'
                  }`}
                >
                  {isInWatchlist ? '✓ In Watchlist' : '+ Add to Watchlist'}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {/* Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              {anime.title}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 mb-6 text-sm sm:text-base">
              <span className="text-yellow-400 font-semibold flex items-center gap-1">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {anime.score || 'N/A'}
              </span>
              {anime.year && <span className="text-gray-300">{anime.year}</span>}
              {anime.episodes && <span className="text-gray-300">{anime.episodes} Episodes</span>}
              {anime.status && (
                <span className="px-3 py-1 bg-secondary/20 text-secondary rounded-full text-xs">
                  {anime.status}
                </span>
              )}
            </div>

            {/* Genres */}
            {anime.genres && anime.genres.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {anime.genres.map((genre) => (
                  <span
                    key={genre.mal_id}
                    className="px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-gray-300 text-sm hover:bg-white/10 transition-colors"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            {/* Synopsis */}
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-white mb-3">Synopsis</h2>
              <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                {anime.synopsis || 'No synopsis available.'}
              </p>
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
              <div>
                <p className="text-gray-400 text-xs mb-1">Type</p>
                <p className="text-white font-semibold">{anime.type || 'N/A'}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs mb-1">Episodes</p>
                <p className="text-white font-semibold">{anime.episodes || 'N/A'}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs mb-1">Duration</p>
                <p className="text-white font-semibold">{anime.duration || 'N/A'}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs mb-1">Rating</p>
                <p className="text-white font-semibold">{anime.rating || 'N/A'}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs mb-1">Popularity</p>
                <p className="text-white font-semibold">#{anime.popularity || 'N/A'}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs mb-1">Rank</p>
                <p className="text-white font-semibold">#{anime.rank || 'N/A'}</p>
              </div>
            </div>

            {/* Studios */}
            {anime.studios && anime.studios.length > 0 && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-white mb-2">Studios</h3>
                <div className="flex flex-wrap gap-2">
                  {anime.studios.map((studio) => (
                    <span
                      key={studio.mal_id}
                      className="text-gray-300 text-sm"
                    >
                      {studio.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Spacer */}
      <div className="h-16"></div>
    </motion.div>
  );
};

export default AnimeDetails;
