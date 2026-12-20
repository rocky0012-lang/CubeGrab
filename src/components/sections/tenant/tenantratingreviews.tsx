"use client";

import { useState } from "react";

interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  likes: number;
  dislikes: number;
  userReaction?: "like" | "dislike" | null;
}

const INITIAL_REVIEWS: Review[] = [
  {
    id: "1",
    author: "Brian Kamau",
    rating: 5,
    comment: "Super smooth experience! Found what I needed quickly and communication was instant.",
    date: "Dec 18, 2026",
    likes: 1140, // Displays as 1.1k
    dislikes: 12,
    userReaction: null,
  },
  {
    id: "2",
    author: "Faith Wanjiku",
    rating: 4,
    comment: "Great layout and easy to navigate. Would love a few more filter options, otherwise solid.",
    date: "Dec 15, 2026",
    likes: 1000, // Displays as 1k
    dislikes: 8,
    userReaction: null,
  },
  {
    id: "3",
    author: "Kevin Ochieng",
    rating: 5,
    comment: "Clean interface and fast responses. Definitely recommending this to friends.",
    date: "Dec 11, 2026",
    likes: 342,
    dislikes: 3,
    userReaction: null,
  },
  {
    id: "4",
    author: "Mercy Njeri",
    rating: 3,
    comment: "Works well overall, though loading took a couple seconds on mobile data.",
    date: "Dec 06, 2026",
    likes: 89,
    dislikes: 14,
    userReaction: null,
  },
  {
    id: "5",
    author: "David Mutua",
    rating: 5,
    comment: "Exactly what I was looking for. Very reliable and straightforward.",
    date: "Nov 29, 2026",
    likes: 2450, // Displays as 2.5k
    dislikes: 5,
    userReaction: null,
  },
];

// Formats counts >= 1000 as 1k, 1.1k, etc.
function formatCompactCount(count: number): string {
  if (count < 1000) return count.toString();
  const inThousands = count / 1000;
  return `${inThousands.toFixed(1).replace(/\.0$/, "")}k`;
}

function StarIcon({
  filled,
  className = "size-5",
}: {
  filled: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`${className} transition-colors duration-150 ${
        filled
          ? "text-amber-400 fill-amber-400"
          : "text-gray-300 fill-transparent dark:text-gray-600"
      }`}
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function ThumbUpIcon({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4 shrink-0"
      fill={active ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 10v12" />
      <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
    </svg>
  );
}

function ThumbDownIcon({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4 shrink-0"
      fill={active ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 14V2" />
      <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" />
    </svg>
  );
}

export function ReviewsSection({
  currentUserName = "You",
}: {
  currentUserName?: string;
}) {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [selectedRating, setSelectedRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [reviewText, setReviewText] = useState<string>("");
  const [visibleCount, setVisibleCount] = useState<number>(3);

  const activeRating = hoverRating || selectedRating;
  const hasText = reviewText.trim().length > 0;
  const visibleReviews = reviews.slice(0, visibleCount);
  const hasMoreReviews = visibleCount < reviews.length;

  // Dynamic rating distribution (5 down to 1)
  const totalReviews = reviews.length;
  const averageRating =
    totalReviews > 0
      ? (
          reviews.reduce((sum, item) => sum + item.rating, 0) / totalReviews
        ).toFixed(1)
      : "0.0";

  const ratingBreakdown = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((r) => r.rating === star).length;
    const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
    return { star, count, percentage };
  });

  const handleStarClick = (star: number) => {
    setSelectedRating(star);
    setIsModalOpen(true);
  };

  const handleDone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRating || !hasText) return;

    const newReview: Review = {
      id: Date.now().toString(),
      author: currentUserName,
      rating: selectedRating,
      comment: reviewText.trim(),
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      likes: 0,
      dislikes: 0,
      userReaction: null,
    };

    setReviews((prev) => [newReview, ...prev]);
    setReviewText("");
    setSelectedRating(0);
    setHoverRating(0);
    setIsModalOpen(false);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setHoverRating(0);
  };

  const handleReaction = (reviewId: string, type: "like" | "dislike") => {
    setReviews((prev) =>
      prev.map((review) => {
        if (review.id !== reviewId) return review;

        const current = review.userReaction;
        let likes = review.likes;
        let dislikes = review.dislikes;
        let nextReaction: "like" | "dislike" | null = type;

        if (current === type) {
          nextReaction = null;
          if (type === "like") likes = Math.max(0, likes - 1);
          if (type === "dislike") dislikes = Math.max(0, dislikes - 1);
        } else {
          if (current === "like") likes = Math.max(0, likes - 1);
          if (current === "dislike") dislikes = Math.max(0, dislikes - 1);

          if (type === "like") likes += 1;
          if (type === "dislike") dislikes += 1;
        }

        return {
          ...review,
          likes,
          dislikes,
          userReaction: nextReaction,
        };
      })
    );
  };

  return (
    <div className="w-full max-w-2xl space-y-6">
      {/* 1. Top Card: Interactive Star Picker (Left) + 5-1 Progress Breakdown (Right) */}
      <div className="flex flex-col justify-between gap-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center dark:border-gray-800 dark:bg-gray-950">
        {/* Left: Interactive Yellow Star Picker */}
        <div className="flex flex-col items-start">
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">
            Rate this experience
          </h3>
          <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
            Tap a star to write a review
          </p>

          <div
            role="radiogroup"
            aria-label="Rate your experience"
            onMouseLeave={() => setHoverRating(0)}
            className="mt-4 flex items-center gap-1.5"
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                role="radio"
                aria-checked={selectedRating === star}
                aria-label={`${star} ${star === 1 ? "star" : "stars"}`}
                onClick={() => handleStarClick(star)}
                onMouseEnter={() => setHoverRating(star)}
                className="rounded-full p-1 transition-transform duration-150 hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
              >
                <StarIcon filled={star <= activeRating} className="size-8" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: 5-to-1 Columned Progress Indicators */}
        <div className="flex w-full flex-col gap-1.5 sm:max-w-xs">
          <div className="mb-1 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              {averageRating}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {formatCompactCount(totalReviews)}{" "}
              {totalReviews === 1 ? "review" : "reviews"}
            </span>
          </div>

          {ratingBreakdown.map(({ star, percentage }) => (
            <div key={star} className="flex items-center gap-2.5">
              <span className="w-3 text-xs font-medium text-gray-600 dark:text-gray-400">
                {star}
              </span>

              <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                <div
                  className="h-full rounded-full bg-amber-400 transition-all duration-300 ease-out"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Review Popup Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <form
            onSubmit={handleDone}
            className="w-full max-w-md rounded-2xl border border-gray-200 bg-white/20 p-6 shadow-xl dark:border-gray-800 dark:bg-black/20"
          >
            <div className="flex items-center justify-between">
              <h4
                id="review-modal-title"
                className="text-lg font-semibold text-gray-900 dark:text-white"
              >
                Write a review
              </h4>
              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Close modal"
                className="rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-200 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Adjustable Yellow Stars inside Popup */}
            <div className="mt-4 flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  aria-label={`${star} ${star === 1 ? "star" : "stars"}`}
                  onClick={() => setSelectedRating(star)}
                  className="p-0.5 transition-transform hover:scale-110 cursor-pointer"
                >
                  <StarIcon
                    filled={star <= selectedRating}
                    className="size-7"
                  />
                </button>
              ))}
            </div>

            {/* Review Textarea */}
            <div className="mt-4">
              <textarea
                rows={4}
                autoFocus
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Share details of your experience..."
                className="w-full resize-none rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
              />
            </div>

            {/* Popup Actions */}
            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleCloseModal}
                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!hasText}
                className={`rounded-lg px-5 py-2 text-sm font-semibold text-white transition-all ${
                  hasText
                    ? "bg-blue-600 hover:bg-blue-500 cursor-pointer shadow-sm"
                    : "bg-blue-950/80 text-white/50 cursor-not-allowed dark:bg-blue-950"
                }`}
              >
                Done
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 3. Reviews List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
            Ratings & reviews ({formatCompactCount(reviews.length)})
          </h4>
        </div>

        <div className="divide-y divide-gray-100 rounded-xl border border-gray-200 bg-white dark:divide-gray-800 dark:border-gray-800 dark:bg-gray-950">
          {visibleReviews.map((review) => {
            const isLiked = review.userReaction === "like";
            const isDisliked = review.userReaction === "dislike";

            return (
              <div
                key={review.id}
                className="flex items-start gap-4 p-4 transition-colors"
              >
                {/* Left Column: Responsive Yellow Stars */}
                <div
                  className="flex shrink-0 flex-col items-center pt-0.5 sm:items-start"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {/* Small Screens (< 640px): One Large Star + Rating Digit Below */}
                  <div className="flex flex-col items-center sm:hidden">
                    <StarIcon filled={true} className="size-8" />
                    <span className="mt-0.5 text-xs font-semibold text-gray-700 dark:text-gray-300">
                      {review.rating}
                    </span>
                  </div>

                  {/* Larger Screens (>= 640px): 5-Star Row + Decimal Below */}
                  <div className="hidden flex-col items-start gap-1 sm:flex">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <StarIcon
                          key={star}
                          filled={star <= review.rating}
                          className="size-8"
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-medium text-gray-400">
                      {review.rating}.0
                    </span>
                  </div>
                </div>

                {/* Right Column: Author, Date, Comment & Like/Dislike Counters */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-semibold text-gray-900 dark:text-white">
                      {review.author}
                    </p>
                    <span className="shrink-0 text-xs text-gray-400">
                      {review.date}
                    </span>
                  </div>

                  <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                    {review.comment}
                  </p>

                  {/* Reaction Bar: Thumbs Up & Thumbs Down with User Counts */}
                  <div className="mt-2 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleReaction(review.id, "like")}
                      aria-pressed={isLiked}
                      aria-label={`Like review (${review.likes} likes)`}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                        isLiked
                          ? "bg-black/10 text-black dark:text-white"
                          : " hover:bg-gray-100 hover:text-gray-900 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
                      }`}
                    >
                      <ThumbUpIcon active={isLiked} />
                      <span className="tabular-nums font-semibold">
                        {formatCompactCount(review.likes)}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleReaction(review.id, "dislike")}
                      aria-pressed={isDisliked}
                      aria-label={`Dislike review (${review.dislikes} dislikes)`}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                        isDisliked
                          ? "bg-black/10 text-black  dark:text-white"
                          : "bg-transparent text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
                      }`}
                    >
                      <ThumbDownIcon active={isDisliked} />
                      <span className="tabular-nums font-semibold">
                        {formatCompactCount(review.dislikes)}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {/* "See more" Button */}
            {hasMoreReviews && (
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 3)}
                  className="rounded-lg border border-gray-200 bg-white px-5 py-2 text-sm font-medium text-blue-600 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:text-blue-400 dark:hover:bg-gray-800 cursor-pointer"
                >
                  See more ({formatCompactCount(reviews.length - visibleCount)} remaining)
                </button>
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
