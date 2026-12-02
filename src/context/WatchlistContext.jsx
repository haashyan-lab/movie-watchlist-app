import { createContext, useContext, useEffect, useState } from 'react';

const WatchlistContext = createContext();
const STORAGE_KEY = 'cinevault_watchlist_v1';

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
  }, [watchlist]);

  const addToWatchlist = (movie) => {
    setWatchlist((prev) =>
      prev.some((item) => item.imdbID === movie.imdbID) ? prev : [movie, ...prev]
    );
  };

  const removeFromWatchlist = (imdbID) => {
    setWatchlist((prev) => prev.filter((item) => item.imdbID !== imdbID));
  };

  const isInWatchlist = (imdbID) => watchlist.some((item) => item.imdbID === imdbID);

  const toggleWatchlist = (movie) => {
    if (isInWatchlist(movie.imdbID)) removeFromWatchlist(movie.imdbID);
    else addToWatchlist(movie);
  };

  return (
    <WatchlistContext.Provider
      value={{ watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist, toggleWatchlist }}
    >
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  return useContext(WatchlistContext);
}
