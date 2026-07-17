import { motion } from "framer-motion";
import { Link } from "react-router";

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
    { title: "Menu | Collins Delicacies" },
    {
      name: "description",
      content: "Our full menu is being crafted with care — check back soon.",
    },
  ];
}

export default function Menu() {
  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900 dark:bg-[#0c0a09] dark:text-stone-100 transition-colors duration-500 flex items-center justify-center px-6">
      <div className="max-w-lg mx-auto text-center">
        <motion.p
          variants={fadeInUp(0.1)}
          initial="hidden"
          animate="visible"
          className="text-xs tracking-[0.3em] text-amber-600 dark:text-amber-400 font-semibold uppercase mb-4"
        >
          Something Delicious Is Brewing
        </motion.p>

        <motion.h1
          variants={fadeInUp(0.2)}
          initial="hidden"
          animate="visible"
          className="text-4xl md:text-5xl font-normal font-serif text-stone-900 dark:text-stone-50 tracking-tight leading-[1.15] mb-6"
        >
          Our Page is{" "}
          <span className="italic font-light text-stone-500">
            Coming Soon 😊
          </span>
        </motion.h1>

        <motion.p
          variants={fadeInUp(0.35)}
          initial="hidden"
          animate="visible"
          className="text-base text-stone-500 dark:text-stone-400 font-light tracking-wide leading-relaxed mb-10"
        >
          We're carefully plating every detail to bring you an unforgettable
          selection. Thank you for your patience — good things are worth the
          wait.
        </motion.p>

        <motion.div variants={fadeInUp(0.5)} initial="hidden" animate="visible">
          <Link
            to="/"
            className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-stone-900 text-stone-50 hover:bg-amber-600 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-amber-500 transition-all duration-300 font-semibold text-xs tracking-widest uppercase shadow-lg shadow-stone-950/10"
          >
            Back to Home
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="w-3.5 h-3.5 transform group-hover:-translate-x-1 transition-transform rotate-180"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </svg>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
