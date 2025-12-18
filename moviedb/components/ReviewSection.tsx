import React from "react";
import { Review } from "../types";

interface ReviewSectionProps {
  reviews: Review[];
}

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  const stars = [];
  const fullStars = Math.floor(rating / 2);
  const halfStar = rating % 2 !== 0;

  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      stars.push(
        <span key={i} className="material-symbols-outlined text-sm fill-1">
          star
        </span>
      );
    } else if (i === fullStars && halfStar) {
      stars.push(
        <span key={i} className="material-symbols-outlined text-sm">
          star_half
        </span>
      );
    } else {
      stars.push(
        <span key={i} className="material-symbols-outlined text-sm">
          star_border
        </span>
      );
    }
  }

  return <div className="flex text-yellow-500">{stars}</div>;
};

const ReviewSection: React.FC<ReviewSectionProps> = ({ reviews }) => {
  return (
    <div>
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2">
          <div className="h-6 w-1 bg-primary rounded-full"></div>
          <h3 className="text-xl font-bold">Recent Reviews</h3>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="flex gap-4 p-4 rounded-xl bg-white dark:bg-[#2a1515] border border-[#e7d0d1] dark:border-[#3a2020] shadow-sm"
          >
            <div className="w-16 h-24 flex-shrink-0 bg-gray-300 rounded overflow-hidden">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url('${review.imageUrl}')` }}
              ></div>
            </div>
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-lg">{review.movieTitle}</h4>
                  <span className="text-xs opacity-50">{review.timeAgo}</span>
                </div>
                <div className="flex items-center gap-1 my-1">
                  <StarRating rating={review.rating} />
                  <span className="text-sm font-bold ml-1">{review.rating}/10</span>
                </div>
                <p className="text-sm opacity-80 line-clamp-2">{review.text}</p>
              </div>
              <div className="flex gap-4 mt-2">
                <button className="text-xs font-semibold hover:text-primary transition-colors flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">thumb_up</span>{" "}
                  Like
                </button>
                <button className="text-xs font-semibold hover:text-primary transition-colors flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">comment</span>{" "}
                  Reply
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewSection;