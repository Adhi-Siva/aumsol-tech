import { motion } from "framer-motion";
import { Reveal } from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import StatsSection from "../components/home/StatsSection";
import CTASection from "../components/home/CTASection";
import { CONTACT } from "../data/site";
import { Target, Eye, Gem } from "lucide-react";

const CHAPTERS = [
  { n: "01", title: "Our Origin", body: "Founded to unite fragmented financial and IT capabilities into a single, intelligent ecosystem — AUM Sol Corp was built for a world where software, banking and AI converge." },
  { n: "02", title: "Our Craft", body: "We build products, not just projects. Every platform is engineered with the rigour of an enterprise partner and the taste of a modern product studio." },
  { n: "03", title: "Our Promise", body: "Security, scalability and support are not features — they are the foundation. We partner for the long term and grow as our clients grow." },
];

const VALUES = [
  { icon: Target, title: "Mission", body: "To empower financial and IT ecosystems with intelligent, human-centred digital products." },
  { icon: Eye, title: "Vision", body: "A unified world where banking, AI and enterprise technology work as one seamless fabric." },
  { icon: Gem, title: "Values", body: "Craft, security, innovation and an unwavering focus on the people we serve." },
];

export default function About() {
  return (
    <div data-testid="about-page" className="pt-32">
      <section className="relative py-16">
        <div className="aurora opacity-50" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading kicker="About Us" title="The unity behind" gold="AUM Sol Corp." subtitle={`${CONTACT.tagline}. We bring banking, AI, property, sales, tax and payment technologies together under one visionary roof.`} />
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-3">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1}>
              <div className="h-full rounded-2xl glass p-8">
                <v.icon className="mb-5 h-9 w-9 text-gold" />
                <h3 className="font-display text-2xl text-white">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Numbered manifesto chapters */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-6">
          {CHAPTERS.map((c, i) => (
            <Reveal key={c.n} delay={i * 0.05}>
              <div className="grid gap-6 border-t border-white/10 py-12 md:grid-cols-[auto_1fr] md:gap-14">
                <span className="font-display text-5xl gold-gradient-text md:text-7xl">{c.n}</span>
                <div>
                  <h3 className="font-display text-3xl text-white">{c.title}</h3>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">{c.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Founder */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <SectionHeading center kicker="Leadership" title="Guided by" gold="vision." />
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
              Under the leadership of Founder &amp; CEO <span className="text-gold">{CONTACT.founder}</span>,
              AUM Sol Corp brings decades of BFSI and enterprise experience to every engagement — pairing
              deep domain expertise with a relentless drive for innovation.
            </p>
          </Reveal>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mx-auto mt-8 inline-block rounded-2xl glass px-8 py-6">
            <p className="font-display text-xl text-white">{CONTACT.founder}</p>
            <p className="text-sm text-gold">Founder &amp; CEO, {CONTACT.company}</p>
          </motion.div>
        </div>
      </section>

      <StatsSection />
      <CTASection />
    </div>
  );
}
