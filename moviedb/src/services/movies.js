const API_BASE = "http://localhost:8000";

export async function getPopularMovies() {
  const res = await fetch(`${API_BASE}/movies/popular`, {
    method: "GET",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch popular movies");
  }

  return res.json();
}
