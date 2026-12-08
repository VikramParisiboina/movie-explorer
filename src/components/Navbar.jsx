import { Film, Search, X } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Navbar() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    const value = query.trim();
    if (value) navigate(`/search?query=${encodeURIComponent(value)}`);
  }

  return (
    <header className="site-header">
      <div className="nav-inner">
        <NavLink to="/" className="brand" aria-label="ReelTime home">
          <span className="brand-icon"><Film size={21} /></span>
          <span>reel<span className="brand-accent">time</span></span>
        </NavLink>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end>Popular</NavLink>
          <NavLink to="/top-rated">Top Rated</NavLink>
          <NavLink to="/upcoming">Upcoming</NavLink>
        </nav>
        <form className="search-form" onSubmit={handleSubmit}>
          <Search size={18} />
          <input
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder="Search movies..."
            aria-label="Search movies"
          />
          {query && <button type="button" className="clear-search" onClick={() => setQuery('')} aria-label="Clear search"><X size={16} /></button>}
          <button className="search-submit" type="submit">Search</button>
        </form>
      </div>
    </header>
  );
}
