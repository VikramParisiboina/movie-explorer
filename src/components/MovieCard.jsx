import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { IMAGE_BASE } from '../api/tmdb';

export default function MovieCard({ movie }) {
  const poster = movie.poster_path ? `${IMAGE_BASE}${movie.poster_path}` : null;
  return (
    <Link to={`/movie/${movie.id}`} className="movie-card">
      <div className="poster-wrap">
        {poster ? <img src={poster} alt={`${movie.title} poster`} loading="lazy" /> : <div className="poster-placeholder">No poster</div>}
        <span className="rating"><Star size={13} fill="currentColor" /> {Number(movie.vote_average || 0).toFixed(1)}</span>
      </div>
      <div className="movie-card-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date ? new Date(`${movie.release_date}T00:00:00`).getFullYear() : 'Release date unknown'}</p>
      </div>
    </Link>
  );
}
