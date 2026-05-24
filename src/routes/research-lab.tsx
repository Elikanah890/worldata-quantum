import { createFileRoute } from "@tanstack/react-router";
import { Atom, Cpu, Gauge, FlaskConical, CircuitBoard } from "lucide-react";
import { GlassCard, PageHeader, Reveal, SectionHeader } from "@/components/ui-bits";

export const Route = createFileRoute("/research-lab")({
  head: () => ({
    meta: [
      { title: "Research Lab — WorlData Quantum" },
      { name: "description", content: "Inside the WorlData Quantum Research Lab: data-efficient learning, resource-constrained AI, model optimization, and experimental prototypes." },
      { property: "og:title", content: "Research Lab — WorlData Quantum" },
      { property: "og:description", content: "Research at the frontier of resource-aware artificial intelligence." },
      { property: "og:url", content: "/research-lab" },
    ],
    links: [{ rel: "canonical", href: "/research-lab" }],
  }),
  component: ResearchPage,
});

const TRACKS = [
  { icon: Gauge, title: "Data-Efficient Learning", desc: "Few-shot, transfer, and self-supervised methods optimized for sparse-data environments." },
  { icon: Cpu, title: "Resource-Constrained AI", desc: "Models that run reliably on edge devices, low-bandwidth networks, and emerging-market infrastructure." },
  { icon: FlaskConical, title: "Experimental Prototypes", desc: "Rapid-iteration prototypes exploring quantum-inspired and hybrid intelligence architectures." },
  { icon: CircuitBoard, title: "Model Optimization", desc: "Compression, quantization, distillation — turning research models into production assets." },
];

const TIMELINE = [
  { period: "2025 · Q3", title: "Lab Founded", desc: "Research charter, infrastructure, and core domains established." },
  { period: "2025 · Q4", title: "First Prototypes", desc: "Data-efficient learning baselines for agriculture and healthcare." },
  { period: "2026 · H1", title: "Optimization Stack", desc: "Edge-ready model compression toolkit goes internal beta." },
  { period: "2026 · H2", title: "Open Research", desc: "First public papers and partnerships with regional AI labs." },
  { period: "2027", title: "Continental Platform", desc: "Productized research artifacts powering enterprise deployments." },
];

function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research Lab"
        title={<>The frontier of <span className="text-gradient-purple">resource-aware intelligence</span></>}
        description="Independent research, productized rigor. The WorlData Quantum Research Lab studies how intelligence behaves under real-world constraints."
      />

      {/* Tracks */}
      <section className="relative pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            {TRACKS.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.06}>
                <GlassCard className="h-full">
                  <t.icon className="h-7 w-7 text-primary" />
                  <h3 className="mt-5 font-display text-xl font-semibold">{t.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Neural-network visual */}
      <section className="relative py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-border glass-strong p-10">
              <div className="absolute -right-10 -top-10 h-72 w-72 rounded-full bg-primary/30 blur-3xl" />
              <div className="absolute -bottom-10 -left-10 h-72 w-72 rounded-full bg-[#E11D48]/20 blur-3xl" />
              <div className="grid items-center gap-10 md:grid-cols-2">
                <div>
                  <Atom className="h-8 w-8 text-primary" />
                  <h3 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">
                    Intelligence, engineered for constraint.
                  </h3>
                  <p className="mt-4 text-muted-foreground">
                    Our lab studies how intelligence performs when data is scarce, compute is limited,
                    and latency matters. The result: AI systems that thrive where conventional models fail.
                  </p>
                </div>
                <NeuralVisual />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Roadmap"
              title={<>Research <span className="text-gradient-purple">trajectory</span></>}
            />
          </Reveal>
          <div className="mt-16 overflow-x-auto pb-6">
            <div className="relative flex min-w-[900px] gap-5">
              <div className="absolute left-0 right-0 top-12 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
              {TIMELINE.map((t, i) => (
                <Reveal key={t.title} delay={i * 0.08}>
                  <div className="relative w-64">
                    <div className="absolute left-1/2 top-12 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_18px_rgba(168,85,247,0.9)]" />
                    <div className="mt-20 glass rounded-xl p-5">
                      <div className="text-xs uppercase tracking-[0.18em] text-primary">{t.period}</div>
                      <h4 className="mt-2 font-display text-base font-semibold">{t.title}</h4>
                      <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function NeuralVisual() {
  const layers = [4, 6, 6, 3];
  const W = 360, H = 240;
  const colX = (i: number) => (W / (layers.length + 1)) * (i + 1);
  const nodes = layers.flatMap((count, li) =>
    Array.from({ length: count }, (_, ni) => ({
      x: colX(li),
      y: H * ((ni + 1) / (count + 1)),
      l: li, n: ni,
    }))
  );
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
      <defs>
        <linearGradient id="line" x1="0" x2="1">
          <stop offset="0" stopColor="#9333EA" stopOpacity="0.5" />
          <stop offset="1" stopColor="#E11D48" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      {nodes.map((a, i) =>
        nodes
          .filter((b) => b.l === a.l + 1)
          .map((b, j) => (
            <line key={`${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="url(#line)" strokeWidth="0.6" />
          ))
      )}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r="3.5" fill="#A855F7" opacity={0.9}>
          <animate attributeName="r" values="3.5;5;3.5" dur={`${2 + (i % 3)}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </svg>
  );
}
