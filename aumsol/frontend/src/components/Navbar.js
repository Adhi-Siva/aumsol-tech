import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { CONTACT, PRODUCTS } from "../data/site";

const NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Products", to: "/products", dropdown: true },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [prodOpen, setProdOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobile(false);
    setProdOpen(false);
  }, [location.pathname]);

  return (
    <header
      data-testid="navbar"
      className={`fixed inset-x-0 top-0 z-[70] transition-all duration-500 ${
        scrolled ? "glass-strong border-b border-white/10 py-3" : "bg-transparent py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <Link to="/" data-testid="navbar-logo" className="flex items-center gap-3">
          <img src={CONTACT.logo} alt="AUM Sol Corp" className="h-12 w-12 rounded-lg object-cover" />
          <span className="leading-tight">
            <span className="block font-display text-xl text-white">AUM Sol Corp(India)</span>
            <span className="block font-display text-xl text-white">AUM Sol Tech Limited(Dubai)</span>
            <span className="block text-[10px] uppercase tracking-[0.25em] text-gold">A Unite for Multiple Solutions</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) =>
            item.dropdown ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setProdOpen(true)}
                onMouseLeave={() => setProdOpen(false)}
              >
                <Link
                  to={item.to}
                  data-testid="nav-products"
                  className="flex items-center gap-1 text-sm text-slate-200 transition-colors hover:text-gold"
                >
                  {item.label}
                  <ChevronDown className="h-4 w-4" />
                </Link>
                <AnimatePresence>
                  {prodOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-4"
                    >
                      <div className="glass-strong rounded-2xl border border-white/10 p-2">
                        {PRODUCTS.map((p) => (
                          <Link
                            key={p.slug}
                            to={`/products/${p.slug}`}
                            data-testid={`nav-dropdown-${p.slug}`}
                            className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/5"
                          >
                            <p.icon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                            <span>
                              <span className="block text-sm text-white">{p.name}</span>
                              <span className="block text-xs text-slate-400">{p.tagline}</span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                data-testid={`nav-${item.label.toLowerCase()}`}
                className={`text-sm transition-colors hover:text-gold ${
                  location.pathname === item.to ? "text-gold" : "text-slate-200"
                }`}
              >
                {item.label}
              </Link>
            )
          )}
          <button
            data-testid="nav-request-demo"
            onClick={() => navigate("/request-demo")}
            className="btn-gold px-6 py-2.5 text-sm"
          >
            Request Demo
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          data-testid="mobile-menu-toggle"
          className="text-gold lg:hidden"
          onClick={() => setMobile((m) => !m)}
          aria-label="Toggle menu"
        >
          {mobile ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden lg:hidden"
          >
            <div className="glass-strong mx-4 mt-3 rounded-2xl border border-white/10 p-4">
              {NAV.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  data-testid={`mobile-nav-${item.label.toLowerCase()}`}
                  className="block border-b border-white/5 py-3 text-slate-200 last:border-0"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2">
                {PRODUCTS.map((p) => (
                  <Link key={p.slug} to={`/products/${p.slug}`} className="rounded-lg bg-white/5 px-3 py-2 text-xs text-slate-300">
                    {p.name}
                  </Link>
                ))}
              </div>
              <button
                data-testid="mobile-request-demo"
                onClick={() => navigate("/request-demo")}
                className="btn-gold mt-4 w-full py-3 text-sm"
              >
                Request Demo
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
