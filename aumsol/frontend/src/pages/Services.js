import SectionHeading from "../components/SectionHeading";
import ServicesSection from "../components/home/ServicesSection";
import CTASection from "../components/home/CTASection";
import { Reveal } from "../components/Reveal";
import { CONTACT } from "../data/site";

const PROCESS = [
  { n: "01", title: "Discover", body: "We immerse in your domain, map your challenges and define measurable outcomes." },
  { n: "02", title: "Design", body: "Architecture, experience and security designed with craft and clarity." },
  { n: "03", title: "Build", body: "Agile delivery with production-grade engineering and continuous feedback." },
  { n: "04", title: "Scale", body: "Launch, monitor and evolve — with dedicated long-term partnership." },
];

export default function Services() {
  return (
    <div data-testid="services-page" className="pt-32">
      <section className="relative py-16">
        <div className="aurora opacity-50" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading
            kicker="Services"
            title="End-to-end capability,"
            gold="one partner."
            subtitle="From BFSI operations to AI automation, we cover the full spectrum of enterprise technology."
          />
        </div>
      </section>

      <ServicesSection />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading kicker="How We Work" title="A proven delivery" gold="process." />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.1}>
                <div className="h-full rounded-2xl glass p-8">
                  <span className="font-display text-4xl gold-gradient-text">{p.n}</span>
                  <h3 className="mt-4 font-display text-2xl text-white">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
