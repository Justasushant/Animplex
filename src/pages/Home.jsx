import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import Carousel from '../components/Carousel';
import { animeAPI } from '../services/api';
import { PageLoader } from '../components/Loader';

const Home = () => {
  const [topAnime, setTopAnime] = useState([]);
  const [trendingAnime, setTrendingAnime] = useState([]);
  const [actionAnime, setActionAnime] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnimeData = async () => {
      try {
        setLoading(true);
        
        // Fetch top anime for hero and main carousel
        const top = await animeAPI.getTopAnime(1, 25);
        setTopAnime(top);
        
        // Fetch action anime (genre ID 1 is Action)
        const action = await animeAPI.getAnimeByGenre(1, 1);
        setActionAnime(action.slice(0, 15));
        
        // Use seasonal anime as trending
        const seasonal = await animeAPI.getSeasonalAnime();
        setTrendingAnime(seasonal.slice(0, 15));
        
        setLoading(false);
      } catch (error) {
        console.error('Error fetching home data:', error);
        setLoading(false);
      }
    };

    fetchAnimeData();
  }, []);

  if (loading) {
    return <PageLoader />;
  }

  return (
    <motion.div
      className="min-h-screen bg-dark-bg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <Hero anime={topAnime.slice(0, 5)} />

      {/* Carousels Section */}
      <div className="py-8 sm:py-12 space-y-8 sm:space-y-12">
        <Carousel title="🔥 Top Rated Anime" animeList={topAnime} />
        <Carousel title="🌟 Trending Now" animeList={trendingAnime} />
        <Carousel title="⚔️ Action & Adventure" animeList={actionAnime} />
      </div>

      {/* Footer */}
      <footer className="bg-dark-secondary py-8 mt-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-400">
            <h3 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
              ANIMPLEX
            </h3>
            <p className="text-sm">
              Your ultimate anime streaming experience
            </p>
            <p className="text-xs mt-4">
              Data provided by Jikan API • Built with React, Tailwind & Framer Motion
            </p>
          </div>
        </div>
      </footer>
    </motion.div>
  );
};

export default Home;
