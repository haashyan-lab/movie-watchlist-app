import { useEffect, useState } from 'react';
import { Search, SlidersHorizontal, AlertCircle, Film, Loader2 } from 'lucide-react';
import { searchMovies } from '../services/omdbApi';
import { useDebounce } from '../hooks/useDebounce';
import MovieCard from '../components/MovieCard';
import Pagination from '../components/Pagination';

export default function Home() {
  const [query, setQuery] = useState('Batman');
  const [type, setType] = useState('');
  const [year, setYear] = useState('');
  const [page, setPage] = useState(1);
  const [movies, setMovies] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const debouncedQuery = useDebounce(query, 500);
  const debouncedYear = useDebounce(year, 500);

  useEffect(() => { setPage(1); }, [debouncedQuery, type, debouncedYear]);

  useEffect(() => {
    const trimmed = debouncedQuery.trim();
    if (!trimmed) {
      setMovies([]); setTotalResults(0); setError(''); setLoading(false);
      return;
    }

    let ignore = false;
    async function fetchData() {
      setLoading(true); setError('');
      try {
        const result = await searchMovies({ query: trimmed, page, type, year: debouncedYear });
        if (!ignore) { setMovies(result.movies); setTotalResults(result.totalResults); }
      } catch (err) {
        if (!ignore) { setError(err.message || 'Something went wrong.'); setMovies([]); setTotalResults(0); }
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    fetchData();
    return () => { ignore = true; };
  }, [debouncedQuery, type, debouncedYear, page]);

  const totalPages = Math.min(Math.ceil(totalResults / 10), 100);

  return (
    <main className="container main-content">
      <section className="hero-search">
        <h1>Find your next favorite watch</h1>
        <p>Search movies, series, and episodes — save picks to your watchlist.</p>
        <div className="controls-bar">
          <div className="search-box">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search movies or series (e.g., Interstellar, Breaking Bad)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="filters-group">
            <div className="filter-item">
              <SlidersHorizontal size={16} />
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="">All Types</option>
                <option value="movie">Movies</option>
                <option value="series">Series</option>
                <option value="episode">Episodes</option>
              </select>
            </div>
            <input
              type="text"
              className="year-input"
              placeholder="Year (e.g. 2023)"
              maxLength={4}
              value={year}
              onChange={(e) => setYear(e.target.value.replace(/\D/g, ''))}
            />
            {(type || year) && (
              <button type="button" className="btn-clear" onClick={() => { setType(''); setYear(''); setPage(1); }}>
                Clear
              </button>
            )}
          </div>
        </div>
      </section>

      {!loading && !error && movies.length > 0 && (
        <div className="results-bar">
          <span>Showing page <strong>{page}</strong> ({totalResults.toLocaleString()} results for "{debouncedQuery.trim()}")</span>
        </div>
      )}

      {loading && <div className="state-box"><Loader2 size={36} className="spin" /><p>Searching movies...</p></div>}

      {!loading && error && (
        <div className="state-box error-state"><AlertCircle size={36} /><h3>Unable to load results</h3><p>{error}</p></div>
      )}

      {!loading && !error && !debouncedQuery.trim() && (
        <div className="state-box"><Film size={40} /><h3>Start typing to search</h3><p>Enter a movie or TV series title above.</p></div>
      )}

      {!loading && !error && debouncedQuery.trim() && movies.length === 0 && (
        <div className="state-box"><Film size={40} /><h3>No movies found</h3><p>Try a different title or clear the filters.</p></div>
      )}

      {!loading && !error && movies.length > 0 && (
        <>
          <section className="movie-grid">
            {movies.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)}
          </section>
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={(newPage) => { setPage(newPage); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          />
        </>
      )}
    </main>
  );
}
