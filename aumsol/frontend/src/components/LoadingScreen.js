import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONTACT } from "../data/site";

// Animated AUM logo loading screen shown on first mount.
export default function LoadingScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1900);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          data-testid="loading-screen"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050810]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="aurora opacity-40" />
          <motion.img
            src={CONTACT.logo}
            alt="AUM Sol Corp"
            className="relative w-40 h-40 object-contain rounded-2xl"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="relative mt-8 h-[2px] w-52 overflow-hidden rounded bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-[#B38B3E] via-[#F5C560] to-[#E0B357]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.6, ease: "easeInOut" }}
            />
          </div>
          <p className="relative mt-5 text-xs uppercase tracking-[0.35em] text-gold font-body">
            AUM Sol Corp
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
