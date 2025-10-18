import { useState, useRef, useCallback } from 'react';
import AnimeCard from './AnimeCard';
import Loader from './Loader';

const Carousel = ({ title, animeList, loading = false }) => {
  const scrollRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const scroll = useCallback((direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -600 : 600;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      
      setTimeout(() => {
        updateArrows();
      }, 300);
    }
  }, []);

  const updateArrows = useCallback(() => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 10);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  }, []);

  return (
    <div className="mb-12 md:mb-16">
      {/* Section Title */}
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-4 md:mb-6 px-4 sm:px-6 lg:px-8">
        {title}
      </h2>

      {/* Carousel Container */}
      <div className="relative group/carousel">
        {/* Left Arrow */}
        {showLeftArrow && !loading && (
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-0 bottom-0 z-20 bg-black/80 hover:bg-black/95 text-white px-2 sm:px-3 opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 hidden md:flex items-center"
            aria-label="Scroll left"
          >
            <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

        {/* Scrollable Content */}
        <div
          ref={scrollRef}
          onScroll={updateArrows}
          className="flex gap-3 sm:gap-4 md:gap-5 overflow-x-auto scrollbar-hide px-4 sm:px-6 lg:px-8 scroll-smooth py-4"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
            overflowY: 'visible',
          }}
        >
          {loading ? (
            <Loader count={8} />
          ) : animeList && animeList.length > 0 ? (
            animeList.map((anime, index) => (
              <AnimeCard key={anime.mal_id} anime={anime} index={index} />
            ))
          ) : (
            <div className="text-gray-400 py-8 w-full text-center">No anime found</div>
          )}
        </div>

        {/* Right Arrow */}
        {showRightArrow && !loading && animeList && animeList.length > 4 && (
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-0 bottom-0 z-20 bg-black/80 hover:bg-black/95 text-white px-2 sm:px-3 opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 hidden md:flex items-center"
            aria-label="Scroll right"
          >
            <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export default Carousel;
