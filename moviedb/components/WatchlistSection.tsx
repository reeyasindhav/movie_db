import React from "react";
import { Movie } from "../types";

interface WatchlistSectionProps {
  movies: Movie[];
}

const WatchlistSection: React.FC<WatchlistSectionProps> = ({ movies }) => {
  return (
    <div>
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2">
          <div className="h-6 w-1 bg-primary rounded-full"></div>
          <h3 className="text-xl font-bold">Your Watchlist</h3>
        </div>
        <a
          className="text-sm text-primary font-semibold hover:underline"
          href="#"
        >
          View All ({movies.length + 38})
        </a>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="group relative rounded-lg overflow-hidden bg-white dark:bg-[#2a1515] border border-[#e7d0d1] dark:border-[#3a2020] transition-transform hover:-translate-y-1 duration-300 shadow-sm hover:shadow-md"
          >
            <div className="aspect-[2/3] w-full bg-gray-200 relative overflow-hidden">
              <div
                className="bg-cover bg-center w-full h-full transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url('${movie.imageUrl}')` }}
              ></div>
              {movie.rating > 0 && (
                <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-1.5 py-0.5 rounded flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px] text-yellow-400 fill-1">
                    star
                  </span>{" "}
                  {movie.rating}
                </div>
              )}
            </div>
            <div className="p-3">
              <h4 className="font-bold truncate" title={movie.title}>
                {movie.title}
              </h4>
              <div className="flex justify-between items-center mt-1">
                <span className="text-xs opacity-60">{movie.year}</span>
                <button className="text-primary hover:text-red-700">
                  <span className="material-symbols-outlined text-lg">
                    bookmark_remove
                  </span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WatchlistSection;
