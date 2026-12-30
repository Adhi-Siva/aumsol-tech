import Hero from "../components/home/Hero";
import TrustedBy from "../components/home/TrustedBy";
import Overview from "../components/home/Overview";
import ServicesSection from "../components/home/ServicesSection";
import ProductsShowcase from "../components/home/ProductsShowcase";
import StatsSection from "../components/home/StatsSection";
import WhyChoose from "../components/home/WhyChoose";
import CTASection from "../components/home/CTASection";

export default function Home() {
  return (
    <div data-testid="home-page">
      <Hero />
      <TrustedBy />
      <Overview />
      <ServicesSection />
      <ProductsShowcase />
      <StatsSection />
      <WhyChoose />
      <CTASection />
    </div>
  );
}
