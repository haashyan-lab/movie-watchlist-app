const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';

export async function searchMovies({ query, page = 1, type = '', year = '' }) {
  if (!API_KEY) throw new Error('OMDb API key missing. Add VITE_OMDB_API_KEY in .env');

  const params = new URLSearchParams({
    apikey: API_KEY,
    s: query.trim(),
    page: String(page),
  });

  if (type) params.append('type', type);
  if (year && /^\d{4}$/.test(year.trim())) params.append('y', year.trim());

  const res = await fetch(`${BASE_URL}?${params.toString()}`);
  if (!res.ok) throw new Error('Network error while fetching movies.');

  const data = await res.json();
  if (data.Response === 'False') {
    if (data.Error === 'Movie not found!') return { movies: [], totalResults: 0 };
    throw new Error(data.Error || 'Failed to fetch movies.');
  }

  const uniqueMovies = Array.from(
    new Map((data.Search || []).map((m) => [m.imdbID, m])).values()
  );

  return { movies: uniqueMovies, totalResults: Number(data.totalResults) || 0 };
}

export async function getMovieDetails(imdbID) {
  if (!API_KEY) throw new Error('OMDb API key missing. Add VITE_OMDB_API_KEY in .env');

  const params = new URLSearchParams({ apikey: API_KEY, i: imdbID, plot: 'full' });
  const res = await fetch(`${BASE_URL}?${params.toString()}`);
  if (!res.ok) throw new Error('Network error while fetching movie details.');

  const data = await res.json();
  if (data.Response === 'False') throw new Error(data.Error || 'Movie details not found.');
  return data;
}
