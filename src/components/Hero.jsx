import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt } from "react-icons/fa";

import "./Hero.css";

import ganesha from "../asset/ganesh.png";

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
    <section className="invitation-container">

      {/* =====================================================
          BOTANICAL FRAME

          This stays behind the invitation card.

          Lotus  -> top
          Groom  -> bottom left
          Bride  -> bottom right
          ===================================================== */}
      <BotanicalFrame />


      {/* =====================================================
          SNOWFLAKES
          ===================================================== */}
      <div
        className="snow-container"
        aria-hidden="true"
      >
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


      {/* =====================================================
          INVITATION CARD

          This is an independent centered layer.
          It does NOT control the position of the
          lotus / groom / bride.
          ===================================================== */}
      <motion.div
        className="arch-card-wrapper"

        initial={{
          opacity: 0,
          scale: 0.97,
          y: 15,
        }}

        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}

        transition={{
          duration: 0.7,
          ease: "easeOut",
        }}
      >

        {/* ===================================================
            OUTER GOLD BORDER
            =================================================== */}
        <div className="arch-card-outer">

          {/* =================================================
              INNER GOLD BORDER
              ================================================= */}
          <div className="arch-card-inner-border">

            {/* ===============================================
                CREAM INVITATION CONTENT
                =============================================== */}
            <div className="arch-card-content">


              {/* =============================================
                  1. GANESHA
                  ============================================= */}
              <motion.div
                className="ganesha-wrapper"

                initial={{
                  opacity: 0,
                  y: -10,
                }}

                animate={{
                  opacity: 1,
                  y: 0,
                }}

                transition={{
                  delay: 0.2,
                  duration: 0.6,
                }}
              >
                <img
                  src={ganesha}
                  alt="Lord Ganesha"
                  className="ganesha-img"
                />
              </motion.div>


              {/* =============================================
                  2. ROMANTIC QUOTE
                  ============================================= */}
              <motion.div
                initial={{
                  opacity: 0,
                }}

                animate={{
                  opacity: 1,
                }}

                transition={{
                  delay: 0.3,
                  duration: 0.6,
                }}

                className="space-y-1 mb-3"
              >

                <p className="invitation-quote max-w-sm mx-auto">
                  "From a summer love story 9 years ago to forever this winter!"
                </p>


                <div className="w-20 h-px bg-amber-600/30 mx-auto my-2" />


                <p className="gold-section-header text-sm sm:text-base font-serif italic text-amber-900 tracking-wide my-2">
                  Kindly join us in celebrating our wedding
                </p>

              </motion.div>


              {/* =============================================
                  3. COUPLE NAMES
                  ============================================= */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: 10,
                }}

                animate={{
                  opacity: 1,
                  y: 0,
                }}

                transition={{
                  delay: 0.4,
                  duration: 0.7,
                }}

                className="my-3 space-y-1"
              >

                {/* BRIDE */}
                <div>

                  <h1 className="couple-name-text text-3xl sm:text-4xl font-bold tracking-wide italic">
                    Mithila Sudheera
                  </h1>

                  <p className="parents-detail-text">
                    D/O SRI RAMA SUBBA REDDY SINGIREDDY & SMT KIRANMAI BETHI
                  </p>

                </div>


                {/* AMPERSAND */}
                <div className="ampersand-text">
                  &
                </div>


                {/* GROOM */}
                <div>

                  <h1 className="couple-name-text text-3xl sm:text-4xl font-bold tracking-wide italic">
                    Kapardi
                  </h1>

                  <p className="parents-detail-text">
                    S/O SRI ROOPIREDDY VENKATA JAGADEESHWARA REDDY & SMT SUDHA SHYAMAPANTH
                  </p>

                </div>

              </motion.div>


              {/* =============================================
                  DECORATIVE DIVIDER
                  ============================================= */}
              <div className="w-24 h-px bg-amber-600/35 mx-auto my-3" />


              {/* =============================================
                  4. DATE
                  ============================================= */}
              <motion.div
                initial={{
                  opacity: 0,
                }}

                animate={{
                  opacity: 1,
                }}

                transition={{
                  delay: 0.5,
                  duration: 0.6,
                }}

                className="my-3 flex items-center justify-center"
              >
                
                <div>

                  <h1 className="Muhurtam-text text-m sm:text-base font-bold tracking-wide italic">
                    November 26, 2026
                  </h1>

                  <p className="single-line-date text-sm sm:text-base font-serif italic text-amber-900 tracking-wide my-2">
                    Muhurtam 10:01 AM
                  </p>

                </div>

              </motion.div>


              {/* =============================================
                  DECORATIVE DIVIDER
                  ============================================= */}
              <div className="w-16 h-px bg-amber-600/30 mx-auto my-2" />


              {/* =============================================
                  5. VENUE
                  ============================================= */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: 10,
                }}

                animate={{
                  opacity: 1,
                  y: 0,
                }}

                transition={{
                  delay: 0.6,
                  duration: 0.6,
                }}

                className="my-2 space-y-1"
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

                  className="
                    inline-flex
                    items-center
                    gap-1.5
                    mt-1
                    text-xs
                    font-semibold
                    text-rose-900
                    hover:text-amber-800
                    underline
                    decoration-amber-600/40
                    transition-colors
                  "
                >

                  <FaMapMarkerAlt className="text-rose-800 text-xs" />

                  View Map & Directions

                </a>

              </motion.div>


              {/* =============================================
                  6. LUNCH
                  ============================================= */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: 10,
                }}

                animate={{
                  opacity: 1,
                  y: 0,
                }}

                transition={{
                  delay: 0.7,
                  duration: 0.6,
                }}

                className="
                  mt-4
                  pt-2
                  border-t
                  border-amber-600/25
                "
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