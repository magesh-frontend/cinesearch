import React from 'react';
import { Link } from 'react-router-dom';

export default function MovieCard({ movie }) {
  const poster = movie.Poster !== 'N/A' ? movie.Poster : '';

  return (
    <article className="movie-card">
      <Link to={`/movie/${movie.imdbID}`} className="poster-link">
        {poster ? (
          <img src={poster} alt={`${movie.Title} poster`} />
        ) : (
          <div className="no-poster">No poster available</div>
        )}
      </Link>

      <div className="movie-info">
        <h2>{movie.Title}</h2>

        <p>{movie.Year} | {movie.Type}</p>

        <Link
          className="details-link"
          to={`/movie/${movie.imdbID}`}
        >
          View Details
        </Link>
      </div>
    </article>
  );
}
