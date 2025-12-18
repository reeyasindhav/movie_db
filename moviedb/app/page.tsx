"use client";

import React from "react";
import { useRouter } from "next/navigation";

import { useEffect, useState } from "react";
import { getPopularMovies } from "@/src/services/movies";
import Link from "next/link";

const HomePage = () => {
  const router = useRouter();

  const handleProfileClick = async () => {
    try {
      const res = await fetch("http://localhost:8000/auth/me", {
        credentials: "include",
      });

      if (res.ok) {
        router.push("/dashboard");
      } else {
        router.push("/login");
      }
    } catch {
      router.push("/login");
    }
  };

  const [topPicks, setTopPicks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);

  const heroMovie = topPicks[0];

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setSearchLoading(true);
        const res = await fetch(
          `http://localhost:8000/movies/search?q=${encodeURIComponent(query)}`
        );
        const data = await res.json();
        setResults(data.results || []);
      } catch (err) {
        console.error("Search failed", err);
      } finally {
        setSearchLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    getPopularMovies()
      .then((data) => {
        setTopPicks(data.results.slice(0, 6)); // limit to 6 cards
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#1b0e0e] dark:text-[#fcf8f8] font-display overflow-x-hidden transition-colors duration-200 min-h-screen flex flex-col">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-50 w-full bg-surface-light dark:bg-[#1a1a1a] border-b border-[#e5e5e5] dark:border-[#333333]">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo & Menu */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="bg-primary text-white px-3 py-1 rounded font-black text-xl tracking-tighter leading-none"
            >
              MovieDB
            </button>
            <button className="hidden md:flex items-center gap-1 text-sm font-bold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/10 px-2 py-1 rounded transition">
              <span className="material-symbols-outlined">menu</span>
              Menu
            </button>
          </div>
          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-4">
            <div className="relative flex items-center w-full group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-gray-500">
                  search
                </span>
              </div>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border-none rounded-lg leading-5 bg-gray-100 dark:bg-white/10 text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary sm:text-sm"
                placeholder="Search MovieDB..."
                type="text"
              />

              {results.length > 0 && (
                <div className="absolute top-full left-0 mt-2 w-full max-h-96 overflow-y-auto rounded-xl bg-[#1a0b0b] border border-white/10 shadow-xl z-50">
                  {results.map((movie) => (
                    <button
                      key={movie.id}
                      onClick={() => {
                        setQuery("");
                        setResults([]);
                        router.push(`/movie/${movie.id}`); // later → route to details page
                      }}
                      className="flex gap-3 w-full px-4 py-3 hover:bg-white/10 text-left"
                    >
                      <img
                        src={
                          movie.poster_path
                            ? `https://image.tmdb.org/t/p/w92${movie.poster_path}`
                            : "/placeholder.png"
                        }
                        className="w-10 h-14 rounded object-cover"
                        alt={movie.title}
                      />
                      <div>
                        <p className="font-semibold text-white">
                          {movie.title}
                        </p>
                        <p className="text-xs text-gray-400">
                          {movie.release_date?.slice(0, 4)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              <div className="absolute inset-y-0 right-0 pr-3 flex items-center border-l border-gray-300 dark:border-gray-600 pl-3">
                <span className="text-xs font-bold text-gray-500 dark:text-gray-400 cursor-pointer">
                  All
                </span>
                <span className="material-symbols-outlined text-gray-500 text-sm ml-1">
                  arrow_drop_down
                </span>
              </div>
            </div>
          </div>
          {/* User Actions */}
          <div className="flex items-center gap-4 shrink-0">
            <a
              className="hidden lg:block text-sm font-bold text-gray-700 dark:text-gray-200 hover:text-primary"
              href="#"
            >
              MovieDB<span className="text-primary">Pro</span>
            </a>
            <div className="h-6 w-[1px] bg-gray-300 dark:bg-gray-700 hidden lg:block"></div>
            <a
              className="flex items-center gap-1 text-sm font-bold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/10 px-2 py-1 rounded transition"
              href="#"
            >
              <span className="material-symbols-outlined fill-current">
                bookmarks
              </span>
              <span className="hidden md:inline">Watchlist</span>
            </a>
            <button
              onClick={handleProfileClick}
              className="text-sm font-bold text-gray-700 dark:text-gray-200 hover:text-primary flex items-center gap-2"
            >
              <span className="material-symbols-outlined">account_circle</span>
              <span>Profile</span>
            </button>
          </div>
        </div>
      </header>
      {/* Main Content */}
      <main className="flex-grow">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 py-6 flex flex-col gap-10">
          {/* Hero Section */}
          {heroMovie && (
            <section className="relative w-full rounded-xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10 pointer-events-none"></div>
              <div
                className="relative min-h-[500px] md:min-h-[600px] flex items-end p-6 md:p-12 bg-cover bg-center"
                style={{
                  backgroundImage: heroMovie?.backdrop_path
                    ? `url(https://image.tmdb.org/t/p/original${heroMovie.backdrop_path})`
                    : undefined,
                }}
              >
                <div className="relative z-20 flex flex-col gap-4 max-w-3xl">
                  <div className="flex items-center gap-3">
                    <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">
                      Featured
                    </span>
                    <span className="text-gray-300 text-sm font-medium flex items-center gap-1">
                      <span className="material-symbols-outlined text-base text-yellow-400 fill-1">
                        star
                      </span>
                      {heroMovie?.vote_average?.toFixed(1)}
                    </span>
                    <span className="text-gray-300 text-sm font-medium">
                      2h 46m
                    </span>
                  </div>
                  <h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight">
                    {heroMovie?.title}
                  </h1>
                  <p className="text-gray-300 text-base md:text-lg line-clamp-2 max-w-2xl">
                    {heroMovie?.overview}
                  </p>
                  <div className="flex flex-wrap gap-4 mt-2">
                    <button className="bg-primary hover:bg-red-600 text-white font-bold py-3 px-8 rounded-lg flex items-center gap-2 transition transform active:scale-95">
                      <span className="material-symbols-outlined fill-1">
                        play_arrow
                      </span>
                      Watch Trailer
                    </button>
                    <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-bold py-3 px-6 rounded-lg flex items-center gap-2 transition">
                      <span className="material-symbols-outlined">add</span>
                      Add to Watchlist
                    </button>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Categories / Chips */}
          <section className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            <button className="shrink-0 flex items-center gap-2 px-4 py-2 rounded-full bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 hover:border-primary dark:hover:border-primary text-sm font-semibold transition group">
              <span className="material-symbols-outlined text-primary group-hover:scale-110 transition">
                movie
              </span>
              Movies
            </button>
            <button className="shrink-0 flex items-center gap-2 px-4 py-2 rounded-full bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 hover:border-primary dark:hover:border-primary text-sm font-semibold transition group">
              <span className="material-symbols-outlined text-primary group-hover:scale-110 transition">
                tv
              </span>
              TV Shows
            </button>
            <button className="shrink-0 flex items-center gap-2 px-4 py-2 rounded-full bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 hover:border-primary dark:hover:border-primary text-sm font-semibold transition group">
              <span className="material-symbols-outlined text-primary group-hover:scale-110 transition">
                person
              </span>
              Celebs
            </button>
            <button className="shrink-0 flex items-center gap-2 px-4 py-2 rounded-full bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 hover:border-primary dark:hover:border-primary text-sm font-semibold transition group">
              <span className="material-symbols-outlined text-primary group-hover:scale-110 transition">
                emoji_events
              </span>
              Awards
            </button>
          </section>
          {/* What to Watch Section */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-primary rounded-full"></div>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  Top Picks
                </h2>
                <span className="material-symbols-outlined text-gray-400 text-2xl">
                  chevron_right
                </span>
              </div>
              <a
                className="text-sm font-bold text-primary hover:underline"
                href="#"
              >
                See all
              </a>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {loading && <p className="text-sm opacity-60">Loading...</p>}

              {!loading &&
                topPicks.map((movie) => (
                  <button
                    key={movie.id}
                    onClick={() => router.push(`/movie/${movie.id}`)}
                    className="text-left bg-surface-light dark:bg-surface-dark rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition group border border-gray-200 dark:border-gray-800"
                  >
                    <div className="relative aspect-[2/3] overflow-hidden">
                      <img
                        src={
                          movie.poster_path
                            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                            : "/placeholder.png"
                        }
                        alt={movie.title}
                        className="object-cover w-full h-full group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute top-0 left-0 p-2">
                        <div className="bg-black/60 backdrop-blur-md text-white text-xs font-bold px-1.5 py-0.5 rounded flex items-center gap-1">
                          ⭐ {movie.vote_average?.toFixed(1)}
                        </div>
                      </div>
                    </div>

                    <div className="p-3">
                      <h3 className="font-bold text-sm truncate">
                        {movie.title}
                      </h3>
                    </div>
                  </button>
                ))}
            </div>
          </section>
          {/* Featured Shorts/Trailers Grid */}
          <section className="mt-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-primary rounded-full"></div>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  Latest Trailers
                </h2>
                <span className="material-symbols-outlined text-gray-400 text-2xl">
                  chevron_right
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Trailer Item 1 */}
              <div className="flex flex-col gap-3 group cursor-pointer">
                <div className="relative rounded-lg overflow-hidden aspect-video">
                  <img
                    alt="Futuristic city skyline from movie scene"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuArhEInFxI8e6m0gMDOF8PXDcDtHMmMUhf6Qhy6ygDH4ms_Uw5XQ6G02xisFSLjB9lrT0mEXD-K0kikes7qL9O9aW3W9Q9P5U8GlsCxBR8uAFJ_mQEjaSeSFBUXmHVP7JtgSxsADQ9QuWxFADte5zrZjUJHI7TWBNFIv0wyNVOF0jfy-bpbXyI3I5lSL5djl-XaXQzXN503gVfUCOmm5fsrSlamCSvIjlcEteqMcpIMG0q7G5abe1HhncWKzBdEu9-znjgPynx_WH4"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center bg-black/40 backdrop-blur-sm group-hover:bg-primary group-hover:border-primary transition duration-300">
                      <span className="material-symbols-outlined text-white text-3xl fill-1">
                        play_arrow
                      </span>
                    </div>
                  </div>
                  <div className="absolute bottom-2 left-2">
                    <span className="text-white text-xs font-bold bg-black/70 px-2 py-1 rounded">
                      2:14
                    </span>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="size-10 shrink-0 rounded-full bg-gray-700 overflow-hidden">
                    <img
                      className="w-full h-full object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZL5TgV2rAEtih-urHAQu4k8fnYR53k0jrA0TjoxmCpg6hASlsJx9CY9BAzjsN-_UHAOGGAg42gsBY2tTes5anz4XVu6kb_iLv5DQKeOre4dpwdFpTPFvYweOvHRhj4pB7FHukZqogEpteXqikCFuBEdMPX9d9NDv3uLMvzlEEnfyIWzL2lgN3DwmKefDR-vRY-1nqeXIGRvdT4hShI7200raEl06Ip-NXTfyKB8giW3-5iyFKvqtPuHwM-xbgjB_Aw_cBP0ZLLyg"
                    />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-base font-bold text-gray-900 dark:text-white group-hover:underline">
                      Kingdom of the Planet of the Apes
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Official Trailer
                    </p>
                  </div>
                </div>
              </div>
              {/* Trailer Item 2 */}
              <div className="flex flex-col gap-3 group cursor-pointer">
                <div className="relative rounded-lg overflow-hidden aspect-video">
                  <img
                    alt="Moody dark forest scene from trailer"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8TLlUyifiBolgVYNsKH1XQesi1cHjG1YPPfDlH-JV9-cMHmyjBODnpU399TmnF75el-iTcmnXlB_I-js30pI5s0X3ZRkhHozontRjxtXC0MiY8-EbYb5hRrz70Kj6FYJNk8a7OUZotBOBbjAv0Q4nvq5ifV2-XF_sIRMHc0zdEMOaUim4WyhJJ4CH6tZH8I1B95Nxec8YsZzaUi4J2kGbsilpBKwK7hTAkHvPLJelre9fVqmmUELQkxgwU9YIb1qbcmsjgrbC1zA"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center bg-black/40 backdrop-blur-sm group-hover:bg-primary group-hover:border-primary transition duration-300">
                      <span className="material-symbols-outlined text-white text-3xl fill-1">
                        play_arrow
                      </span>
                    </div>
                  </div>
                  <div className="absolute bottom-2 left-2">
                    <span className="text-white text-xs font-bold bg-black/70 px-2 py-1 rounded">
                      1:56
                    </span>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="size-10 shrink-0 rounded-full bg-gray-700 overflow-hidden">
                    <img
                      className="w-full h-full object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDku-aVKjGdg8q8NxZd-4XhIwqEtCPpZi4JAKbKsdt4D2vnVOZpv6gddYJRKUa3Pp9h71zWrxUHwXxzh1ePR1pB7HU9Rm9D06YtF-U0jUB3-ZqQIXwiQZWFDSjVMHhDVZbKbpvjriHseCQn_PjY2YH8kg94eOB9xsuSPyIpCpo736tKnriAlWMGiuG420PeuI6xfiZaAeFHoMf-dQ6avUfzhrcMVhFDEv1VbdaWHZMvBeGgA6t7p2ruoeqOo92vTfS8WPvZn7swGzE"
                    />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-base font-bold text-gray-900 dark:text-white group-hover:underline">
                      The Fall Guy
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Teaser Trailer
                    </p>
                  </div>
                </div>
              </div>
              {/* Trailer Item 3 */}
              <div className="flex flex-col gap-3 group cursor-pointer">
                <div className="relative rounded-lg overflow-hidden aspect-video">
                  <img
                    alt="High energy concert scene from biopic"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJETVlbMTFPD46fZroBYXoK9pHk57FWQNFuZ-qR8BXYSHqUA708CQJReeGQA_5uek5jSDqqd-nM-ZU1P8t5IM3TkvWB65g7Az5zWLXVkDSLi3RtFGL9ntIbndOWMAJf1j9RCRRCErUVvnZv6kFJOMC0dMlh60qCX1GWxlDgvkYyYSqD5K1unx3uD1i35YF0tJKvt3xs8hJt5rq82uMASvKKsdEfrOpJOjxIrvYxZ1nKja1ZWi3rZcnt1SO7D0UuFBQK_hMdUIzNCQ"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center bg-black/40 backdrop-blur-sm group-hover:bg-primary group-hover:border-primary transition duration-300">
                      <span className="material-symbols-outlined text-white text-3xl fill-1">
                        play_arrow
                      </span>
                    </div>
                  </div>
                  <div className="absolute bottom-2 left-2">
                    <span className="text-white text-xs font-bold bg-black/70 px-2 py-1 rounded">
                      2:45
                    </span>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="size-10 shrink-0 rounded-full bg-gray-700 overflow-hidden">
                    <img
                      className="w-full h-full object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_Y6sLB5Wmt4_SNTjY_2a5r3QH5Ruw1Qin0kSrK0R33L-NqG3Mxsrf5VjlaX5TpB-VXf2m9T53d2AHr1YQZsGWOztNVb0U0yLBvg1o8ZtuvZhkVM-jJWCJCH0Hzh9Ig5mBJDBkxpYL3fpplLEPL3IsxcHy3aZDvupjb2u36TMcwhrbrAPlY9FvPGMqK_JgUm68EnQ_sGQvccW5zIk6ZWe9eCMtb47uNgAPHiEaHuStkznHmkllo6UWXYm5hSqvJWDSy2pccbvWyFY"
                    />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-base font-bold text-gray-900 dark:text-white group-hover:underline">
                      Back to Black
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Official Trailer 2
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Born Today Section */}
          <section className="mt-8 mb-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-primary rounded-full"></div>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  Born Today
                </h2>
                <span className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                  People born on October 24
                </span>
                <span className="material-symbols-outlined text-gray-400 text-2xl">
                  chevron_right
                </span>
              </div>
            </div>
            <div className="flex gap-8 overflow-x-auto no-scrollbar pb-4">
              <div className="flex flex-col items-center gap-2 group shrink-0 cursor-pointer">
                <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-transparent group-hover:border-primary transition p-1">
                  <img
                    alt="Portrait of actress"
                    className="w-full h-full object-cover rounded-full"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9m3aEio68yOSJdfqjpz_ChEKHsxalDWnwVEdKf8Oky-BIOMDa9_fVQbZL-ZzzFPsqDzTxwa1OC92oAN1BifATW9k3vrGGGdI-U03QhLi5BjhQZJp3SJ3WqGn58HGj_KfySJQWRElAMDLXI5TilQbjj7hUJgvZf4bxmENd8VerVdFALq7x2iBZGTz8_CgGFUl3QvFqVPwiZQP9C-JR07UuDWvm-SzJJZezcjn_M7zZeW1U43p02sc5o9jrfnE-EMC5ZvGu5ICYL0U"
                  />
                </div>
                <span className="font-bold text-sm text-gray-900 dark:text-gray-200 group-hover:text-primary transition text-center">
                  Emilia Clarke
                </span>
                <span className="text-xs text-gray-500">37</span>
              </div>
              <div className="flex flex-col items-center gap-2 group shrink-0 cursor-pointer">
                <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-transparent group-hover:border-primary transition p-1">
                  <img
                    alt="Portrait of actor"
                    className="w-full h-full object-cover rounded-full"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJqIEl3twCK7kF0cAHsctWF8uOklJDQ5KDa1-IsBB6FXSEtCxOJNBFzysRnXDAwm3whwJOY9N8LJcHfX4bVRtf2BHKKYghZbLUDwo7ICskX-TMOBklRbvQ7cqCjZDnFj2hSXVkKT_eY26T93fZ-HQk-AaXHRQYfTLe2HA-bnJxtT04lmSFW6y-II0derap8J-sBKQ4lMNLl2VWJO1KlMZMPvuTyO1Y5BvBQNGsAiZXYmu8jMZlVQSKWwk9BvxpaeV4in4Ii0mJ23c"
                  />
                </div>
                <span className="font-bold text-sm text-gray-900 dark:text-gray-200 group-hover:text-primary transition text-center">
                  Ryan Reynolds
                </span>
                <span className="text-xs text-gray-500">47</span>
              </div>
              <div className="flex flex-col items-center gap-2 group shrink-0 cursor-pointer">
                <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-transparent group-hover:border-primary transition p-1">
                  <img
                    alt="Portrait of director"
                    className="w-full h-full object-cover rounded-full"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3BXpJrFDWuTmfA7LJQqHlMQU6kNKEJZOgUGXaddv6DTZHsNLa2o3KLpSE6P37fIn5qXaGHCY_xZJQUOhidNUo6QYO4A69gphVKs_P7vX0xpS56TolHoM7KhOMhBZdPkgQ1_nvEhm85Ss-st2Zq6v4VXE8PhWK5AI53JUNZDA9nlSzcjHmSURmuDSbpbLrjMzLl0GPvjZfRaud7DZ8HY2ALarg1wK4qqwp6ATZTk9ueLb-m_vRKmbX3WzFyk8qcEPPxu_FlJfOcKo"
                  />
                </div>
                <span className="font-bold text-sm text-gray-900 dark:text-gray-200 group-hover:text-primary transition text-center">
                  Drake
                </span>
                <span className="text-xs text-gray-500">37</span>
              </div>
              <div className="flex flex-col items-center gap-2 group shrink-0 cursor-pointer">
                <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-transparent group-hover:border-primary transition p-1">
                  <img
                    alt="Portrait of producer"
                    className="w-full h-full object-cover rounded-full"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9B6Lye_IICXLNB3sfFC-xxt1W3GNZPfEM1nirh0iWmzfv4AEzIoX_tkSvZHiWOwXSWJv4kjioL2OO6rpW4U9waKaog_jcf0jdXh5eMIsTTYid8mrcV37Ivls3YAfkcUJVurz4pRqI6Kl1n4U2tFm1Y7TDueKWevFvJq8BSlxfIh9gL1iT-ke1rmKO36_8YEen06TiGEzsHTxmMJGKmWmRy_q9XdQxx0Dh69RJArIf0B-yEGZ1y3_3Yp2OQ0w4gPTbsasZ4z49eRg"
                  />
                </div>
                <span className="font-bold text-sm text-gray-900 dark:text-gray-200 group-hover:text-primary transition text-center">
                  Kevin Kline
                </span>
                <span className="text-xs text-gray-500">76</span>
              </div>
              <div className="flex flex-col items-center gap-2 group shrink-0 cursor-pointer">
                <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-transparent group-hover:border-primary transition p-1">
                  <img
                    alt="Portrait of actress"
                    className="w-full h-full object-cover rounded-full"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWmF4syodkigWCaam0Q-udM8C2YgbcBgjhwLR5sa1kzoiAMyyfc4Z-DBeHj3PrkiIFi43nRVOIgqAFeSBXnjOKwGVIjG-t9uY5Lb9cqvTFBdWdLySjimeMHHCC0iXUgvyKrgPzILQwIshgLoU8i0Ik06Xz9VZO590rJPsJt4AhWomT8T_-eDcFmRZd5JQIK9ZVpNgfUx6O09Zm_XDUUuJv1G-6DdAFiiFPmYq3RDOF6Cd8taOFOXSMsriltNadn8DFsENEEU5RZgc"
                  />
                </div>
                <span className="font-bold text-sm text-gray-900 dark:text-gray-200 group-hover:text-primary transition text-center">
                  Katie McGrath
                </span>
                <span className="text-xs text-gray-500">40</span>
              </div>
            </div>
          </section>
        </div>
      </main>
      {/* Footer */}
      <footer className="bg-surface-light dark:bg-[#151515] border-t border-[#e5e5e5] dark:border-[#333333] py-10 mt-auto">
        <div className="max-w-[960px] mx-auto px-4 flex flex-col items-center gap-6">
          <button
            onClick={handleProfileClick}
            className="bg-primary hover:bg-red-600 text-white font-bold py-2 px-6 rounded text-sm transition"
          >
            Sign in for more access
          </button>
          <div className="flex flex-wrap justify-center gap-6 text-sm font-bold text-gray-700 dark:text-gray-200">
            <a className="hover:underline hover:text-primary" href="#">
              Get the MovieDB App
            </a>
            <a className="hover:underline hover:text-primary" href="#">
              Help
            </a>
            <a className="hover:underline hover:text-primary" href="#">
              Site Index
            </a>
            <a className="hover:underline hover:text-primary" href="#">
              MovieDBPro
            </a>
            <a className="hover:underline hover:text-primary" href="#">
              Box Office Mojo
            </a>
            <a className="hover:underline hover:text-primary" href="#">
              License MovieDB Data
            </a>
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400 text-center flex flex-col gap-2">
            <p>
              an <span className="font-bold">Amazon</span> company
            </p>
            <p>© 1990-2023 by MovieDB.com, Inc.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
