import React from "react";
import { motion } from "framer-motion";
import groom from "../asset/groom_1.png";
import bride from "../asset/bride_1.png";
import lotus from "../asset/lotus.png";

export default function BotanicalFrame() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Top Left Botanical & Floral Cluster */}
      <motion.div
        className="top-lotus absolute top-0 w-32 h-32 sm:w-48 sm:h-48 pointer-events-none"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
  
      >
        <img src={lotus} alt="top lotus" className="w-full h-full object-cover" />
        {/* Add your botanical/floral image or SVG here */}
      </motion.div>
      {/* Bottom Left: Groom Portrait */}
      <motion.div
        className="gr-wrapper absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-10 pointer-events-auto"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <img src={groom} alt="groom" className="groom-img w-20 h-20 sm:w-28 sm:h-28 object-cover rounded-full shadow-lg" />
      </motion.div>
 
      {/* Bottom Right: Bride Portrait */}
      <motion.div
        className="bride-wrapper absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 pointer-events-auto"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <img src={bride} alt="bride" className="bride-img w-20 h-20 sm:w-28 sm:h-28 object-cover rounded-full shadow-lg" />
      </motion.div>
    </div>
  );
}