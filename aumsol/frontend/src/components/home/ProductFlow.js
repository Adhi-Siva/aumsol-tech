import { motion } from "framer-motion";
import { Landmark, Sparkles, Users, Building2, Globe2, QrCode } from "lucide-react";

const NODES = [
  { label: "ATM", icon: Landmark },
  { label: "AI", icon: Sparkles },
  { label: "CRM", icon: Users },
  { label: "PMS", icon: Building2 },
  { label: "Global Tax", icon: Globe2 },
  { label: "QR Payments", icon: QrCode },
];

// Vertical connected diagram with animated glowing line linking the six products.
export default function ProductFlow() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      {/* connecting line */}
      <div className="absolute left-[27px] top-8 bottom-8 w-[2px] overflow-hidden bg-white/10">
        <motion.div
          className="h-full w-full bg-gradient-to-b from-transparent via-[#F5C560] to-transparent"
          animate={{ y: ["-100%", "100%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="space-y-4">
        {NODES.map((n, i) => (
          <motion.div
            key={n.label}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 + i * 0.14, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center gap-4"
          >
            <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl glass">
              <span className="absolute inset-0 rounded-2xl bg-[#E0B357]/10" />
              <n.icon className="relative h-6 w-6 text-gold" />
              <motion.span
                className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#F5C560] glow-dot"
                animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
              />
            </span>
            <div className="flex-1 rounded-xl glass px-4 py-3">
              <p className="font-grotesk text-sm font-medium text-white">{n.label}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
