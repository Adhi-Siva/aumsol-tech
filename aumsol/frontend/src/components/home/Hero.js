import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import MagneticButton from "../MagneticButton";
import ProductFlow from "./ProductFlow";

const LINES = [
  [{ t: "Empowering", gold: false }],
  [{ t: "Financial & IT", gold: true }],
  [{ t: "Ecosystems with", gold: false }],
  [{ t: "Smart Digital Solutions", gold: true }],
];

const lineVariants = {
  hidden: { y: "110%" },
  show: (i) => ({
    y: "0%",
    transition: { delay: 0.4 + i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section data-testid="hero-section" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16">
      <div className="aurora" />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full glass px-4 py-2"
          >
            <Sparkles className="h-4 w-4 text-gold" />
            <span className="text-xs uppercase tracking-[0.25em] text-slate-200">BFSI · IT · Fintech</span>
          </motion.div>

          <h1 className="font-display text-5xl font-medium leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl">
            {LINES.map((line, i) => (
              <span key={i} className="reveal-mask">
                <motion.span custom={i} variants={lineVariants} initial="hidden" animate="show" className="block">
                  {line.map((seg, j) => (
                    <span key={j} className={seg.gold ? "gold-gradient-text" : ""}>{seg.t}</span>
                  ))}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.7 }}
            className="mt-8 max-w-lg text-base leading-relaxed text-slate-300 md:text-lg"
          >
            Next-generation Banking, AI and Enterprise products — designed for the future of financial and IT ecosystems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              data-testid="hero-explore-products"
              onClick={() => navigate("/products")}
              className="btn-gold flex items-center gap-2 px-8 py-3.5 text-sm"
            >
              Explore Products <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton
              data-testid="hero-request-demo"
              onClick={() => navigate("/request-demo")}
              className="btn-ghost-gold px-8 py-3.5 text-sm"
            >
              Request Demo
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-[#E0B357]/5 blur-2xl" />
          <div className="relative rounded-[2rem] glass p-8">
            <ProductFlow />
          </div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-slate-500"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2.2, repeat: Infinity }}
      >
        Scroll
      </motion.div>
    </section>
  );
}
