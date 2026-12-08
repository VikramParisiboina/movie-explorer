const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

export const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
export const BACKDROP_BASE = 'https://image.tmdb.org/t/p/w1280';

export async function tmdbFetch(path) {
  if (!API_KEY || API_KEY === 'YOUR_TMDB_API_KEY_HERE') {
    throw new Error('Add your TMDB API key in the .env file, then restart the server.');
  }

  const separator = path.includes('?') ? '&' : '?';
  const response = await fetch(`${BASE_URL}${path}${separator}api_key=${API_KEY}&language=en-US`);
  if (!response.ok) {
    const details = await response.json().catch(() => ({}));
    throw new Error(details.status_message || `TMDB request failed (${response.status}).`);
  }
  return response.json();
}

export function getMovieList(type, page = 1) {
  return tmdbFetch(`/movie/${type}?page=${page}`);
}

export function searchMovies(query, page = 1) {
  return tmdbFetch(`/search/movie?query=${encodeURIComponent(query)}&page=${page}`);
}

export function getMovieDetails(id) {
  return Promise.all([
    tmdbFetch(`/movie/${id}`),
    tmdbFetch(`/movie/${id}/credits`)
  ]).then(([movie, credits]) => ({ movie, credits }));
}
