import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getMovieList, searchMovies } from '../api/tmdb';
import MovieGrid from '../components/MovieGrid';
import { Loading, ErrorMessage } from '../components/Status';

const pageConfig = {
  popular: { title: 'Popular Movies', eyebrow: 'WHAT EVERYONE IS WATCHING', description: 'The movies people are talking about right now.' },
  top_rated: { title: 'Top Rated Movies', eyebrow: 'THE ALL-TIME FAVORITES', description: 'Highly rated stories worth adding to your watchlist.' },
  upcoming: { title: 'Upcoming Movies', eyebrow: 'COMING SOON', description: 'Get a first look at movies arriving soon.' },
  search: { title: 'Search Results', eyebrow: 'FIND YOUR NEXT FAVORITE', description: 'Explore movies that match your search.' }
};

export default function MovieListPage({ type }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, Number(searchParams.get('page')) || 1);
  const query = searchParams.get('query') || '';
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    const request = type === 'search' ? searchMovies(query, page) : getMovieList(type, page);
    request.then(result => { if (active) setData(result); })
      .catch(err => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [type, page, query]);

  const config = pageConfig[type];
  function changePage(nextPage) {
    const params = { page: String(nextPage) };
    if (type === 'search' && query) params.query = query;
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <main className="page-shell">
      <section className="page-heading">
        <p className="eyebrow">{config.eyebrow}</p>
        <h1>{config.title}</h1>
        <p className="page-description">{type === 'search' && query ? `Showing results for “${query}”.` : config.description}</p>
      </section>
      {loading ? <Loading /> : error ? <ErrorMessage message={error} /> : (
        <MovieGrid movies={data?.results || []} page={page} totalPages={data?.total_pages || 1} onPageChange={changePage} />
      )}
    </main>
  );
}
