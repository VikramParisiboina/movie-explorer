import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, Clock3, Star } from 'lucide-react';
import { BACKDROP_BASE, IMAGE_BASE, getMovieDetails } from '../api/tmdb';
import { Loading, ErrorMessage } from '../components/Status';

export default function MovieDetailsPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    getMovieDetails(id).then(result => { if (active) setData(result); })
      .catch(err => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  if (loading) return <main className="page-shell"><Loading /></main>;
  if (error) return <main className="page-shell"><ErrorMessage message={error} /></main>;
  const { movie, credits } = data;
  const backdrop = movie.backdrop_path ? `${BACKDROP_BASE}${movie.backdrop_path}` : '';
  const poster = movie.poster_path ? `${IMAGE_BASE}${movie.poster_path}` : '';
  const cast = credits.cast?.slice(0, 12) || [];

  return (
    <main className="details-page">
      <section className="movie-hero" style={backdrop ? { backgroundImage: `linear-gradient(90deg, rgba(12,15,24,.98) 0%, rgba(12,15,24,.86) 48%, rgba(12,15,24,.45) 100%), url(${backdrop})` } : {}}>
        <div className="hero-content">
          <Link to="/" className="back-link"><ArrowLeft size={16} /> Back to movies</Link>
          <div className="details-layout">
            {poster && <img className="detail-poster" src={poster} alt={`${movie.title} poster`} />}
            <div className="detail-copy">
              <p className="eyebrow">MOVIE DETAILS</p>
              <h1>{movie.title} <span>({movie.release_date?.slice(0, 4) || 'N/A'})</span></h1>
              {movie.tagline && <p className="tagline">“{movie.tagline}”</p>}
              <div className="detail-meta">
                <span><Star size={15} fill="currentColor" /> {Number(movie.vote_average).toFixed(1)} / 10</span>
                <span><CalendarDays size={15} /> {movie.release_date || 'Release date unknown'}</span>
                {movie.runtime > 0 && <span><Clock3 size={15} /> {movie.runtime} min</span>}
              </div>
              <div className="genre-list">{movie.genres?.map(genre => <span key={genre.id}>{genre.name}</span>)}</div>
              <h2>Overview</h2>
              <p className="overview">{movie.overview || 'No overview is available for this movie yet.'}</p>
              {movie.credits?.crew?.find(person => person.job === 'Director') && <p className="director"><strong>Director:</strong> {movie.credits.crew.find(person => person.job === 'Director').name}</p>}
            </div>
          </div>
        </div>
      </section>
      <section className="cast-section page-shell">
        <div className="section-title-row"><div><p className="eyebrow">THE PEOPLE BEHIND THE STORY</p><h2>Top Cast</h2></div></div>
        {cast.length ? <div className="cast-grid">{cast.map(person => (
          <article className="cast-card" key={person.cast_id || person.credit_id}>
            {person.profile_path ? <img src={`${IMAGE_BASE}${person.profile_path}`} alt={person.name} loading="lazy" /> : <div className="cast-placeholder">{person.name?.charAt(0)}</div>}
            <div><h3>{person.name}</h3><p>{person.character || 'Cast'}</p></div>
          </article>
        ))}</div> : <p className="muted">Cast information is not available.</p>}
      </section>
    </main>
  );
}
