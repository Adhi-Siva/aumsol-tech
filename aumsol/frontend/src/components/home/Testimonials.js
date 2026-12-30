import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";
import SectionHeading from "../SectionHeading";
import { TESTIMONIALS } from "../../data/site";

// Auto-sliding glass testimonial carousel.
export default function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(t);
  }, []);

  const active = TESTIMONIALS[i];

  return (
    <section data-testid="testimonials-section" className="relative py-28">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <SectionHeading center kicker="Testimonials" title="Words from our" gold="partners." />

        <div className="relative mt-14 min-h-[16rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl glass p-10 md:p-14"
            >
              <Quote className="mx-auto mb-6 h-10 w-10 text-gold" />
              <p className="font-display text-2xl leading-relaxed text-white md:text-3xl">
                &ldquo;{active.quote}&rdquo;
              </p>
              <p className="mt-8 text-base font-medium text-gold">{active.name}</p>
              <p className="text-sm text-slate-400">{active.role}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              data-testid={`testimonial-dot-${idx}`}
              onClick={() => setI(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === i ? "w-8 bg-[#E0B357]" : "w-2 bg-white/20"
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
