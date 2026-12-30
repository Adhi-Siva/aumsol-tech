import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CreditCard, Terminal, LayoutDashboard, QrCode } from "lucide-react";

// ATM — concentric glowing NFC rings
const AtmVisual = () => (
  <div className="relative flex h-80 items-center justify-center">
    {[0, 1, 2].map((i) => (
      <motion.span
        key={i}
        className="absolute rounded-full border border-[#E0B357]/40"
        style={{ width: 120 + i * 90, height: 120 + i * 90 }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.25, 0.6, 0.25] }}
        transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
      />
    ))}
    <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl glass-strong">
      <CreditCard className="h-12 w-12 text-gold" />
    </div>
  </div>
);

// AI — terminal typing pipeline
const AiVisual = ({ pipeline = [] }) => {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setStep((s) => (s + 1) % (pipeline.length + 1)), 1200);
    return () => clearInterval(t);
  }, [pipeline.length]);
  return (
    <div className="rounded-2xl glass-strong p-6 font-grotesk text-sm">
      <div className="mb-4 flex gap-2">
        <span className="h-3 w-3 rounded-full bg-red-400/70" />
        <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
        <span className="h-3 w-3 rounded-full bg-green-400/70" />
        <Terminal className="ml-auto h-4 w-4 text-gold" />
      </div>
      <div className="space-y-2">
        {pipeline.map((line, i) => (
          <motion.p
            key={line}
            className={i === 0 ? "text-white" : "text-slate-400"}
            animate={{ opacity: step > i ? 1 : 0.25, x: step > i ? 0 : -6 }}
            transition={{ duration: 0.4 }}
          >
            <span className="text-gold">{i === 0 ? "› " : "» "}</span>
            {line}
            {i > 0 && step === i + 0 && <span className="ml-1 animate-pulse text-gold">▌</span>}
          </motion.p>
        ))}
      </div>
    </div>
  );
};

// PMS — stacked dashboard cards
const PmsVisual = () => (
  <div className="relative h-80">
    {[0, 1, 2].map((i) => (
      <motion.div
        key={i}
        className="absolute left-0 right-0 rounded-2xl glass p-5"
        style={{ top: i * 70, zIndex: 3 - i }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.2 }}
      >
        <div className="flex items-center gap-3">
          <LayoutDashboard className="h-5 w-5 text-gold" />
          <div className="h-2 w-28 rounded bg-white/20" />
        </div>
        <div className="mt-4 flex gap-2">
          {[40, 70, 55, 90].map((h, j) => (
            <motion.div
              key={j}
              className="w-6 rounded bg-gradient-to-t from-[#B38B3E] to-[#F5C560]"
              initial={{ height: 0 }}
              animate={{ height: h }}
              transition={{ delay: i * 0.2 + j * 0.1, duration: 0.6 }}
            />
          ))}
        </div>
      </motion.div>
    ))}
  </div>
);

// CRM — sales funnel nodes
const CrmVisual = ({ funnel = [] }) => (
  <div className="space-y-4">
    {funnel.map((f, i) => (
      <motion.div
        key={f}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: i * 0.2 }}
        className="relative"
        style={{ marginLeft: i * 24, marginRight: i * 24 }}
      >
        <div className="rounded-xl glass px-5 py-4 text-center">
          <span className="font-grotesk text-white">{f}</span>
        </div>
        {i < funnel.length - 1 && (
          <motion.div
            className="mx-auto mt-1 h-4 w-[2px] bg-gradient-to-b from-[#F5C560] to-transparent"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
          />
        )}
      </motion.div>
    ))}
  </div>
);

// Pay — QR with scan line
const PayVisual = () => (
  <div className="relative mx-auto flex h-72 w-72 items-center justify-center rounded-3xl glass-strong">
    <div className="relative h-44 w-44 rounded-xl bg-white p-3">
      <div className="grid h-full w-full grid-cols-6 gap-1">
        {Array.from({ length: 36 }).map((_, i) => (
          <span key={i} className={`rounded-sm ${Math.random() > 0.45 ? "bg-[#0A0F1F]" : "bg-transparent"}`} />
        ))}
      </div>
      <QrCode className="absolute inset-0 m-auto h-10 w-10 text-[#0A0F1F] opacity-0" />
      <motion.div
        className="absolute inset-x-3 h-0.5 bg-[#F5C560] shadow-[0_0_12px_2px_rgba(245,197,96,0.8)]"
        animate={{ top: ["12%", "88%", "12%"] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  </div>
);

// GlobalTax — rotating globe with orbiting nodes
const GlobeVisual = ({ countries = [] }) => (
  <div className="relative flex h-80 items-center justify-center">
    <motion.div
      className="relative h-56 w-56 rounded-full border border-[#E0B357]/30"
      style={{ background: "radial-gradient(circle at 35% 30%, rgba(224,179,87,0.18), rgba(10,15,31,0.9))" }}
      animate={{ rotate: 360 }}
      transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
    >
      {[...Array(6)].map((_, i) => (
        <span key={i} className="absolute left-1/2 top-0 h-full w-[1px] origin-bottom bg-white/10" style={{ transform: `rotate(${i * 30}deg)` }} />
      ))}
      {[...Array(4)].map((_, i) => (
        <span key={i} className="absolute left-0 w-full rounded-full border-t border-white/10" style={{ top: `${20 + i * 20}%` }} />
      ))}
    </motion.div>
    {countries.slice(0, 6).map((c, i) => {
      const angle = (i / 6) * Math.PI * 2;
      return (
        <motion.span
          key={c}
          className="absolute rounded-full bg-[#F5C560] p-1.5 glow-dot"
          style={{ left: `calc(50% + ${Math.cos(angle) * 130}px)`, top: `calc(50% + ${Math.sin(angle) * 130}px)` }}
          animate={{ scale: [1, 1.5, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
        />
      );
    })}
  </div>
);

export default function ProductHeroVisual({ product }) {
  switch (product.slug) {
    case "aum-atm": return <AtmVisual />;
    case "aum-ai": return <AiVisual pipeline={product.pipeline} />;
    case "aum-pms": return <PmsVisual />;
    case "aum-crm": return <CrmVisual funnel={product.funnel} />;
    case "aum-pay": return <PayVisual />;
    case "aum-globaltax": return <GlobeVisual countries={product.countries} />;
    default: return null;
  }
}
