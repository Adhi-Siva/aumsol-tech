import { Link } from "react-router-dom";
import Tilt from "react-parallax-tilt";
import { ArrowRight } from "lucide-react";

// Premium glass product card with 3D tilt + gold glow.
export default function ProductCard({ product }) {
  const Icon = product.icon;
  return (
    <Tilt
      tiltMaxAngleX={6}
      tiltMaxAngleY={6}
      glareEnable
      glareMaxOpacity={0.12}
      glareColor="#F5C560"
      glarePosition="all"
      scale={1.01}
      transitionSpeed={1200}
      className="h-full"
    >
      <Link
        to={`/products/${product.slug}`}
        data-testid={`product-card-${product.slug}`}
        className="card-border-glow group relative flex h-full flex-col rounded-2xl glass p-8 transition-colors duration-500 hover:border-[#E0B357]/50"
      >
        <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#E0B357]/10 text-gold transition-transform duration-500 group-hover:scale-110">
          <Icon className="h-7 w-7" />
        </span>
        <h3 className="font-display text-2xl text-white">{product.name}</h3>
        <p className="mt-1 text-sm uppercase tracking-[0.18em] text-gold">{product.tagline}</p>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-400">{product.short}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white transition-colors group-hover:text-gold">
          Learn More
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </Link>
    </Tilt>
  );
}
