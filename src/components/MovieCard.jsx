import { Link } from 'react-router-dom';
import { Bookmark, BookmarkCheck, Calendar } from 'lucide-react';
import { useWatchlist } from '../context/WatchlistContext';

const FALLBACK_POSTER = 'https://via.placeholder.com/300x450/1e293b/94a3b8?text=No+Poster';

export default function MovieCard({ movie }) {
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const saved = isInWatchlist(movie.imdbID);
  const posterSrc = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : FALLBACK_POSTER;

  return (
    <article className="movie-card">
      <Link to={`/movie/${movie.imdbID}`} className="poster-wrapper">
        <img
          src={posterSrc}
          alt={movie.Title}
          loading="lazy"
          onError={(e) => { e.currentTarget.src = FALLBACK_POSTER; }}
        />
        <span className="type-tag">{movie.Type}</span>
      </Link>
      <div className="card-body">
        <Link to={`/movie/${movie.imdbID}`} className="card-title" title={movie.Title}>
          {movie.Title}
        </Link>
        <div className="card-meta">
          <Calendar size={14} />
          <span>{movie.Year}</span>
        </div>
        <button
          type="button"
          className={`btn-watchlist ${saved ? 'saved' : ''}`}
          onClick={() => toggleWatchlist(movie)}
        >
          {saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
          <span>{saved ? 'In Watchlist' : 'Add to Watchlist'}</span>
        </button>
      </div>
    </article>
  );
}
