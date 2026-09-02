import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt } from "react-icons/fa";
import "./Hero.css";
import ganesha from "../asset/ganesha (1).png";
import BotanicalFrame from "./BotanicalFrame";

export default function Hero() {
  const snowflakes = useMemo(
    () =>
      Array.from({ length: 30 }).map((_, i) => ({
        left: (i * 19) % 100,
        delay: (i * 0.3) % 7,
        duration: 7 + ((i * 2) % 7),
        size: 3 + (i % 4),
      })),
    []
  );

  return (
    <section className="invitation-container relative min-h-screen w-full flex items-center justify-center py-4 px-2 overflow-y-auto">
      {/* Traditional Indian Botanical Floral Border */}
      <BotanicalFrame />

      {/* Snowflakes background */}
      <div className="snow-container" aria-hidden="true">
        {snowflakes.map((snow, i) => (
          <span
            key={i}
            className="snowflake"
            style={{
              left: `${snow.left}%`,
              animationDelay: `${snow.delay}s`,
              animationDuration: `${snow.duration}s`,
              fontSize: `${snow.size * 4}px`,
            }}
          >
            ❄
          </span>
        ))}
      </div>

      {/* Arched Card */}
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
          className="alex-brush text-5xl md:text-7xl font-semi-bold mb-6 leading-[1.12] pb-2 bg-clip-text text-transparent bg-gradient-to-r from-white via-rose-200 to-amber-100"
        >
          Mithila Sudheera Singireddy
        </motion.h1>
        <motion.h1
          className="alex-brush text-3xl md:text-7xl font-bold mb-6 leading-[1.12] pb-2 bg-clip-text text-transparent bg-gradient-to-r from-white via-rose-200 to-amber-100"
        >
          &
        </motion.h1>
        <motion.h1
          className="alex-brush text-5xl md:text-7xl font-semi-bold mb-6 leading-[1.12] pb-2 bg-clip-text text-transparent bg-gradient-to-r from-white via-rose-200 to-amber-100"
        >
          Kapardi Roopireddy
        </motion.h1>

         <motion.h2
          className="text-xl md:text-3xl font-medium mb-6 text-rose-50"
        >
          "From a summer love story 9 years ago to forever this winter"
        </motion.h2>

       
          



        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
        >

                <div className="w-20 h-px bg-amber-600/30 mx-auto my-3" />

                <p className="gold-section-header text-sm sm:text-base font-serif italic text-amber-900 tracking-wide my-2">
                  Kindly join us in celebrating our wedding
                </p>
              </motion.div>

              {/* 3. Names of the Bride and Groom (Mithila Sudheera & Kapardi in italics) */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.7 }}
                className="my-4 space-y-2"
              >
                {/* Bride Name */}
                <div>
                  <h1 className="couple-name-text text-3xl sm:text-4xl font-bold tracking-wide italic">
                    Mithila Sudheera
                  </h1>
                  <p className="parents-detail-text">
                    D/O SRI RAMA SUBBA REDDY SINGIREDDY & SMT KIRANMAI BETHI
                  </p>
                </div>

                {/* Romantic Calligraphy Ampersand */}
                <div className="ampersand-text my-1">&</div>

                {/* Groom Name */}
                <div>
                  <h1 className="couple-name-text text-3xl sm:text-4xl font-bold tracking-wide italic">
                    Kapardi
                  </h1>
                  <p className="parents-detail-text">
                    S/O SRI ROOPIREDDY VENKATA JAGADEESHWARA REDDY & SMT SUDHA SHYAMAPANTH
                  </p>
                </div>
              </motion.div>

              {/* Decorative Divider Line */}
              <div className="w-24 h-px bg-amber-600/35 mx-auto my-4" />

              {/* 4. Date of the Wedding (Strictly Single Line) */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="my-4 flex items-center justify-center"
              >
                <p className="single-line-date">
                  NOVEMBER 26, 2026 &nbsp;•&nbsp; Muthurtam 10:01 AM
                </p>
              </motion.div>

              {/* Decorative Divider */}
              <div className="w-16 h-px bg-amber-600/30 mx-auto my-3" />

              {/* 5. Venue Details */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="my-3 space-y-1"
              >
                <p className="venue-name text-sm sm:text-base font-semibold">
                  SRI VENKATESWARA SWAMI (BALAJI) TEMPLE
                </p>
                <p className="text-xs sm:text-sm text-amber-950/80 font-serif">
                  1145 Sullivan Rd, Aurora, IL 60506
                </p>
                <a
                  href="https://www.google.com/maps/dir//Sri+Venkateswara+Swami+(Balaji)+Temple,+1145+Sullivan+Rd,+Aurora,+IL+60506"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-2 text-xs font-semibold text-rose-900 hover:text-amber-800 underline decoration-amber-600/40 transition-colors"
                >
                  <FaMapMarkerAlt className="text-rose-800 text-xs" />
                  View Map & Directions
                </a>
              </motion.div>

              {/* 6. Romantic Calligraphy Lunch to follow */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="mt-5 pt-2 border-t border-amber-600/25"
              >
                <p className="lunch-follow-text text-2xl sm:text-3xl">
                  Lunch to follow
                </p>
              </motion.div>

            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}