import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const Preloader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            pointerEvents: "none",
          }}
          transition={{
            duration: 0.8,
          }}
          className="fixed inset-0 z-[99999] bg-[#070B14] flex flex-col items-center justify-center"
        >
          {/* Glow Background */}
          <div className="absolute w-[350px] h-[350px] bg-violet-600/20 blur-[120px] rounded-full"></div>

          {/* Logo */}
          <motion.h1
            initial={{
              opacity: 0,
              y: 40,
              scale: 0.8,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: 0.8,
            }}
            className="relative text-5xl md:text-6xl font-black tracking-wider bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent"
          >
            LITON
          </motion.h1>

          {/* Loading Bar */}
          <div className="relative mt-10 w-[240px] h-[6px] rounded-full bg-white/10 overflow-hidden">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 bg-gradient-to-r from-violet-500 to-cyan-400"
            />
          </div>

          {/* Loading Text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 0.4,
            }}
            className="mt-5 text-sm tracking-[4px] uppercase text-slate-400"
          >
            Loading Portfolio
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;