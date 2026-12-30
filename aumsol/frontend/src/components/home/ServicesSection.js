import { RevealGroup, RevealItem } from "../Reveal";
import SectionHeading from "../SectionHeading";
import { SERVICES } from "../../data/site";
import {
  Landmark, Server, Code2, Cloud, Bot, Rocket,
} from "lucide-react";

const ICONS = [Landmark, Server, Code2, Cloud, Bot, Rocket];

// Six glass service cards with hover lift + rotating icon.
export default function ServicesSection() {
  return (
    <section id="services" data-testid="services-section" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading center kicker="What We Do" title="Services engineered for" gold="scale." />
        <RevealGroup className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <RevealItem key={s.title}>
                <div
                  data-testid={`service-card-${i}`}
                  className="group h-full rounded-2xl glass p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#E0B357]/50"
                >
                  <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#E0B357]/10 text-gold transition-transform duration-700 group-hover:rotate-[360deg]">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="font-display text-2xl text-white">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{s.desc}</p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
