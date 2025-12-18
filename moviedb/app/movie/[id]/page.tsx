"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

const MovieDetailPage = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    fetch(`http://localhost:8000/movies/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setMovie(data);
      })
      .catch((err) => {
        console.error("Failed to fetch movie", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark">
        <div className="flex flex-col items-center gap-4 text-gray-600 dark:text-gray-300">
          <svg
            className="w-12 h-12 animate-spin text-gray-500"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4l3-3-3-3v4a12 12 0 00-12 12h4z"
            ></path>
          </svg>
          <span className="text-sm">Loading movie…</span>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        Movie not found
      </div>
    );
  }

  const backdropUrl = movie?.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : movie?.poster_path
    ? `https://image.tmdb.org/t/p/original${movie.poster_path}`
    : undefined;

  return (
    <div className="min-h-[75vh] bg-background-light dark:bg-background-dark text-white">
      <div
        className="relative overflow-hidden"
        style={{
          backgroundImage: backdropUrl
            ? `linear-gradient(rgba(3,7,18,0.6), rgba(3,7,18,0.8)), url(${backdropUrl})`
            : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="backdrop-blur-sm bg-black/30">
          <div className="max-w-6xl mx-auto px-6 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              {/* Poster */}
              <div className="md:col-span-1 flex justify-center md:justify-start">
                <img
                  src={
                    movie.poster_path
                      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                      : "/poster-fallback.png"
                  }
                  alt={movie.title}
                  className="w-48 md:w-64 rounded-xl shadow-2xl transform -translate-y-6 md:-translate-y-12 border border-white/10 transition-transform duration-300 hover:scale-105 hover:-translate-y-4 cursor-pointer"
                />
              </div>

              {/* Info */}
              <div className="md:col-span-2">
                <h1 className="text-3xl md:text-4xl font-extrabold mb-2">
                  {movie.title}
                </h1>
                {movie.tagline && (
                  <p className="text-sm text-gray-300 italic mb-4">
                    {movie.tagline}
                  </p>
                )}

                <div className="mt-2">
                  <p className="max-w-3xl text-gray-200 leading-relaxed">
                    {movie.overview}
                  </p>

                  <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-start gap-4">
                    {/* Prominent rating */}
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-yellow-100 text-black font-semibold">
                        ⭐ {movie.vote_average?.toFixed(1)}
                      </span>
                    </div>

                    {/* Release date and runtime grouped */}
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <span className="px-2 py-1 bg-white/5 rounded">
                        {movie.release_date}
                      </span>
                      <span className="px-2 py-1 bg-white/5 rounded">
                        {movie.runtime} min
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {(movie.genres || []).map((g: any) => (
                    <span
                      key={g.id || g.name}
                      className="px-3 py-1 rounded-full bg-white/10 text-sm text-gray-100 transition-transform duration-150 hover:scale-105 hover:bg-white/20 cursor-pointer"
                    >
                      {g.name}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button className="px-4 py-2 bg-primary text-black rounded-md font-semibold shadow hover:brightness-95 transition-transform duration-150 hover:scale-105 cursor-pointer">
                    ▶ Play Trailer
                  </button>
                  <button className="px-4 py-2 border border-white/20 rounded-md text-sm transition-transform duration-150 hover:scale-105 cursor-pointer">
                    + Add to list
                  </button>
                  <button className="px-4 py-2 border border-white/20 rounded-md text-sm transition-transform duration-150 hover:scale-105 cursor-pointer">
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailPage;
