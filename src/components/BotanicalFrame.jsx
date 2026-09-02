import React from "react";
import { motion } from "framer-motion";

import groom from "../asset/groom_1.png";
import bride from "../asset/bride_1.png";
import lotus from "../asset/lotus_2.png";

export default function BotanicalFrame() {
  return (
    <div className="botanical-frame" aria-hidden="true">

      {/* =====================================================
          TOP LOTUS / FLORAL DECORATION
          ===================================================== */}
      <motion.div
        className="top-lotus"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        
        transition={{
          delay: 0.2,
          duration: 0.6,
          ease: "easeOut",
        }}
      >
        <img
          src={lotus}
          alt=""
          className="top-lotus-img"
        />
      </motion.div>


      {/* =====================================================
          BOTTOM LEFT - GROOM
          ===================================================== */}
      <motion.div
        className="gr-wrapper"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.6,
          ease: "easeOut",
        }}
      >
        <img
          src={groom}
          alt=""
          className="groom-img"
        />
      </motion.div>


      {/* =====================================================
          BOTTOM RIGHT - BRIDE
          ===================================================== */}
      <motion.div
        className="bride-wrapper"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.4,
          duration: 0.6,
          ease: "easeOut",
        }}
      >
        <img
          src={bride}
          alt=""
          className="bride-img"
        />
      </motion.div>

    </div>
  );
}