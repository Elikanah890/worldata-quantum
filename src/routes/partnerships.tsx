import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Rocket, TrendingUp, Globe2, FlaskConical, Building2, Network, ArrowRight, Sparkles,
} from "lucide-react";
import { GlassCard, PageHeader, Reveal, SectionHeader } from "@/components/ui-bits";

export const Route = createFileRoute("/partnerships")({
  head: () => ({
    meta: [
      { title: "Investment & Partnerships — WorlData Quantum" },
      { name: "description", content: "Partner with WorlData Quantum to build Africa's next AI research powerhouse — investment, research collaboration, and enterprise alliances." },
      { property: "og:title", content: "Investment & Partnerships — WorlData Quantum" },
      { property: "og:description", content: "Building Africa's next AI research powerhouse." },
      { property: "og:url", content: "/partnerships" },
    ],
    links: [{ rel: "canonical", href: "/partnerships" }],
  }),
  component: PartnershipsPage,
});

const WHY = [
  { icon: Globe2, title: "Continental Opportunity", desc: "Africa's AI market is projected to grow exponentially; we're positioned at its research frontier." },
  { icon: FlaskConical, title: "Research Moat", desc: "An in-house lab focused on data-efficient learning and resource-aware AI." },
  { icon: TrendingUp, title: "Multi-Sector Reach", desc: "Solutions spanning agriculture, healthcare, finance, energy, and governance." },
  { icon: Network, title: "Strategic Network", desc: "Partnerships with regional institutions, governments, and global research labs." },
];

const PRIORITIES = [
  { icon: Building2, title: "AI Infrastructure", desc: "Compute, MLOps, and data platforms to scale research and production." },
  { icon: FlaskConical, title: "Applied Research Labs", desc: "Expanding our research arm and publishing pipeline." },
  { icon: Rocket, title: "Engineering Growth", desc: "Hiring elite engineering and product talent across the continent." },
  { icon: Sparkles, title: "Product Commercialization", desc: "Turning research artifacts into revenue-generating products." },
  { icon: Globe2, title: "Continental Expansion", desc: "Establishing presence in key African and global AI hubs." },
];

function PartnershipsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Investment & Partnerships"
        title={<>Building Africa's <span className="text-gradient-purple">next AI research powerhouse</span></>}
        description="An invitation to investors, governments, research institutions, and strategic partners shaping the continent's intelligent future."
      />

      {/* Why invest */}
      <section className="relative pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Why Invest"
              title={<>A defensible <span className="text-gradient-purple">research-led</span> position</>}
            />
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.06}>
                <GlassCard className="h-full">
                  <w.icon className="h-7 w-7 text-primary" />
                  <h3 className="mt-5 font-display text-base font-semibold">{w.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{w.desc}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Priorities */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Funding Priorities"
              title={<>Where capital <span className="text-gradient-purple">compounds</span></>}
            />
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PRIORITIES.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05}>
                <GlassCard className="h-full">
                  <p.icon className="h-7 w-7 text-primary" />
                  <h3 className="mt-5 font-display text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-border glass-strong p-10 text-center md:p-14">
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/30 blur-3xl" />
              <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#E11D48]/20 blur-3xl" />
              <div className="relative">
                <h3 className="font-display text-3xl font-semibold sm:text-4xl">
                  Request our <span className="text-gradient-purple">Investment Deck</span>
                </h3>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                  We share detailed financials, research roadmap, and growth strategy with qualified
                  investors and institutional partners.
                </p>
                <Link
                  to="/contact"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#9333EA] to-[#A855F7] px-7 py-3.5 text-sm font-medium text-white shadow-[0_0_40px_rgba(147,51,234,0.5)] transition-transform hover:scale-[1.03]"
                >
                  Request Investment Deck <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
