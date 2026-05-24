import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Mail, MapPin, Instagram, Linkedin, Send, CheckCircle2 } from "lucide-react";
import { GlassCard, PageHeader, Reveal } from "@/components/ui-bits";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — WorlData Quantum" },
      { name: "description", content: "Get in touch with WorlData Quantum — investment, partnership, research, and enterprise inquiries from Mbeya, Tanzania." },
      { property: "og:title", content: "Contact — WorlData Quantum" },
      { property: "og:description", content: "Let's build the intelligent future together." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email."),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Message must be at least 10 characters.").max(2000),
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach((i) => { errs[i.path[0] as string] = i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    // Frontend-only simulation
    console.log("[Contact submission]", result.data);
    setSent(true);
    setForm({ name: "", email: "", company: "", message: "" });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={<>Let's build the <span className="text-gradient-purple">intelligent future</span> together</>}
        description="For investment, partnership, research, and enterprise inquiries — our team is based in Mbeya, Tanzania and operates globally."
      />

      <section className="relative pb-32">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            {/* Info */}
            <Reveal>
              <GlassCard className="h-full" hover={false}>
                <h3 className="font-display text-2xl font-semibold">Reach us</h3>
                <p className="mt-3 text-sm text-muted-foreground">
                  Send us a note and a member of our team will respond within two business days.
                </p>
                <div className="mt-8 space-y-5">
                  <a href="mailto:contact@worldataquantum.com" className="flex items-start gap-4 group">
                    <div className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-white/5 text-primary">
                      <Mail size={16} />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Email</div>
                      <div className="mt-0.5 text-sm group-hover:text-primary">contact@worldataquantum.com</div>
                    </div>
                  </a>
                  <div className="flex items-start gap-4">
                    <div className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-white/5 text-primary">
                      <MapPin size={16} />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Headquarters</div>
                      <div className="mt-0.5 text-sm">Mbeya, Tanzania</div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-3">
                  <a href="https://www.instagram.com/worldata_quantum/" target="_blank" rel="noreferrer"
                     className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted-foreground hover:border-primary hover:text-primary">
                    <Instagram size={16} />
                  </a>
                  <a href="https://www.linkedin.com/in/elkanahbaha/" target="_blank" rel="noreferrer"
                     className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted-foreground hover:border-primary hover:text-primary">
                    <Linkedin size={16} />
                  </a>
                </div>

                <div className="mt-8 overflow-hidden rounded-2xl border border-border">
                  <iframe
                    title="Mbeya, Tanzania"
                    src="https://www.google.com/maps?q=Mbeya,Tanzania&output=embed"
                    className="h-56 w-full grayscale"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </GlassCard>
            </Reveal>

            {/* Form */}
            <Reveal delay={0.1}>
              <GlassCard className="h-full" hover={false}>
                <h3 className="font-display text-2xl font-semibold">Send an inquiry</h3>
                <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
                  <Field label="Full name" error={errors.name}>
                    <input
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="input"
                      maxLength={100}
                    />
                  </Field>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Email" error={errors.email}>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="input"
                        maxLength={255}
                      />
                    </Field>
                    <Field label="Company (optional)" error={errors.company}>
                      <input
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className="input"
                        maxLength={120}
                      />
                    </Field>
                  </div>
                  <Field label="Message" error={errors.message}>
                    <textarea
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="input resize-none"
                      maxLength={2000}
                    />
                  </Field>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#9333EA] to-[#A855F7] px-6 py-3 text-sm font-medium text-white shadow-[0_0_30px_rgba(147,51,234,0.45)] transition-transform hover:scale-[1.01] sm:w-auto"
                  >
                    {sent ? <><CheckCircle2 size={16} /> Message sent</> : <>Send message <Send size={14} /></>}
                  </button>
                  {sent && (
                    <p className="text-xs text-primary">Thank you — we'll get back to you shortly.</p>
                  )}
                </form>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </section>

      <style>{`
        .input {
          width: 100%;
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--color-border);
          border-radius: 0.75rem;
          padding: 0.75rem 1rem;
          font-size: 0.875rem;
          color: var(--color-foreground);
          outline: none;
          transition: all .2s ease;
        }
        .input:focus {
          border-color: rgba(168,85,247,0.6);
          box-shadow: 0 0 0 3px rgba(168,85,247,0.15);
          background: rgba(255,255,255,0.06);
        }
      `}</style>
    </>
  );
}

function Field({
  label, error, children,
}: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted-foreground">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-[#F43F5E]">{error}</span>}
    </label>
  );
}
