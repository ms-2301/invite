import { motion } from "framer-motion";
import { FaEnvelope } from "react-icons/fa";
import { HiArrowDown } from "react-icons/hi";
import { useMemo } from "react";
import "./Hero.css";

export default function Hero() {

  const snowflakes = useMemo(
    () =>
      Array.from({ length: 35 }).map((_, i) => ({
        left: (i * 17) % 100,
        delay: (i * 0.35) % 8,
        duration: 8 + ((i * 2) % 8),
        size: 3 + (i % 5),
      })),
    []
  );

  return (
    <section className="flex flex-col items-center justify-center min-h-screen text-center px-6 py-12 relative overflow-hidden pb-8">

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-900/35 via-amber-200/10 " />

      {/* Glow Background */}
      <div className="glow-bg" aria-hidden="true"></div>


      {/* Snow */}
      <div className="snow-container" aria-hidden="true">
        {snowflakes.map((snow, i) => (
          <span
            key={i}
            className="snowflake"
            style={{
              left: `${snow.left}%`,
              animationDelay: `${snow.delay}s`,
              animationDuration: `${snow.duration}s`,
              fontSize: `${snow.size * 5}px`,
            }}
          >
            ❄
          </span>
        ))}
      </div>



      <motion.div
        className="relative z-10 max-w-4xl"
        initial={{ y: 20 }}
        animate={{ y: 0 }}
        transition={{ duration: 1.0 }}
      >

        <motion.p
          className="text-rose-200 text-lg md:text-xl mb-4 font-medium"
        >
          You are invited to celebrate
        </motion.p>


        <motion.h1
          className="text-5xl md:text-7xl font-bold mb-6 leading-[1.12] pb-2 bg-clip-text text-transparent bg-gradient-to-r from-white via-rose-200 to-amber-100"
        >
          Mithila and Kapardi
        </motion.h1>


        <motion.h2
          className="text-2xl md:text-4xl font-bold mb-6 text-rose-50"
        >
          From a summer love story 9 years ago to forever this winter
        </motion.h2>


        <motion.h3
          className="text-xl md:text-3xl font-bold mb-6 text-rose-50"
        >
          Join us for our wedding celebration on 26th November 2026.
        </motion.h3>



        <motion.p
          className="text-lg md:text-xl text-rose-100/90 max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          With love, laughter, and boundless joy, we invite you to witness the start of our new journey.
          A morning steeped in traditions filled with music, laughter, and the warmth of family and friends.
        </motion.p>



        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
        >

          <motion.a
            href="#contact"
            className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 rounded-lg font-medium transition-all shadow-lg shadow-rose-500/40 hover:shadow-xl hover:shadow-rose-500/50"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            RSVP Now
          </motion.a>



          <motion.a
            href="#about"
            className="border-2 border-rose-200/70 hover:border-amber-200 text-white px-8 py-3 rounded-lg font-medium transition-all hover:bg-white/10"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            See the Details
          </motion.a>

        </motion.div>




        <motion.div
          className="flex justify-center gap-6 text-2xl"
        >

          <motion.a
            href="mailto:mithila12320@gmail.com"
            className="text-rose-100 hover:text-amber-200 transition-colors"
            whileHover={{ scale: 1.18, y: -3 }}
            aria-label="Email"
          >
            <FaEnvelope />
          </motion.a>

        </motion.div>



        <motion.p
          className="text-rose-100/70 text-sm md:text-base mt-8"
        >
          10:01 AM Ceremony • SVS Balaji Temple • Aurora • Illinois
        </motion.p>


      </motion.div>



      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
        animate={{
          y: [0, 10, 0]
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity
        }}
      >

        <a
          href="#about"
          className="text-rose-100 hover:text-amber-200 transition-colors"
          aria-label="Scroll to About"
        >
          <HiArrowDown className="text-3xl" />
        </a>

      </motion.div>


    </section>
  );
}