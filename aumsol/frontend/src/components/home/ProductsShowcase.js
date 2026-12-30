import { RevealGroup, RevealItem } from "../Reveal";
import SectionHeading from "../SectionHeading";
import ProductCard from "../ProductCard";
import { PRODUCTS } from "../../data/site";

// The most attractive section — six premium product cards.
export default function ProductsShowcase() {
  return (
    <section id="products" data-testid="products-showcase" className="relative py-28">
      <div className="aurora opacity-40" />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          center
          kicker="Our Products"
          title="Six products,"
          gold="one ecosystem."
          subtitle="Purpose-built platforms spanning banking, AI, property, sales, payments and tax."
        />
        <RevealGroup className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <RevealItem key={p.slug}>
              <ProductCard product={p} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
