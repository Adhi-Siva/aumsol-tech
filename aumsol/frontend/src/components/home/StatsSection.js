import CountUp from "react-countup";
import { motion } from "framer-motion";
import { STATS } from "../../data/site";

// Animated counters on scroll.
export default function StatsSection() {
  return (
    <section data-testid="stats-section" className="relative border-y border-white/10 py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-12 px-6 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="text-center"
          >
            <p className="font-display text-5xl text-white md:text-6xl">
              <CountUp end={s.value} duration={2.2} enableScrollSpy scrollSpyOnce />
              <span className="gold-gradient-text">{s.suffix}</span>
            </p>
            <p className="mt-2 text-sm uppercase tracking-[0.2em] text-slate-400">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
