import React from "react";

export default function Reviews({
  avatarSrc,
  userName,
  userRole,
  rating = 5,
  reviewText,
}) {
  return (
    <main className="max-w-md rounded-2xl border border-stone-200/60 bg-white p-6 shadow-sm dark:border-stone-800/60 dark:bg-stone-900 flex flex-col justify-between">
      {/* Top Section: User Avatar & Profile Info */}
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-stone-100 dark:bg-stone-800 border border-stone-200/50 dark:border-stone-700/50">
          <img
            src={
              avatarSrc ||
              "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
            } // Premium default avatar placeholder
            alt={userName || "Customer Profile"}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col">
          <span className="text-sm font-bold text-stone-900 dark:text-stone-50">
            {userName || "Anonymous Customer"}
          </span>
          <span className="text-xs text-stone-400 dark:text-stone-500 font-light">
            {userRole || "Verified Diner"}
          </span>
        </div>
      </div>

      {/* Stars Region */}
      <div className="mt-4 flex items-center gap-1 text-amber-500 dark:text-amber-400">
        {Array.from({ length: 5 }).map((_, index) => (
          <svg
            key={index}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={index < rating ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth={2}
            className="h-4 w-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M11.48 3.499c.151-.326.621-.326.772 0l2.033 4.119 4.545.66c.361.053.505.498.243.754l-3.29 3.204.777 4.526c.062.362-.319.638-.642.467L12 15.347l-4.037 2.122c-.323.17-.704-.105-.642-.467l.777-4.526-3.29-3.204c-.261-.256-.118-.701.242-.754l4.545-.66 2.033-4.12Z"
            />
          </svg>
        ))}
      </div>

      {/* Brief Text / Recommendation */}
      <p className="mt-3 text-sm font-light leading-relaxed text-stone-600 dark:text-stone-300">
        {reviewText ||
          "Absolutely incredible flavors and immaculate hospitality. The ambiance pairs perfectly with the signature selections."}
      </p>
    </main>
  );
}
