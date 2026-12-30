import { useState } from "react";
import { toast } from "sonner";
import { Phone, Mail, User, ArrowRight } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { CONTACT } from "../data/site";

// Render Backend URL
const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const [busy, setBusy] = useState(false);

  const update = (key) => (e) => {
    setForm((prev) => ({
      ...prev,
      [key]: e.target.value,
    }));
  };

  const submit = async (e) => {
    e.preventDefault();

    if (busy) return;

    setBusy(true);

    try {
      if (!process.env.REACT_APP_BACKEND_URL) {
        throw new Error("Backend URL is not configured.");
      }

      const response = await fetch(`${API}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const errorMessage = await response.text();
        throw new Error(errorMessage || "Submission failed");
      }

      const result = await response.json();

      console.log("Contact form response:", result);

      toast.success(
        "Message sent successfully! We'll be in touch shortly."
      );

      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
      });

    } catch (error) {
      console.error("Contact Form Error:", error);

      toast.error(
        error.message || "Could not send your message. Please try again."
      );

    } finally {
      setBusy(false);
    }
  };

  const inputCls =
    "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-[#E0B357]/50";

  return (
    <div data-testid="contact-page" className="pt-32">
      <section className="relative py-16">
        <div className="aurora opacity-50" />

        <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2">

          {/* Contact Information */}
          <div>
            <SectionHeading
              kicker="Contact"
              title="Let's start a"
              gold="conversation."
              subtitle="Tell us about your goals — our team will get back within one business day."
            />

            <div className="mt-10 space-y-4">

              <a
                href={`tel:${CONTACT.phone}`}
                data-testid="contact-phone"
                className="flex items-center gap-4 rounded-2xl glass p-5 transition-colors hover:border-[#E0B357]/40"
              >
                <Phone className="h-6 w-6 text-gold" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-slate-400">
                    Call
                  </p>
                  <p className="text-white">{CONTACT.phone}</p>
                </div>
              </a>

              <a
                href={`mailto:${CONTACT.email}`}
                data-testid="contact-email"
                className="flex items-center gap-4 rounded-2xl glass p-5 transition-colors hover:border-[#E0B357]/40"
              >
                <Mail className="h-6 w-6 text-gold" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-slate-400">
                    Email
                  </p>
                  <p className="text-white">{CONTACT.email}</p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl glass p-5">
                <User className="h-6 w-6 text-gold" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-slate-400">
                    Founder &amp; CEO
                  </p>
                  <p className="text-white">{CONTACT.founder}</p>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <Reveal delay={0.1}>
            <form
              onSubmit={submit}
              data-testid="contact-form"
              className="rounded-3xl glass p-8"
            >

              <div className="grid gap-4 sm:grid-cols-2">

                <input
                  data-testid="contact-name"
                  required
                  placeholder="Full name"
                  value={form.name}
                  onChange={update("name")}
                  className={inputCls}
                />

                <input
                  data-testid="contact-email-input"
                  type="email"
                  required
                  placeholder="Email"
                  value={form.email}
                  onChange={update("email")}
                  className={inputCls}
                />

                <input
                  data-testid="contact-phone-input"
                  placeholder="Phone"
                  value={form.phone}
                  onChange={update("phone")}
                  className={inputCls}
                />

                <input
                  data-testid="contact-company"
                  placeholder="Company"
                  value={form.company}
                  onChange={update("company")}
                  className={inputCls}
                />

              </div>

              <textarea
                data-testid="contact-message"
                required
                rows={5}
                placeholder="How can we help?"
                value={form.message}
                onChange={update("message")}
                className={`${inputCls} mt-4 resize-none`}
              />

              <button
                type="submit"
                data-testid="contact-submit"
                disabled={busy}
                className="btn-gold mt-6 flex w-full items-center justify-center gap-2 py-3.5 text-sm disabled:opacity-60"
              >
                {busy ? "Sending..." : "Send Message"}
                <ArrowRight className="h-4 w-4" />
              </button>

            </form>
          </Reveal>

        </div>
      </section>
    </div>
  );
}