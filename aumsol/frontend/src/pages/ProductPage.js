import { useEffect } from "react";
import { useParams, useNavigate, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft, Check } from "lucide-react";
import MagneticButton from "../components/MagneticButton";
import { RevealGroup, RevealItem, Reveal } from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import ProductHeroVisual from "../components/product/ProductHeroVisual";
import CTASection from "../components/home/CTASection";
import { PRODUCTS } from "../data/site";

export default function ProductPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
  }, [slug]);

  if (!product) return <Navigate to="/products" replace />;

  const Icon = product.icon;

  return (
    <div data-testid={`product-page-${product.slug}`} className={product.dark ? "pt-24" : "pt-24"}>
      {/* Hero */}
      <section className="relative overflow-hidden py-20">
        <div className="aurora" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
          <div>
            <Link to="/products" data-testid="back-to-products" className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-gold">
              <ArrowLeft className="h-4 w-4" /> All Products
            </Link>
            <div className="mb-6 inline-flex items-center gap-3 rounded-full glass px-4 py-2">
              <Icon className="h-5 w-5 text-gold" />
              <span className="text-xs uppercase tracking-[0.25em] text-slate-200">{product.name} · {product.tagline}</span>
            </div>
            <h1 className="font-display text-5xl font-medium leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl">
              {product.headline.map((line, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className={`block ${i === product.headline.length - 1 ? "gold-gradient-text" : ""}`}
                >
                  {line}
                </motion.span>
              ))}
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="mt-8 max-w-lg text-base leading-relaxed text-slate-300 md:text-lg"
            >
              {product.intro}
            </motion.p>
            <div className="mt-10 flex flex-wrap gap-4">
              <MagneticButton
                data-testid="product-request-demo"
                onClick={() => navigate(`/request-demo?product=${encodeURIComponent(product.name)}`)}
                className="btn-gold flex items-center gap-2 px-8 py-3.5 text-sm"
              >
                Request Demo <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton
                data-testid="product-contact"
                onClick={() => navigate("/contact")}
                className="btn-ghost-gold px-8 py-3.5 text-sm"
              >
                Talk to Sales
              </MagneticButton>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.9 }}
            className="relative"
          >
            <div className="absolute -inset-6 rounded-[2rem] bg-[#E0B357]/10 blur-3xl" />
            <div className="relative rounded-[2rem] glass p-10">
              <ProductHeroVisual product={product} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-white/10 py-16">
        <div className="mx-auto grid max-w-5xl grid-cols-3 gap-6 px-6">
          {product.stats.map((s) => (
            <div key={s.l} className="text-center">
              <p className="font-display text-4xl text-white md:text-5xl">
                <span className="gold-gradient-text">{s.v}</span>
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-400 md:text-sm">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading kicker="Capabilities" title="Everything you need," gold="nothing you don't." />
          <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {product.features.map((f) => (
              <RevealItem key={f.title}>
                <div className="group h-full rounded-2xl glass p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#E0B357]/50">
                  <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#E0B357]/10 text-gold">
                    <Check className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-xl text-white">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.desc}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Cross-sell */}
      <section className="pb-8">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <p className="mb-6 text-sm uppercase tracking-[0.2em] text-gold">Explore more products</p>
          </Reveal>
          <div className="flex flex-wrap gap-3">
            {PRODUCTS.filter((p) => p.slug !== product.slug).map((p) => (
              <Link
                key={p.slug}
                to={`/products/${p.slug}`}
                data-testid={`cross-sell-${p.slug}`}
                className="rounded-full glass px-5 py-2.5 text-sm text-slate-200 transition-colors hover:border-[#E0B357]/50 hover:text-gold"
              >
                {p.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
