export default function MealCard({
  imageSrc,
  name,
  details,
  price,
  onAddToCart,
}) {
  return (
    <div className="max-w-sm overflow-hidden rounded-xl border border-gray-100 bg-white shadow-md shadow-amber-100/50 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900 dark:shadow-none">
      {/* Meal Image */}
      <div className="relative h-48 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
        <img
          src={
            imageSrc ||
            "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60"
          }
          alt={name || "Meal Image"}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Card Content Wrapper */}
      <div className="p-5">
        {/* Meal Name */}
        <h4 className="text-xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
          {name}
        </h4>

        {/* Small Details */}
        <p className="mt-2 text-sm text-gray-500 line-clamp-2 dark:text-gray-400">
          {details}
        </p>

        {/* Bottom Row: Price & Action */}
        <div className="mt-5 flex items-center justify-between">
          {/* Price in KES */}
          <span className="text-lg lg:text-base font-extrabold text-amber-600 dark:text-amber-400">
            {/* Format numbers nicely, e.g., 1200 becomes KES 1,200 */}
            KES {price ? price.toLocaleString() : "0"}
          </span>

          {/* Add to Cart Button */}
          <button
            onClick={onAddToCart}
            className="flex items-center gap-2 rounded-lg bg-amber-500 px-4 lg:px-2 py-2.5  lg:py-2 text-sm font-semibold text-white transition-colors hover:bg-amber-600 active:bg-amber-700 dark:bg-amber-600 dark:hover:bg-amber-500"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
              />
            </svg>
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
