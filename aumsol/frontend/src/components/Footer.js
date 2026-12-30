import { Link } from "react-router-dom";
import { Phone, Mail } from "lucide-react";
import { CONTACT, PRODUCTS } from "../data/site";

export default function Footer() {
  return (
    <footer data-testid="footer" className="relative border-t border-white/10 bg-[#050810]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <Link to="/" className="items-center gap-3">
              <img src={CONTACT.logo} alt="AUM Sol Corp" className="h-12 w-12 rounded-lg object-cover" />
              <span className="font-display text-xl text-white">AUM Sol Corp(India)</span><br></br>
              <span className="font-display text-xl text-white">AUM Sol Tech Limited(Dubai)</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Empowering financial &amp; IT ecosystems with intelligent digital solutions. {CONTACT.tagline}.
            </p>
            <div className="mt-6 space-y-2 text-sm">
              <a href={`tel:${CONTACT.phone}`} className="flex items-center gap-2 text-slate-300 hover:text-gold">
                <Phone className="h-4 w-4 text-gold" /> {CONTACT.phone}
              </a>
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 text-slate-300 hover:text-gold">
                <Mail className="h-4 w-4 text-gold" /> {CONTACT.email}
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm uppercase tracking-[0.2em] text-gold">Products</h4>
            <ul className="space-y-2.5 text-sm">
              {PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <Link to={`/products/${p.slug}`} className="text-slate-300 transition-colors hover:text-white">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm uppercase tracking-[0.2em] text-gold">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="text-slate-300 hover:text-white">About</Link></li>
              <li><Link to="/services" className="text-slate-300 hover:text-white">Services</Link></li>
              <li><Link to="/products" className="text-slate-300 hover:text-white">Products</Link></li>
              <li><Link to="/contact" className="text-slate-300 hover:text-white">Contact</Link></li>
              <li><Link to="/request-demo" className="text-slate-300 hover:text-white">Request Demo</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {CONTACT.company}. Founded by {CONTACT.founder}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-gold">Privacy</Link>
            <Link to="/terms" className="hover:text-gold">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
