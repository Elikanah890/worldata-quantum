import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight, Brain, Database, LineChart, Sparkles, Atom, ShieldCheck, Zap, Globe2,
} from "lucide-react";
import { ParticleField } from "@/components/ParticleField";
import { Logo } from "@/components/Logo";
import { GlassCard, Reveal, SectionHeader } from "@/components/ui-bits";
import { CountUp } from "@/components/CountUp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "WorlData Quantum — Engineering Africa's Intelligent Future" },
      { name: "description", content: "Research-driven AI systems transforming industries and solving complex challenges across Africa and the world." },
      { property: "og:title", content: "WorlData Quantum — Engineering Africa's Intelligent Future" },
      { property: "og:description", content: "Research-driven AI systems transforming industries across Africa and the world." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const METRICS = [
  { value: 12, suffix: "+", label: "AI Research Domains" },
  { value: 9, suffix: "", label: "Sector Solutions" },
  { value: 24, suffix: "+", label: "Innovation Projects" },
  { value: 6, suffix: "", label: "Strategic Growth Areas" },
];

const SOLUTIONS_PREVIEW = [
  { icon: Brain, title: "Applied AI Research", desc: "From hypothesis to production-grade intelligent systems." },
  { icon: Database, title: "Machine Learning Systems", desc: "Scalable ML pipelines built for emerging markets." },
  { icon: LineChart, title: "Predictive Analytics", desc: "Forecasting models that turn data into foresight." },
  { icon: Atom, title: "Quantum-Inspired Compute", desc: "Optimization for resource-constrained environments." },
  { icon: ShieldCheck, title: "Governance Intelligence", desc: "Ethical AI frameworks for trusted decision systems." },
  { icon: Globe2, title: "Continental Platforms", desc: "Africa-first products with global engineering rigor." },
];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden pt-32 pb-24 md:pt-44 md:pb-32">
        <div className="absolute inset-0 -z-10">
          <ParticleField density={70} />
        </div>
        <div className="absolute left-1/2 top-24 -z-10 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-primary/20 blur-[140px]" />
        <div className="absolute inset-0 -z-10 grid-bg opacity-20" />

        <div className="mx-auto max-w-6xl px-6 text-center lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mx-auto mb-6 flex justify-center"
          >
            <Logo className="h-20 w-20" glow />
          </motion.div>

          {/* Company Name - Now Prominent */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mb-4"
          >
            <h2 className="text-2xl font-semibold tracking-tight text-gradient-purple sm:text-3xl">
              WorlData Quantum
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-muted-foreground"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#E11D48] shadow-[0_0_8px_rgba(225,29,72,0.9)]" />
            AI · Research · Quantum Systems
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
          >
            Engineering Africa's <br className="hidden md:block" />
            <span className="text-gradient-purple">Intelligent Future</span> Through
            <br className="hidden md:block" /> Data, AI, and Quantum Innovation
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mx-auto mt-7 max-w-2xl text-base text-muted-foreground sm:text-lg"
          >
            WorlData Quantum develops research-driven AI systems that transform industries, solve
            complex societal challenges, and build scalable intelligent solutions for Africa and the world.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              to="/solutions"
              className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#9333EA] to-[#A855F7] px-6 py-3 text-sm font-medium text-white shadow-[0_0_40px_rgba(147,51,234,0.5)] transition-transform hover:scale-[1.03]"
            >
              Explore Solutions
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-6 py-3 text-sm font-medium text-foreground backdrop-blur transition hover:border-primary/50 hover:bg-white/10"
            >
              Partner With Us
            </Link>
          </motion.div>

          {/* Tagline - repositioned below buttons for better flow */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-8 text-xs uppercase tracking-[0.2em] text-muted-foreground"
          >
            Where Data Meets AI and Code Builds the Future
          </motion.p>
        </div>

        {/* Metrics - moved up slightly and restyled */}
        <div className="mx-auto mt-20 max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {METRICS.map((m, i) => (
              <Reveal key={m.label} delay={i * 0.08}>
                <div className="glass rounded-2xl p-6 text-center backdrop-blur-sm transition-all hover:border-primary/30">
                  <div className="font-display text-4xl font-semibold text-gradient-purple sm:text-5xl">
                    <CountUp to={m.value} suffix={m.suffix} />
                  </div>
                  <div className="mt-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {m.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTIONS PREVIEW - unchanged but re-ordered if needed */}
      <section id="solutions" className="relative py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="What We Build"
              title={<>Intelligent systems for <span className="text-gradient-purple">real-world impact</span></>}
              description="A research-led portfolio spanning applied machine learning, predictive analytics, and quantum-inspired optimization."
            />
          </Reveal>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS_PREVIEW.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <GlassCard className="h-full transition-all hover:border-primary/30 hover:shadow-xl">
                  <s.icon className="h-7 w-7 text-primary" />
                  <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/solutions"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              View all solutions <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* PRINCIPLES BAND - refined spacing */}
      <section className="relative py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-border glass-strong p-10 md:p-16">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/30 blur-3xl" />
            <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-[#E11D48]/20 blur-3xl" />
            <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <Sparkles className="h-8 w-8 text-primary" />
                <h2 className="mt-5 font-display text-3xl font-semibold sm:text-4xl">
                  Research-grade rigor. <br /> Production-grade systems.
                </h2>
                <p className="mt-4 text-muted-foreground">
                  We build at the intersection of academic research and enterprise reliability —
                  delivering intelligent infrastructure that scales across continents.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/research-lab" className="rounded-full border border-border px-5 py-2 text-sm hover:border-primary/50">Research Lab</Link>
                  <Link to="/partnerships" className="rounded-full bg-gradient-to-r from-[#9333EA] to-[#A855F7] px-5 py-2 text-sm text-white">Investment & Partnerships</Link>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Zap, label: "Data-efficient learning" },
                  { icon: Brain, label: "Applied AI research" },
                  { icon: Atom, label: "Quantum-inspired methods" },
                  { icon: ShieldCheck, label: "Ethical intelligence" },
                ].map((p) => (
                  <div key={p.label} className="glass rounded-xl p-5 transition-all hover:border-primary/20">
                    <p.icon className="h-5 w-5 text-primary" />
                    <div className="mt-3 text-sm font-medium">{p.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA - enhanced with brand mention */}
      <section className="relative py-24">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold sm:text-5xl">
              Let's build the <span className="text-gradient-purple">intelligent future</span> together.
            </h2>
            <p className="mt-5 text-muted-foreground">
              Investors, governments, research institutions, and enterprises shaping tomorrow with WorlData Quantum.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#9333EA] to-[#A855F7] px-7 py-3.5 text-sm font-medium text-white shadow-[0_0_40px_rgba(147,51,234,0.5)] transition-transform hover:scale-[1.03]"
            >
              Contact Us <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}