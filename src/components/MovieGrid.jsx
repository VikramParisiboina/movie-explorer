import MovieCard from './MovieCard';
import Pagination from './Pagination';

export default function MovieGrid({ movies, page, totalPages, onPageChange }) {
  if (!movies?.length) return <div className="empty-state">No movies found. Try another search.</div>;
  return (
    <>
      <div className="movie-grid">{movies.map(movie => <MovieCard key={movie.id} movie={movie} />)}</div>
      <Pagination page={page} totalPages={totalPages} onPageChange={onPageChange} />
    </>
  );
}
