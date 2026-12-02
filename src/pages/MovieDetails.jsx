import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Clock, Calendar, Bookmark, BookmarkCheck, Loader2, AlertCircle } from 'lucide-react';
import { getMovieDetails } from '../services/omdbApi';
import { useWatchlist } from '../context/WatchlistContext';

const FALLBACK_POSTER = 'https://via.placeholder.com/300x450/1e293b/94a3b8?text=No+Poster';

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    async function loadDetails() {
      setLoading(true); setError('');
      try {
        const data = await getMovieDetails(id);
        if (!ignore) setMovie(data);
      } catch (err) {
        if (!ignore) setError(err.message || 'Could not load movie details.');
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    loadDetails();
    return () => { ignore = true; };
  }, [id]);

  if (loading) return <main className="container main-content"><div className="state-box"><Loader2 size={36} className="spin" /><p>Loading movie details...</p></div></main>;

  if (error || !movie) {
    return (
      <main className="container main-content">
        <button type="button" className="btn-back" onClick={() => navigate(-1)}><ArrowLeft size={16} /> Back</button>
        <div className="state-box error-state"><AlertCircle size={36} /><h3>Error loading movie</h3><p>{error || 'Movie not found.'}</p></div>
      </main>
    );
  }

  const saved = isInWatchlist(movie.imdbID);
  const posterSrc = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : FALLBACK_POSTER;
  const movieSummary = { imdbID: movie.imdbID, Title: movie.Title, Year: movie.Year, Type: movie.Type, Poster: movie.Poster };

  return (
    <main className="container main-content">
      <button type="button" className="btn-back" onClick={() => navigate(-1)}><ArrowLeft size={16} /> Back to results</button>
      <div className="details-layout">
        <div className="details-poster">
          <img src={posterSrc} alt={movie.Title} onError={(e) => { e.currentTarget.src = FALLBACK_POSTER; }} />
        </div>
        <div className="details-info">
          <div className="details-badges">
            <span className="pill">{movie.Type?.toUpperCase()}</span>
            {movie.Rated && movie.Rated !== 'N/A' && <span className="pill">{movie.Rated}</span>}
          </div>
          <h1>{movie.Title}</h1>
          <div className="details-meta">
            <span className="rating-chip"><Star size={16} fill="currentColor" />{movie.imdbRating !== 'N/A' ? `${movie.imdbRating} / 10` : 'Not Rated'}</span>
            <span><Calendar size={16} /> {movie.Year}</span>
            {movie.Runtime !== 'N/A' && <span><Clock size={16} /> {movie.Runtime}</span>}
          </div>
          {movie.Genre !== 'N/A' && (
            <div className="genre-list">{movie.Genre.split(', ').map((g) => <span key={g} className="genre-tag">{g}</span>)}</div>
          )}
          <div className="detail-section">
            <h3>Plot</h3>
            <p>{movie.Plot !== 'N/A' ? movie.Plot : 'No plot summary available.'}</p>
          </div>
          <div className="detail-grid">
            <div><h4>Cast</h4><p>{movie.Actors !== 'N/A' ? movie.Actors : 'N/A'}</p></div>
            <div><h4>Director</h4><p>{movie.Director !== 'N/A' ? movie.Director : 'N/A'}</p></div>
            <div><h4>Language</h4><p>{movie.Language !== 'N/A' ? movie.Language : 'N/A'}</p></div>
            <div><h4>Awards</h4><p>{movie.Awards !== 'N/A' ? movie.Awards : 'N/A'}</p></div>
          </div>
          <button type="button" className={`btn-watchlist btn-large ${saved ? 'saved' : ''}`} onClick={() => toggleWatchlist(movieSummary)}>
            {saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
            <span>{saved ? 'Remove from Watchlist' : 'Add to Watchlist'}</span>
          </button>
        </div>
      </div>
    </main>
  );
}
