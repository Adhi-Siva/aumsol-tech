import { useLocation } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import CTASection from "../components/home/CTASection";
import { CONTACT } from "../data/site";

export default function Legal() {
  const { pathname } = useLocation();
  const isPrivacy = pathname.includes("privacy");
  const title = isPrivacy ? "Privacy Policy" : "Terms of Service";

  return (
    <div data-testid="legal-page" className="pt-32">
      <section className="relative py-16">
        <div className="aurora opacity-40" />
        <div className="relative mx-auto max-w-3xl px-6">
          <SectionHeading kicker="Legal" title={title} />
          <div className="mt-10 space-y-6 text-sm leading-relaxed text-slate-300">
            <p>
              {CONTACT.company} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is committed to protecting your information and being
              transparent about how our products and services operate. This {title.toLowerCase()} outlines
              the principles that govern your use of our website and platforms.
            </p>
            <p>
              {isPrivacy
                ? "We collect only the information necessary to respond to your enquiries and deliver our services. We never sell your data, and we apply bank-grade security to protect it."
                : "By using our website you agree to engage with our content and services in good faith. All product names, logos and materials remain the property of AUM Sol Corp."}
            </p>
            <p>
              For any questions regarding this policy, contact us at{" "}
              <a href={`mailto:${CONTACT.email}`} className="text-gold">{CONTACT.email}</a> or call{" "}
              <a href={`tel:${CONTACT.phone}`} className="text-gold">{CONTACT.phone}</a>.
            </p>
          </div>
        </div>
      </section>
      <CTASection />
    </div>
  );
}
