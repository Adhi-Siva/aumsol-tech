import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading";
import { WHY } from "../../data/site";

// Horizontal/vertical timeline of differentiators.
export default function WhyChoose() {
  return (
    <section data-testid="why-section" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading kicker="Why AUM" title="Built on principles that" gold="compound." />

        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-7 hidden h-[2px] bg-white/10 lg:block" />
          <div className="grid gap-8 lg:grid-cols-5">
            {WHY.map((w, i) => (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                className="relative"
              >
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full glass-strong font-display text-xl text-gold">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-display text-xl text-white">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{w.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
