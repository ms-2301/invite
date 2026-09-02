import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";
import "./WeddingDetails.css";

export default function InvitePage() {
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
      id="InvitePage"
      className="py-20 md:py-32 px-6 md:px-12 lg:px-20 relative overflow-hidden"
    >
      <div className="wer-winter-bg" aria-hidden="true" />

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
          <h2 className="text-rose-50 text-4xl md:text-5xl font-bold mb-4 text-center ">
            <span className="text-white">
              With the blessing of our families
            </span>
          </h2>

          <div className="h-1 w-20 mb-12 mx-auto bg-rose-400 rounded-full" />
        </motion.div>

        <p className="text-rose-50 text-base md:text-lg leading-relaxed text-center max-w-3xl mx-auto">
          We are delighted to invite you to celebrate our union with us.
        </p>

        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.div
            key={0}
            className="rounded-xl border border-rose-200/20 bg-white/5 p-5 backdrop-blur-sm"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-center text-rose-50">
              <FaHeart className="text-rose-300 mr-2" />
              <span className="text-sm uppercase tracking-[0.3em]">
                Wedding Celebration
              </span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-12 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <FaHeart className="text-rose-300 text-2xl" />
        </motion.div>
      </div>
    </section>
  );
}