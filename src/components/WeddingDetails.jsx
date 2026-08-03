import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";
import "./WeddingDetails.css";

const highlights = [
  {
    metric: "9:00 AM",
    text: "Ceremony begins with our cherished traditions, soft smiles, and hearts full of joy.",
  },
  {
    metric: "Dress Code",
    text: "Embrace traditions with vibrant, colorful palettes that capture the spirit of celebration.",
  },
  {
    metric: "Venue",
    text: "SVS Balaji Temple, Aurora",
    location:
      "https://www.google.com/maps/dir//Sri+Venkateswara+Swami+(Balaji)+Temple,+1145+Sullivan+Rd,+Aurora,+IL+60506/@42.2392662,-87.9737892,22356m/data=!3m1!1e3!4m8!4m7!1m0!1m5!1m1!1s0x880ee4e172aa6eb5:0x15dde6976f80ea28!2m2!1d-88.3465183!2d41.7916467?entry=ttu&g_ep=EgoyMDI2MDcyNy4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    metric: "Capture Your Moments",
    text: "Preserve the memories of our special day with our photo album.",
    shareLink: "https://photos.app.goo.gl/DrsSS1D4rPaJD6UJ8",
  },
];

export default function About() {
  // Hooks must be inside the component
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
    <section
      id="about"
      className="py-20 md:py-32 px-6 md:px-12 lg:px-20 relative overflow-hidden"
    >
      <div className="wer-winter-bg" aria-hidden="true" />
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

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            <span className="text-white">
              With the blessing of our families
            </span>
          </h2>

          <div className="h-1 w-20 mb-12 mx-auto bg-rose-400 rounded-full" />
        </motion.div>

        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-rose-50 text-base md:text-lg leading-relaxed text-center max-w-3xl mx-auto">
            We invite you to witness the moment our hearts finally become one.
            Your presence will make our wedding day even more beautiful.
          </p>

          <div className="mt-10">
            <p className="text-rose-50 text-xl md:text-2xl font-semibold mb-4 text-center">
              Wedding Details
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {highlights.map((h, idx) => {
                const cardContent = (
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-bold text-amber-200">
                      {h.metric}
                    </span>
                    <span className="text-rose-50 text-sm md:text-base leading-relaxed">
                      {h.text}
                    </span>
                  </div>
                );

                return (
                  <motion.div
                    key={idx}
                    className="rounded-xl border border-rose-200/20 bg-white/5 p-5 backdrop-blur-sm"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + idx * 0.08 }}
                  >
                    {h.location ? (
                      <a
                        href={h.location}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open location for ${h.metric}`}
                      >
                        {cardContent}
                      </a>
                    ) : h.shareLink ? (
                      <a
                        href={h.shareLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open album for ${h.metric}`}
                      >
                        {cardContent}
                      </a>
                    ) : (
                      cardContent
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="mt-12 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 rounded-lg font-medium transition-all shadow-lg shadow-rose-500/40 hover:shadow-xl"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaHeart />
            RSVP with Love
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}