import { createFileRoute } from "@tanstack/react-router";
import {
  Brain, Database, LineChart, BarChart3, Sprout, HeartPulse, GraduationCap,
  Banknote, Cog, Landmark, ArrowUpRight,
} from "lucide-react";
import { GlassCard, PageHeader, Reveal } from "@/components/ui-bits";

export const Route = createFileRoute("/solutions")({
  head: () => ({
    meta: [
      { title: "Solutions — WorlData Quantum" },
      { name: "description", content: "Enterprise-grade AI, ML, predictive analytics, and intelligent automation systems across critical sectors." },
      { property: "og:title", content: "Solutions — WorlData Quantum" },
      { property: "og:description", content: "AI-powered solutions across critical sectors." },
      { property: "og:url", content: "/solutions" },
    ],
    links: [{ rel: "canonical", href: "/solutions" }],
  }),
  component: SolutionsPage,
});

const SOLUTIONS = [
  { icon: Brain, title: "Applied AI Research", desc: "Translating cutting-edge research into deployable intelligent products." },
  { icon: Database, title: "Machine Learning Systems", desc: "Production ML pipelines, model lifecycle, and MLOps at scale." },
  { icon: LineChart, title: "Predictive Analytics", desc: "Forecasting and time-series intelligence for high-stakes decisions." },
  { icon: BarChart3, title: "Business Intelligence", desc: "Unified data platforms and decision intelligence dashboards." },
  { icon: Sprout, title: "Smart Agriculture AI", desc: "Yield, irrigation, and supply-chain intelligence for African agriculture." },
  { icon: HeartPulse, title: "Healthcare Intelligence", desc: "Clinical decision support and population health analytics." },
  { icon: GraduationCap, title: "Educational Intelligence", desc: "Adaptive learning platforms and academic performance modeling." },
  { icon: Banknote, title: "Financial AI Systems", desc: "Credit, fraud, and risk intelligence for inclusive finance." },
  { icon: Cog, title: "Enterprise Automation", desc: "Intelligent process automation and operational copilots." },
  { icon: Landmark, title: "Governance Intelligence", desc: "Ethical AI frameworks for public-sector decision systems." },
];

function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title={<>AI systems engineered for <span className="text-gradient-purple">critical sectors</span></>}
        description="From applied research to deployed intelligence, our solutions span the industries shaping Africa's economic and societal future."
      />

      <section className="relative pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {SOLUTIONS.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.04}>
                <GlassCard className="h-full">
                  <div className="flex items-start justify-between">
                    <s.icon className="h-7 w-7 text-primary" />
                    <ArrowUpRight
                      size={18}
                      className="text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                  <div className="mt-5 text-xs font-medium uppercase tracking-[0.18em] text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Learn more →
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
