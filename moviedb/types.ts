export interface Movie {
  id: string;
  title: string;
  year: number;
  rating: number;
  imageUrl: string;
}

export interface Review {
  id: string;
  movieTitle: string;
  rating: number; // Out of 10
  timeAgo: string;
  text: string;
  imageUrl: string;
}

export interface UserStats {
  ratings: number;
  reviews: number;
  lists: number;
  badges: number;
}
