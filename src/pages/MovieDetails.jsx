import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

export default function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function getDetails() {
      setLoading(true);
      setError('');
      setMovie(null);

      if (!API_KEY) {
        setError('OMDb API key is missing. Please check your .env file.');
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`,
          { signal: controller.signal }
        );

        const data = await response.json();

        if (data.Response === 'True') {
          setMovie(data);
        } else {
          setError(data.Error || 'Movie details not found.');
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('Could not load movie details. Please try again.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    getDetails();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <p className="message">Loading movie details...</p>;
  }

  if (error) {
    return (
      <section className="details-page">
        <p className="message error">{error}</p>
        <Link className="back-link" to="/">Back to Search</Link>
      </section>
    );
  }

  if (!movie) return null;

  const poster = movie.Poster !== 'N/A' ? movie.Poster : '';

  return (
    <section className="details-page">
      <Link className="back-link" to="/">
        Back to Search
      </Link>

      <div className="details-content">
        <div className="details-poster">
          {poster ? (
            <img src={poster} alt={`${movie.Title} poster`} />
          ) : (
            <div className="no-poster">No poster available</div>
          )}
        </div>

        <div className="details-info">
          <h1>{movie.Title}</h1>

          <p>
            {movie.Year} | {movie.Rated} | {movie.Runtime}
          </p>

          <p><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Released:</strong> {movie.Released}</p>
          <p><strong>Director:</strong> {movie.Director}</p>
          <p><strong>Writer:</strong> {movie.Writer}</p>
          <p><strong>Actors:</strong> {movie.Actors}</p>
          <p><strong>Language:</strong> {movie.Language}</p>
          <p><strong>Country:</strong> {movie.Country}</p>
          <p><strong>IMDb Rating:</strong> {movie.imdbRating}</p>

          <h2>Plot</h2>
          <p>{movie.Plot}</p>

          {movie.Awards !== 'N/A' && (
            <p><strong>Awards:</strong> {movie.Awards}</p>
          )}

          {movie.Ratings?.length > 0 && (
            <>
              <h2>Ratings</h2>
              {movie.Ratings.map((rating) => (
                <p key={rating.Source}>
                  <strong>{rating.Source}:</strong> {rating.Value}
                </p>
              ))}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
