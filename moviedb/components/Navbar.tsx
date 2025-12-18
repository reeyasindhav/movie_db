"use client";

import React, { useState, useRef, useEffect, use } from "react";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const handleLogout = async () => {
    try {
      await fetch("http://localhost:8000/auth/logout", {
        method: "POST",
        credentials: "include",
      });
    } finally {
      setOpen(false);
      router.push("/");
    }
  };
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e7d0d1] dark:border-[#3a2020] bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo & Branding */}
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <div className="text-primary">
              <span className="material-symbols-outlined !text-3xl">
                movie_filter
              </span>
            </div>
            <h1 className="text-xl font-bold tracking-tight hidden sm:block">
              MovieDB
            </h1>
          </button>
          {/* Search Bar */}
          <div className="flex-1 max-w-lg mx-4">
            <label className="relative flex w-full items-center">
              <div className="absolute left-3 text-[#994d51] dark:text-[#ea2a33]">
                <span className="material-symbols-outlined">search</span>
              </div>
              <input
                className="w-full h-10 pl-10 pr-4 rounded-lg border-none bg-[#f3e7e8] dark:bg-[#2a1515] text-sm focus:ring-2 focus:ring-primary placeholder:text-[#994d51]/70 dark:placeholder:text-[#ea2a33]/50 transition-all outline-none"
                placeholder="Search movies, TV, celebs..."
                type="text"
              />
            </label>
          </div>
          {/* Right Nav */}
          <div className="flex items-center gap-4 sm:gap-6 text-sm font-medium">
            <nav className="hidden md:flex items-center gap-6 text-[#1b0e0e]/80 dark:text-[#fcf8f8]/80">
              <button
                onClick={() => router.push("/")}
                className="hover:text-primary transition-colors font-bold"
              >
                Home
              </button>
              <a className="hover:text-primary transition-colors" href="#">
                Movies
              </a>
              <a className="hover:text-primary transition-colors" href="#">
                TV Shows
              </a>
              <a className="hover:text-primary transition-colors" href="#">
                Celebs
              </a>
              <a
                className="hover:text-primary transition-colors text-primary font-bold"
                href="#"
              >
                Watchlist
              </a>
            </nav>
            <div className="flex items-center gap-3 pl-3 border-l border-[#e7d0d1] dark:border-[#3a2020]">
              <button className="relative p-1 hover:text-primary transition-colors">
                <span className="material-symbols-outlined">notifications</span>
                <span className="absolute top-1 right-1 size-2 rounded-full bg-primary border-2 border-white dark:border-[#1a0b0b]"></span>
              </button>
              {/* user -icon */}
              <div ref={menuRef} className="relative">
                {/* User Icon */}
                <button
                  onClick={() => setOpen((prev) => !prev)}
                  className="size-9 rounded-full bg-cover bg-center border-2 border-[#f3e7e8] dark:border-[#3a2020] cursor-pointer"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA2hRPUrkV7FQGjZcs03Nlp8JQGSOkb8u6FIzXt7KxIfWYePjHRVi2HDS6YJCHdHTpWeSTgSfhHSSGV70A25BM3ca2iUfWZ6jBz3_yYuc2ZevUlmnw6Kqvi5eIzNghYkrYsov6-yQmdgOHNlPhha-UiNj78m-__BQsjecWeGjAvDcKKkPBbxny9rNzq9tM7hbzIZEAL3u-3JGGzQPYllQMtH5so4Xo1Hg8i9qB2yPC9LTVR7phpxjg399kt5yjLU0AUexVLzcN75Uw')",
                  }}
                />

                {/* Dropdown */}
                {open && (
                  <div className="absolute right-0 mt-3 w-40 rounded-xl bg-[#2a1515] border border-white/10 shadow-xl z-50">
                    <button
                      onClick={handleLogout}
                      className="w-full px-4 py-3 text-sm font-semibold text-white hover:bg-white/10 rounded-xl text-left"
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
