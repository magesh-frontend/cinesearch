import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function getDetails() {
      if (!API_KEY) {
        setError('OMDb API key is missing. Add it to your .env file.');
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`
        );
        const data = await response.json();

        if (data.Response === 'True') {
          setMovie(data);
        } else {
          setError(data.Error || 'Movie details not found.');
        }
      } catch {
        setError('Could not load movie details. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    getDetails();
  }, [id]);

  if (loading) return <p className="message">Loading movie details...</p>;
  if (error) return <p className="message error">{error}</p>;
  if (!movie) return null;

  return (
    <section className="details-page">
      <Link className="back-link" to="/">← Back to search</Link>
      <div className="details-layout">
        {movie.Poster !== 'N/A' && <img className="details-poster" src={movie.Poster} alt={`${movie.Title} poster`} />}
        <div>
          <p className="eyebrow">{movie.Type} · {movie.Year}</p>
          <h1>{movie.Title}</h1>
          <p className="rating">⭐ IMDb: {movie.imdbRating === 'N/A' ? 'Not rated' : movie.imdbRating}</p>
          <p className="plot">{movie.Plot}</p>
          <p><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Director:</strong> {movie.Director}</p>
          <p><strong>Actors:</strong> {movie.Actors}</p>
          <p><strong>Runtime:</strong> {movie.Runtime}</p>
        </div>
      </div>
    </section>
  );
}
