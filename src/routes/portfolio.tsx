import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard, PageHeader, Reveal } from "@/components/ui-bits";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — WorlData Quantum" },
      { name: "description", content: "Selected AI projects across agriculture, healthcare, education, finance, energy, ICT, manufacturing, governance and tourism." },
      { property: "og:title", content: "Portfolio — WorlData Quantum" },
      { property: "og:description", content: "Selected AI projects delivering measurable impact." },
      { property: "og:url", content: "/portfolio" },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: PortfolioPage,
});

const SECTORS = ["All", "Education", "Agriculture", "Healthcare", "Finance", "Energy", "ICT", "Manufacturing", "Governance", "Tourism"] as const;

interface Project {
  title: string;
  sector: typeof SECTORS[number];
  summary: string;
  impact: string;
  tech: string[];
}

const PROJECTS: Project[] = [
  { title: "Smart Irrigation Predictor", sector: "Agriculture", summary: "LSTM-based irrigation forecasting for smallholder farms.", impact: "Improved yield by 30% in pilot regions.", tech: ["LSTM", "TensorFlow", "Edge AI"] },
  { title: "Clinical Triage Assistant", sector: "Healthcare", summary: "Decision-support model for rural primary care.", impact: "Reduced triage time by 45%.", tech: ["Transformers", "FastAPI", "ONNX"] },
  { title: "AdaptiveLearn Platform", sector: "Education", summary: "Personalized curriculum sequencing for secondary schools.", impact: "Boosted student retention by 22%.", tech: ["RL", "Next.js", "Postgres"] },
  { title: "Credit Risk Intelligence", sector: "Finance", summary: "Alternative-data scoring for inclusive lending.", impact: "Expanded credit access to 18k unbanked users.", tech: ["XGBoost", "Python", "MLOps"] },
  { title: "Grid Load Forecaster", sector: "Energy", summary: "Short-term demand forecasting for regional utilities.", impact: "Cut peak-load mismatches by 17%.", tech: ["Prophet", "TimeGPT", "Kafka"] },
  { title: "Smart Heritage Maps", sector: "Tourism", summary: "AI-curated travel intelligence across Tanzania.", impact: "Engaged 50k+ visitors in beta.", tech: ["LLMs", "Vector Search", "React"] },
  { title: "Manufacturing Quality AI", sector: "Manufacturing", summary: "Computer vision defect detection for assembly lines.", impact: "Detected 96% of defects in pilot.", tech: ["CNN", "OpenCV", "Edge"] },
  { title: "Public Service Copilot", sector: "Governance", summary: "Citizen-facing AI assistant for government services.", impact: "Reduced inquiry handling time by 40%.", tech: ["RAG", "LLMs", "Postgres"] },
  { title: "Connectivity Insights", sector: "ICT", summary: "Network performance intelligence for telecom operators.", impact: "Identified 12 underserved corridors.", tech: ["Graph ML", "Spark", "BigQuery"] },
];

function PortfolioPage() {
  const [filter, setFilter] = useState<typeof SECTORS[number]>("All");
  const filtered = useMemo(
    () => (filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.sector === filter)),
    [filter]
  );

  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title={<>Intelligence in <span className="text-gradient-purple">production</span></>}
        description="A growing portfolio of applied AI systems delivering measurable impact across sectors."
      />

      <section className="relative pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2">
            {SECTORS.map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`rounded-full border px-4 py-2 text-sm transition-all ${
                  filter === s
                    ? "border-primary bg-gradient-to-r from-[#9333EA]/30 to-[#A855F7]/30 text-foreground shadow-[0_0_20px_rgba(147,51,234,0.35)]"
                    : "border-border bg-white/5 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.div
                  key={p.title}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10, scale: 0.97 }}
                  transition={{ duration: 0.35, delay: i * 0.03 }}
                >
                  <GlassCard className="h-full">
                    <div className="text-xs uppercase tracking-[0.18em] text-primary">{p.sector}</div>
                    <h3 className="mt-3 font-display text-lg font-semibold">{p.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{p.summary}</p>
                    <div className="mt-4 rounded-lg border border-border bg-white/5 p-3 text-xs text-muted-foreground">
                      <span className="text-foreground">Impact · </span>{p.impact}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.tech.map((t) => (
                        <span key={t} className="rounded-full border border-border px-2.5 py-0.5 text-[11px] text-muted-foreground">
                          {t}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filtered.length === 0 && (
            <Reveal>
              <p className="mt-16 text-center text-sm text-muted-foreground">
                No projects in this sector yet — new initiatives coming soon.
              </p>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
