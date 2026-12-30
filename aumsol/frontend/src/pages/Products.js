import SectionHeading from "../components/SectionHeading";
import ProductCard from "../components/ProductCard";
import CTASection from "../components/home/CTASection";
import { RevealGroup, RevealItem } from "../components/Reveal";
import { PRODUCTS } from "../data/site";

export default function Products() {
  return (
    <div data-testid="products-page" className="pt-32">
      <section className="relative py-16">
        <div className="aurora opacity-50" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading
            kicker="Products"
            title="Six flagship products,"
            gold="infinite possibility."
            subtitle="Each product is a dedicated platform — explore the ones that move your business forward."
          />
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((p) => (
              <RevealItem key={p.slug}>
                <ProductCard product={p} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
