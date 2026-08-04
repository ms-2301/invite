import { motion } from "framer-motion";
import { FaEnvelope } from "react-icons/fa";
import { HiArrowDown } from "react-icons/hi";
import { useMemo } from "react";
import "./Hero.css";
import ganesha from "../asset/ganesha (1).png";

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

      <div className="ganpati" role="img" aria-label="Ganpati">
        <img src={ganesha} alt="Ganpati" />
      </div>



      <motion.div
        className="relative z-10  max-w-4xl"
        initial={{ y: 20 }}
        animate={{ y: 40 }}
        transition={{ duration: 1.0 }}
      >

       <motion.p
          className="alex-brush text-2xl md:text-3xl font-medium mb-2 text-rose-50"
        >
           "From a summer love story 9 years ago to forever this winter!"
        </motion.p>
        <motion.p
          className="alex-brush text-2xl md:text-3xl font-medium mb-6 text-rose-50"
        >
          please join us in celebrating our wedding
        </motion.p>

        <motion.p
          className="text-rose-200 text-lg md:text-xl mb-4 font-medium"
        >
          
        </motion.p>


        <motion.h1
          className="alex-brush text-5xl md:text-7xl font-semi-bold mb-2 leading-[1.12] pb-2 bg-clip-text text-transparent bg-gradient-to-r from-white via-rose-200 to-amber-100"
        >
          Mithila 
        </motion.h1>
        <motion.p className="text-xs md:text-sm font-small tracking-widest text-amber-500 mb-6 uppercase">
          D/O SRI RAMA SUBBA REDDY SINGIREDDY & SMT KIRANMAI BETHI
        </motion.p>

        <motion.h1
          className="alex-brush text-3xl md:text-7xl font-bold mb-4 leading-[1.12] pb-2 bg-clip-text text-transparent bg-gradient-to-r from-white via-rose-200 to-amber-100"
        >
          &
        </motion.h1>
        <motion.h1
          className="alex-brush text-5xl md:text-7xl font-semi-bold mb-2 leading-[1.12] pb-2 bg-clip-text text-transparent bg-gradient-to-r from-white via-rose-200 to-amber-100"
        >
          Kapardi 
        </motion.h1>
        <motion.p className="text-xs md:text-sm font-small tracking-widest text-amber-500 mb-8 uppercase">
          S/O SRI VENKATA JAGADEESHWARA REDDY & SMT SUDHA
        </motion.p>

         

       
          



        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
        >

         
        </motion.div>




        <motion.div
          className="flex justify-center gap-6 text-2xl"
        >

          

        </motion.div>



       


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