import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { CheckCircle2, ArrowRight } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { PRODUCTS } from "../data/site";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const BENEFITS = [
  "A personalised walkthrough of your chosen product",
  "Answers to your technical & commercial questions",
  "A tailored roadmap for your organisation",
];

export default function RequestDemo() {
  const [params] = useSearchParams();
  const preset = params.get("product") || "General";
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", product: preset, message: "" });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch(`${API}/demo-request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      toast.success("Demo requested! Our team will reach out soon.");
      setDone(true);
    } catch {
      toast.error("Could not submit. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const inputCls = "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-[#E0B357]/50";

  return (
    <div data-testid="request-demo-page" className="pt-32">
      <section className="relative py-16">
        <div className="aurora opacity-50" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2">
          <div>
            <SectionHeading kicker="Request Demo" title="See AUM Sol Corp" gold="in action." subtitle="Book a live, tailored demonstration of any product in our ecosystem." />
            <ul className="mt-10 space-y-4">
              {BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-3 text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <span className="text-sm md:text-base">{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <Reveal delay={0.1}>
            {done ? (
              <div data-testid="demo-success" className="flex h-full flex-col items-center justify-center rounded-3xl glass p-12 text-center">
                <CheckCircle2 className="mb-6 h-16 w-16 text-gold" />
                <h3 className="font-display text-3xl text-white">Thank you!</h3>
                <p className="mt-3 max-w-sm text-slate-300">Your demo request has been received. We&apos;ll be in touch shortly to schedule your session.</p>
              </div>
            ) : (
              <form onSubmit={submit} data-testid="demo-form" className="rounded-3xl glass p-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input data-testid="demo-name" required placeholder="Full name" value={form.name} onChange={update("name")} className={inputCls} />
                  <input data-testid="demo-email" type="email" required placeholder="Email" value={form.email} onChange={update("email")} className={inputCls} />
                  <input data-testid="demo-phone" placeholder="Phone" value={form.phone} onChange={update("phone")} className={inputCls} />
                  <input data-testid="demo-company" placeholder="Company" value={form.company} onChange={update("company")} className={inputCls} />
                </div>
                <select data-testid="demo-product" value={form.product} onChange={update("product")} className={`${inputCls} mt-4`}>
                  <option value="General" className="bg-[#0A0F1F]">General Enquiry</option>
                  {PRODUCTS.map((p) => (
                    <option key={p.slug} value={p.name} className="bg-[#0A0F1F]">{p.name}</option>
                  ))}
                </select>
                <textarea data-testid="demo-message" rows={4} placeholder="Anything specific you'd like to see?" value={form.message} onChange={update("message")} className={`${inputCls} mt-4 resize-none`} />
                <button data-testid="demo-submit" disabled={busy} className="btn-gold mt-6 flex w-full items-center justify-center gap-2 py-3.5 text-sm disabled:opacity-60">
                  {busy ? "Submitting…" : "Request Demo"} <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
