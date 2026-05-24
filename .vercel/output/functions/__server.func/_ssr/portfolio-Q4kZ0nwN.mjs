import { Q as reactExports, I as jsxRuntimeExports } from "./server-CZOKLWz3.mjs";
import { P as PageHeader, G as GlassCard, R as Reveal } from "./ui-bits-k3cKnjiO.mjs";
import { A as AnimatePresence, m as motion } from "./router-CcbGhdh5.mjs";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const SECTORS = ["All", "Education", "Agriculture", "Healthcare", "Finance", "Energy", "ICT", "Manufacturing", "Governance", "Tourism"];
const PROJECTS = [{
  title: "Smart Irrigation Predictor",
  sector: "Agriculture",
  summary: "LSTM-based irrigation forecasting for smallholder farms.",
  impact: "Improved yield by 30% in pilot regions.",
  tech: ["LSTM", "TensorFlow", "Edge AI"]
}, {
  title: "Clinical Triage Assistant",
  sector: "Healthcare",
  summary: "Decision-support model for rural primary care.",
  impact: "Reduced triage time by 45%.",
  tech: ["Transformers", "FastAPI", "ONNX"]
}, {
  title: "AdaptiveLearn Platform",
  sector: "Education",
  summary: "Personalized curriculum sequencing for secondary schools.",
  impact: "Boosted student retention by 22%.",
  tech: ["RL", "Next.js", "Postgres"]
}, {
  title: "Credit Risk Intelligence",
  sector: "Finance",
  summary: "Alternative-data scoring for inclusive lending.",
  impact: "Expanded credit access to 18k unbanked users.",
  tech: ["XGBoost", "Python", "MLOps"]
}, {
  title: "Grid Load Forecaster",
  sector: "Energy",
  summary: "Short-term demand forecasting for regional utilities.",
  impact: "Cut peak-load mismatches by 17%.",
  tech: ["Prophet", "TimeGPT", "Kafka"]
}, {
  title: "Smart Heritage Maps",
  sector: "Tourism",
  summary: "AI-curated travel intelligence across Tanzania.",
  impact: "Engaged 50k+ visitors in beta.",
  tech: ["LLMs", "Vector Search", "React"]
}, {
  title: "Manufacturing Quality AI",
  sector: "Manufacturing",
  summary: "Computer vision defect detection for assembly lines.",
  impact: "Detected 96% of defects in pilot.",
  tech: ["CNN", "OpenCV", "Edge"]
}, {
  title: "Public Service Copilot",
  sector: "Governance",
  summary: "Citizen-facing AI assistant for government services.",
  impact: "Reduced inquiry handling time by 40%.",
  tech: ["RAG", "LLMs", "Postgres"]
}, {
  title: "Connectivity Insights",
  sector: "ICT",
  summary: "Network performance intelligence for telecom operators.",
  impact: "Identified 12 underserved corridors.",
  tech: ["Graph ML", "Spark", "BigQuery"]
}];
function PortfolioPage() {
  const [filter, setFilter] = reactExports.useState("All");
  const filtered = reactExports.useMemo(() => filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.sector === filter), [filter]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { eyebrow: "Portfolio", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      "Intelligence in ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-purple", children: "production" })
    ] }), description: "A growing portfolio of applied AI systems delivering measurable impact across sectors." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative pb-32", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-2", children: SECTORS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setFilter(s), className: `rounded-full border px-4 py-2 text-sm transition-all ${filter === s ? "border-primary bg-gradient-to-r from-[#9333EA]/30 to-[#A855F7]/30 text-foreground shadow-[0_0_20px_rgba(147,51,234,0.35)]" : "border-border bg-white/5 text-muted-foreground hover:border-primary/40 hover:text-foreground"}`, children: s }, s)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", children: filtered.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { layout: true, initial: {
        opacity: 0,
        y: 20
      }, animate: {
        opacity: 1,
        y: 0
      }, exit: {
        opacity: 0,
        y: -10,
        scale: 0.97
      }, transition: {
        duration: 0.35,
        delay: i * 0.03
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "h-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-[0.18em] text-primary", children: p.sector }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-3 font-display text-lg font-semibold", children: p.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: p.summary }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 rounded-lg border border-border bg-white/5 p-3 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Impact · " }),
          p.impact
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 flex flex-wrap gap-1.5", children: p.tech.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full border border-border px-2.5 py-0.5 text-[11px] text-muted-foreground", children: t }, t)) })
      ] }) }, p.title)) }) }),
      filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-16 text-center text-sm text-muted-foreground", children: "No projects in this sector yet — new initiatives coming soon." }) })
    ] }) })
  ] });
}
export {
  PortfolioPage as component
};
