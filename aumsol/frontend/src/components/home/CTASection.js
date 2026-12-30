import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import MagneticButton from "../MagneticButton";

// Large gradient call-to-action band.
export default function CTASection() {
  const navigate = useNavigate();
  return (
    <section data-testid="cta-section" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-[#E0B357]/20 bg-gradient-to-br from-[#12183099] to-[#0A0F1F] p-12 text-center md:p-20">
          <div className="aurora opacity-60" />
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative font-display text-4xl leading-tight text-white md:text-6xl"
          >
            Let&apos;s Build <span className="gold-gradient-text">the Future</span> Together
          </motion.h2>
          <p className="relative mx-auto mt-6 max-w-xl text-base text-slate-300 md:text-lg">
            Partner with AUM Sol Corp to transform your financial and IT ecosystem with intelligent products.
          </p>
          <div className="relative mt-10 flex flex-wrap justify-center gap-4">
            <MagneticButton
              data-testid="cta-request-demo"
              onClick={() => navigate("/request-demo")}
              className="btn-gold flex items-center gap-2 px-8 py-3.5 text-sm"
            >
              Request Demo <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton
              data-testid="cta-contact"
              onClick={() => navigate("/contact")}
              className="btn-ghost-gold px-8 py-3.5 text-sm"
            >
              Contact Us
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
