import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [savedMovie, setSavedMovie] = useState(false);

  const fetchMovieDetails = async () => {
    try {
      const res = await fetch(
        `${API_BASE_URL}/movie/${id}?append_to_response=videos,credits`,
        API_OPTIONS
      );

      const data = await res.json();
      setMovie(data);
    } catch (err) {
      console.error("Movie details fetch error:", err);
      setMovie(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovieDetails();
  }, [id]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black text-white">
        <p>Loading...</p>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
        <p>Error loading movie details.</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 bg-purple-600 px-4 py-2 rounded"
        >
          Go Back
        </button>
      </div>
    );
  }

  const handleFav = () => setSavedMovie((prev) => !prev);

  // 🔥 Get YouTube trailer object
  const trailer = movie.videos?.results?.find(
    (video) => video.type === "Trailer" && video.site === "YouTube"
  );

  return (
    <main className="bg-black text-white min-h-screen">
      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* DESKTOP GRID */}
        <div className="grid grid-cols-1 md:grid-cols-[350px_auto] gap-10">

          {/* POSTER */}
          <img
            src={`https://image.tmdb.org/t/p/original${movie.poster_path}`}
            alt={movie.title}
            className="w-full h-auto rounded-xl shadow-lg object-cover md:sticky md:top-10"
          />

          {/* RIGHT SIDE CONTENT */}
          <div>

            {/* TITLE */}
            <h1 className="text-4xl font-bold">{movie.title}</h1>

            <div className="flex flex-wrap items-center gap-4 mt-4 text-gray-300">
              <p>{movie.release_date?.split("-")[0]}</p>
              <span>•</span>
              <p>{movie.runtime} min</p>
              <span>•</span>
              <button 
                onClick={handleFav}
                className="text-2xl"
              >
                {savedMovie ? "❤️" : "🤍"}
              </button>
            </div>

            {/* RATINGS */}
            <div className="flex items-center gap-2 mt-4">
              <span className="text-yellow-400 text-xl">⭐</span>
              <p className="font-semibold text-xl">
                {Math.round(movie.vote_average)}/10
              </p>
              <p className="text-gray-400">
                ({movie.vote_count} votes)
              </p>
            </div>

            {/* 🎬 TRAILER SECTION */}
            {trailer && (
              <div className="mt-8">
                <h2 className="text-2xl font-semibold mb-3">Trailer</h2>

                <div 
                  className="relative w-full overflow-hidden rounded-xl shadow-lg"
                  style={{ paddingTop: "56.25%" }} // 16:9 Ratio
                >
                  <iframe
                    src={`https://www.youtube.com/embed/${trailer.key}`}
                    className="absolute top-0 left-0 w-full h-full rounded-xl"
                    frameBorder="0"
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {/* OVERVIEW */}
            <div className="mt-8">
              <h2 className="text-2xl font-semibold mb-3">Overview</h2>
              <p className="text-gray-300 leading-relaxed">
                {movie.overview || "N/A"}
              </p>
            </div>

            {/* GENRES */}
            <div className="mt-8">
              <h2 className="text-2xl font-semibold mb-3">Genres</h2>
              <p className="text-gray-300">
                {movie.genres?.map((g) => g.name).join(" • ") || "N/A"}
              </p>
            </div>

            {/* BUDGET & REVENUE */}
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div>
                <p className="text-gray-400 text-sm">Budget</p>
                <p className="font-bold text-lg">
                  ${Math.round((movie.budget ?? 0) / 1_000_000)}M
                </p>
              </div>

              <div>
                <p className="text-gray-400 text-sm">Revenue</p>
                <p className="font-bold text-lg">
                  ${Math.round((movie.revenue ?? 0) / 1_000_000)}M
                </p>
              </div>
            </div>

            {/* PRODUCTION COMPANIES */}
            <div className="mt-8">
              <h2 className="text-2xl font-semibold mb-3">Production Companies</h2>
              <p className="text-gray-300">
                {movie.production_companies
                  ?.map((c) => c.name)
                  .join(" • ") || "N/A"}
              </p>
            </div>

            {/* GO BACK BUTTON */}
            <button
              onClick={() => navigate(-1)}
              className="mt-10 bg-purple-600 px-6 py-3 rounded-xl text-lg font-semibold cursor-pointer hover:bg-purple-700 transition"
            >
              Go Back
            </button>
          </div>
        </div>

      </div>
    </main>
  );
};

export default MovieDetails;
