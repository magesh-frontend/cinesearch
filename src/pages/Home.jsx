import React, { useState } from 'react';
import MovieCard from '../components/MovieCard';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

export default function Home() {
  const [searchText, setSearchText] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSearch(event) {
    event.preventDefault();

    if (!searchText.trim()) {
      setError('Please enter a movie name.');
      setMovies([]);
      return;
    }

    if (!API_KEY) {
      setError('OMDb API key is missing. Add it to your .env file.');
      setMovies([]);
      return;
    }

    setLoading(true);
    setError('');
    setMovies([]);

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(searchText.trim())}`
      );
      const data = await response.json();

      if (data.Response === 'True') {
        setMovies(data.Search || []);
      } else {
        setError(data.Error || 'No movies found.');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <div className="hero">
        <p className="eyebrow">MOVIE DISCOVERY</p>
        <h1>Find your next favourite movie.</h1>
        <p className="hero-text">Search movies and series, then open a title to see more information.</p>
        <form className="search-form" onSubmit={handleSearch}>
          <input
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Try Inception, RRR, Interstellar..."
            aria-label="Movie name"
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>
      </div>

      {error && <p className="message error">{error}</p>}
      {loading && <p className="message">Searching movies...</p>}

      {!loading && movies.length > 0 && (
        <>
          <div className="section-heading">
            <h2>Search results</h2>
            <span>{movies.length} movies shown</span>
          </div>
          <div className="movie-grid">
            {movies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
