import { Link } from 'react-router-dom';
import { Bookmark, Search } from 'lucide-react';
import { useWatchlist } from '../context/WatchlistContext';
import MovieCard from '../components/MovieCard';

export default function Watchlist() {
  const { watchlist } = useWatchlist();
  return (
    <main className="container main-content">
      <div className="watchlist-header">
        <h1>My Watchlist</h1>
        <p>{watchlist.length} {watchlist.length === 1 ? 'title' : 'titles'} saved in your browser</p>
      </div>
      {watchlist.length === 0 ? (
        <div className="state-box">
          <Bookmark size={40} />
          <h3>Your watchlist is empty</h3>
          <p>Save movies or series from the Discover page to watch them later.</p>
          <Link to="/" className="btn-primary"><Search size={16} /> Explore Movies</Link>
        </div>
      ) : (
        <section className="movie-grid">
          {watchlist.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)}
        </section>
      )}
    </main>
  );
}
