import React from "react";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const {
    id,
    title,
    vote_average,
    poster_path,
    release_date,
    original_language,
  } = movie;

  return (
    <Link to={`/movie/${id}`} className="movie-card block transform transition-transform duration-200 hover:scale-105 hover:z-10 cursor-pointer">
      <img
        src={
          poster_path
            ? `https://image.tmdb.org/t/p/w500/${poster_path}`
            : "/no-movie.png"
        }
        alt={title}
        className="w-full h-auto rounded"
      />

      <div className="mt-4">
        <h3 className="font-semibold text-lg truncate">{title}</h3>

        <div className="content flex items-center gap-2 text-sm mt-1 text-gray-300">
          {/* Rating */}
          <div className="rating flex items-center gap-1">
            <img src="star.svg" alt="Star Icon" className="w-4 h-4" />
            <p>{vote_average ? vote_average.toFixed(1) : "N/A"}</p>
          </div>

          <span>•</span>

          {/* Language */}
          <p className="lang uppercase">{original_language}</p>

          <span>•</span>

          {/* Release Year */}
          <p className="year">
            {release_date ? release_date.split("-")[0] : "N/A"}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
