import { Reveal } from "./Reveal";

// Consistent editorial section heading with kicker.
export default function SectionHeading({ kicker, title, gold, subtitle, center, light }) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {kicker && (
        <Reveal>
          <span className="mb-4 inline-block text-sm uppercase tracking-[0.25em] text-gold">{kicker}</span>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2 className={`font-display text-4xl leading-snug tracking-tight md:text-5xl ${light ? "text-[#0A0F1F]" : "text-white"}`}>
          {title} {gold && <span className="gold-gradient-text">{gold}</span>}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.1}>
          <p className="mt-5 text-base leading-relaxed text-slate-300 md:text-lg">{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}
