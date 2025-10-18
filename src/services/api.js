const BASE_URL = 'https://api.jikan.moe/v4';

// Add delay to respect API rate limits (1 request per second)
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
let lastRequestTime = 0;

const fetchWithRateLimit = async (url) => {
  const now = Date.now();
  const timeSinceLastRequest = now - lastRequestTime;
  
  if (timeSinceLastRequest < 1000) {
    await delay(1000 - timeSinceLastRequest);
  }
  
  lastRequestTime = Date.now();
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }
  
  return response.json();
};

export const animeAPI = {
  // Get top anime
  getTopAnime: async (page = 1, limit = 25) => {
    try {
      const data = await fetchWithRateLimit(
        `${BASE_URL}/top/anime?page=${page}&limit=${limit}`
      );
      return data.data;
    } catch (error) {
      console.error('Error fetching top anime:', error);
      throw error;
    }
  },

  // Get anime by ID
  getAnimeById: async (id) => {
    try {
      const data = await fetchWithRateLimit(`${BASE_URL}/anime/${id}/full`);
      return data.data;
    } catch (error) {
      console.error('Error fetching anime details:', error);
      throw error;
    }
  },

  // Search anime
  searchAnime: async (query, page = 1, limit = 20) => {
    try {
      const data = await fetchWithRateLimit(
        `${BASE_URL}/anime?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}&order_by=score&sort=desc`
      );
      return data.data;
    } catch (error) {
      console.error('Error searching anime:', error);
      throw error;
    }
  },

  // Get seasonal anime
  getSeasonalAnime: async () => {
    try {
      const data = await fetchWithRateLimit(`${BASE_URL}/seasons/now`);
      return data.data;
    } catch (error) {
      console.error('Error fetching seasonal anime:', error);
      throw error;
    }
  },

  // Get anime by genre
  getAnimeByGenre: async (genreId, page = 1) => {
    try {
      const data = await fetchWithRateLimit(
        `${BASE_URL}/anime?genres=${genreId}&page=${page}&order_by=score&sort=desc`
      );
      return data.data;
    } catch (error) {
      console.error('Error fetching anime by genre:', error);
      throw error;
    }
  },
};

// LocalStorage utilities for watchlist
export const watchlistAPI = {
  getWatchlist: () => {
    try {
      const watchlist = localStorage.getItem('animplex_watchlist');
      return watchlist ? JSON.parse(watchlist) : [];
    } catch (error) {
      console.error('Error reading watchlist:', error);
      return [];
    }
  },

  addToWatchlist: (anime) => {
    try {
      const watchlist = watchlistAPI.getWatchlist();
      const exists = watchlist.find(item => item.mal_id === anime.mal_id);
      
      if (!exists) {
        watchlist.push({
          mal_id: anime.mal_id,
          title: anime.title,
          images: anime.images,
          score: anime.score,
          episodes: anime.episodes,
          addedAt: new Date().toISOString(),
        });
        localStorage.setItem('animplex_watchlist', JSON.stringify(watchlist));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error adding to watchlist:', error);
      return false;
    }
  },

  removeFromWatchlist: (animeId) => {
    try {
      const watchlist = watchlistAPI.getWatchlist();
      const filtered = watchlist.filter(item => item.mal_id !== animeId);
      localStorage.setItem('animplex_watchlist', JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('Error removing from watchlist:', error);
      return false;
    }
  },

  isInWatchlist: (animeId) => {
    const watchlist = watchlistAPI.getWatchlist();
    return watchlist.some(item => item.mal_id === animeId);
  },
};
