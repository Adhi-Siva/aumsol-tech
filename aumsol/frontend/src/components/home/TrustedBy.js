import { TRUSTED } from "../../data/site";

// Slow editorial marquee of trusted sectors.
export default function TrustedBy() {
  const items = [...TRUSTED, ...TRUSTED];
  return (
    <section data-testid="trusted-section" className="border-y border-white/10 py-10">
      <p className="mb-8 text-center text-xs uppercase tracking-[0.3em] text-slate-500">
        Trusted across industries
      </p>
      <div className="relative overflow-hidden">
        <div className="marquee-track">
          {items.map((t, i) => (
            <div key={i} className="flex items-center gap-6 whitespace-nowrap px-10">
              <span className="font-display text-2xl text-slate-400 transition-colors hover:text-gold md:text-3xl">
                {t}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#E0B357]/40" />
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0A0F1F] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0A0F1F] to-transparent" />
      </div>
    </section>
  );
}
