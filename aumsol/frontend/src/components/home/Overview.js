import { Reveal } from "../Reveal";
import SectionHeading from "../SectionHeading";
import { CheckCircle2 } from "lucide-react";

const POINTS = [
  "Banking Solutions", "Artificial Intelligence", "Property Management",
  "CRM", "Tax Intelligence", "Payment Technologies",
];

export default function Overview() {
  return (
    <section id="about" data-testid="overview-section" className="relative py-28">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <SectionHeading center kicker="Who We Are" title="A single partner for your" gold="digital future." />
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
            AUM Sol Corp unites banking, artificial intelligence, property, sales, tax and payment
            technologies under one roof — engineered with the craft of a product company and the
            rigour of an enterprise partner.
          </p>
        </Reveal>
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-4 px-6 md:grid-cols-3">
        {POINTS.map((p, i) => (
          <Reveal key={p} delay={0.1 + i * 0.05}>
            <div className="flex items-center gap-3 rounded-xl glass px-4 py-4">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-gold" />
              <span className="text-sm text-slate-200">{p}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
