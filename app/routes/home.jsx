import { Link } from "react-router";
import { motion } from "framer-motion";
import MealCard from "../components/item";
import Reviews from "../components/review";

// Premium Custom Easing Curve (Smooth Ease-Out)
const fadeInUp = (delay) => ({
  hidden: { y: 40, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
});

export function meta() {
  return [
    { title: "Collins Delicacies | Fine Dining" },
    { name: "description", content: "Crafted with passion. Served with love." },
  ];
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900 dark:bg-[#0c0a09] dark:text-stone-100 transition-colors duration-500">
      {/* Premium Floating Glassmorphic Navbar */}
      <header className="sticky top-0  backdrop-blur-md bg-[#faf9f6]/70 dark:bg-[#0c0a09]/70 border-b border-stone-200/50 dark:border-stone-800/50">
        <nav className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex space-x-12 items-center">
            <Link
              to="/"
              className="font-serif font-black text-2xl tracking-tight text-stone-900 dark:text-stone-50"
            >
              collins
              <span className="text-amber-600 font-normal italic">.</span>
            </Link>
            <div className="hidden md:flex space-x-8 text-xs font-semibold tracking-widest uppercase opacity-80">
              <Link
                to="/"
                className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
              >
                Home
              </Link>
              <Link
                to="/menu"
                className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
              >
                Menu
              </Link>
              <Link
                to="/services"
                className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
              >
                Services
              </Link>
              <Link
                to="/offers"
                className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
              >
                Offers
              </Link>
            </div>
          </div>

          <div>
            <Link
              to="/contact"
              className="border border-stone-900 dark:border-stone-100 hover:bg-stone-900 hover:text-white dark:hover:bg-stone-100 dark:hover:text-stone-950 px-5 py-2.5 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300"
            >
              Reserve Table
            </Link>
          </div>
        </nav>
      </header>
      <main className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-4">
        {/* Elegant Minimalist Hero Section */}
        <section className="py-24 text-center max-w-3xl mx-auto">
          <motion.p
            variants={fadeInUp(0.1)}
            initial="hidden"
            animate="visible"
            className="text-xs tracking-[0.3em] text-amber-600 dark:text-amber-400 font-semibold uppercase mb-4"
          >
            Est. 2024 • Haute Cuisine
          </motion.p>

          <motion.h1
            variants={fadeInUp(0.2)}
            initial="hidden"
            animate="visible"
            className="text-5xl md:text-6xl font-normal font-serif text-stone-900 dark:text-stone-50 tracking-tight leading-[1.15]"
          >
            Dive into culinary{" "}
            <span className="italic font-light text-stone-500">artistry</span>{" "}
            at Collins.
          </motion.h1>

          <motion.p
            variants={fadeInUp(0.3)}
            initial="hidden"
            animate="visible"
            className="mt-6 text-base text-stone-500 dark:text-stone-400 font-light max-w-lg mx-auto tracking-wide leading-relaxed"
          >
            Every dish is written with local heritage, crafted with dynamic
            passion, and curated elegantly for your palate.
          </motion.p>
        </section>

        {/* Section Divider/Header */}
        <div className="flex flex-col items-center mb-12">
          <h2 className="text-2xl md:text-3xl font-serif font-medium tracking-tight text-center">
            The Signature Collection
          </h2>
          <div className="w-12 h-[2px] bg-amber-600/60 mt-3" />
        </div>

        {/* Spaced Responsive Grid Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-3 w-full pb-12">
          {allMeals.map((meal) => (
            <MealCard
              key={meal.id}
              name={meal.name}
              details="Hand-selected fresh local ingredients cooked to precision."
              price={meal.price}
              imageSrc={meal.img}
              onAddToCart={() => alert(`Added ${meal.name} to cart!`)}
            />
          ))}
        </div>

        {/* High-end Minimalist Call-To-Action Button */}
        <div className="mt-16 text-center border-t border-stone-200/60 dark:border-stone-800/60 pt-12 mb-20">
          <Link
            to="/menu"
            className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-stone-900 text-stone-50 hover:bg-amber-600 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-amber-500 transition-all duration-300 font-semibold text-xs tracking-widest uppercase shadow-lg shadow-stone-950/10"
          >
            View Full Menu
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </svg>
          </Link>
        </div>
      </main>
      {/* review area *
       1. Use inline styles for the background image path. 2.
      'bg-[length:350px]' controls the size of the corner meal artwork. 3.
      'bg-right-top bg-no-repeat' anchors it flawlessly.  */}
      <div className="relative pt-4">
        {/* Decorative corner brackets like image_e94003.png style */}
        <div className="absolute top-2 left-40 w-9 h-9 border-t border-l border-amber-600 rounded-tl-lg" />
        <div className="absolute bottom-[-10px] right-40 w-10 h-10 border-b border-r border-amber-600 rounded-br-lg" />

        <h3 className="text-3xl font-serif font-bold tracking-tight text-center ">
          What They{" "}
          <span className="text-blue-600 italic font-extrabold">Say?</span>
        </h3>
      </div>
      <section
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80')`,
        }}
        className="my-16 px-6 sm:px-12 py-12 max-w-7xl mx-auto rounded-3xl relative rounded-full
                bg-right-top bg-no-repeat bg-[length:350px]  lg:bg-repeat
                 /* Gradient masks protect light and dark mode text readability */
                "
      >
        {/* Title Section */}
        <div className="flex flex-col items-center mb-12 relative z-10">
          <div className="w-12 h-[2px] bg-amber-600/60 mt-3" />
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center relative z-10">
          {customerReviews.map((review) => (
            <Reviews
              key={review.id}
              userName={review.userName}
              userRole={review.userRole}
              rating={review.rating}
              reviewText={review.reviewText}
            />
          ))}
        </div>
      </section>

      {/* Meet Chef Section */}
      <section className="my-20 max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-[#f5f4f0] dark:bg-[#12100e] rounded-[2.5rem] p-8 md:p-12 overflow-hidden shadow-sm">
          {/* Left Side: 50% Image Container */}
          <div className="relative w-full h-[350px] md:h-[450px] rounded-2xl overflow-hidden shadow-lg group">
            <img
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80" // High-fidelity culinary chef portrait
              alt="Our Master Chef"
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            {/* Subtle overlay accent */}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/20 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Right Side: 50% Text & Actions Content */}
          <div className="flex flex-col items-start space-y-6">
            <div className="flex flex-col">
              <span className="text-xs tracking-[0.3em] text-amber-600 dark:text-amber-400 font-semibold uppercase mb-2">
                Culinary Mastermind
              </span>
              <h3 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-stone-900 dark:text-stone-50">
                Meet Chef{" "}
                <span className="text-orange-600 italic">Collins</span>
              </h3>
              <div className="w-12 h-[2px] bg-amber-600/60 mt-3" />
            </div>

            <p className="text-sm md:text-base font-light leading-relaxed text-stone-600 dark:text-stone-300 tracking-wide">
              With over a decade of redefining fine dining, Chef Collins
              orchestrates our kitchen with an unyielding commitment to premium
              local heritage and modern gastronomy. Every dish tells an
              authentic story—crafted meticulously with dynamic passion,
              artfully curated textures, and served explicitly to elevate your
              palate.
            </p>

            {/* Premium Framed Button */}
            <div className="relative pt-4">
              {/* Decorative corner brackets like image_e94003.png style */}
              <div className="absolute top-2 left-0 w-3 h-3 border-t border-l border-amber-600 rounded-tl-xs" />
              <div className="absolute bottom-[-2px] right-0 w-3 h-3 border-b border-r border-amber-600 rounded-br-xs" />

              <button className="px-6 py-2.5 text-xs font-semibold tracking-widest uppercase text-stone-900 dark:text-stone-100 hover:text-amber-600 dark:hover:text-amber-400 transition-colors duration-300">
                View Our Story
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Copyright Section */}
      <footer className="mt-20 border-t border-stone-200/60 dark:border-stone-800/60 py-8 text-center">
        <p className="text-xs font-light tracking-widest uppercase text-stone-400 dark:text-stone-500">
          © {new Date().getFullYear()} All rights reserved : Made by Collins
        </p>
      </footer>
    </div>
  );
}

const allMeals = [
  {
    id: 1,
    name: "Spicy Chicken Salad",
    price: 1200,
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500",
  },
  {
    id: 2,
    name: "Gourmet Beef Burger",
    price: 1500,
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
  },
  {
    id: 3,
    name: "Avocado Toast Extra",
    price: 900,
    img: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=500",
  },
  {
    id: 4,
    name: "Pasta Primavera",
    price: 1100,
    img: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500",
  },
  {
    id: 5,
    name: "Classic Waffles",
    price: 850,
    img: "https://images.unsplash.com/photo-1520201163981-8cc95007dd2a?w=500",
  },
  {
    id: 6,
    name: "Salmon Steak",
    price: 2200,
    img: "data:image/jpeg;base64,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",
  },
];
const customerReviews = [
  {
    id: 1,
    userName: "Amani Kweli",
    userRole: "Local Food Critic",
    rating: 5,
    reviewText:
      "The Salmon Steak at Collins Delicacies is cooked to absolute perfection. Crispy edge skin with a super tender layout inside.",
  },
  {
    id: 2,
    userName: "Liam Mwangi",
    userRole: "Verified Diner",
    rating: 5,
    reviewText:
      "Incredible ambiance and top-tier service. The Gourmet Beef Burger blew me away—perfectly juicy and full of rich flavor.",
  },
  {
    id: 3,
    userName: "Sophia Zawadi",
    userRole: "Pastry Enthusiast",
    rating: 4,
    reviewText:
      "The Classic Waffles are dangerously addictive! Light, fluffy, and beautifully paired with fresh berries. Highly recommend.",
  },
  {
    id: 4,
    userName: "Ethan Omwamba",
    userRole: "Regular Guest",
    rating: 5,
    reviewText:
      "A masterclass in culinary artistry. Every single plate feels intentionally curated. Easily my favorite spot in the city.",
  },
];
