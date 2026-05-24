import { I as jsxRuntimeExports } from "./server-CZOKLWz3.mjs";
import { P as PageHeader, R as Reveal, G as GlassCard, S as SectionHeader } from "./ui-bits-k3cKnjiO.mjs";
import { d as createLucideIcon } from "./router-CcbGhdh5.mjs";
import { F as FlaskConical } from "./flask-conical-BEFgQWot.mjs";
import { A as Atom } from "./atom-BcWbrCN4.mjs";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode$2 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M11 9h4a2 2 0 0 0 2-2V3", key: "1ve2rv" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "M7 21v-4a2 2 0 0 1 2-2h4", key: "1fwkro" }],
  ["circle", { cx: "15", cy: "15", r: "2", key: "3i40o0" }]
];
const CircuitBoard = createLucideIcon("circuit-board", __iconNode$2);
const __iconNode$1 = [
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M17 20v2", key: "1rnc9c" }],
  ["path", { d: "M17 2v2", key: "11trls" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M2 17h2", key: "7oei6x" }],
  ["path", { d: "M2 7h2", key: "asdhe0" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "M20 17h2", key: "1fpfkl" }],
  ["path", { d: "M20 7h2", key: "1o8tra" }],
  ["path", { d: "M7 20v2", key: "4gnj0m" }],
  ["path", { d: "M7 2v2", key: "1i4yhu" }],
  ["rect", { x: "4", y: "4", width: "16", height: "16", rx: "2", key: "1vbyd7" }],
  ["rect", { x: "8", y: "8", width: "8", height: "8", rx: "1", key: "z9xiuo" }]
];
const Cpu = createLucideIcon("cpu", __iconNode$1);
const __iconNode = [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
];
const Gauge = createLucideIcon("gauge", __iconNode);
const TRACKS = [{
  icon: Gauge,
  title: "Data-Efficient Learning",
  desc: "Few-shot, transfer, and self-supervised methods optimized for sparse-data environments."
}, {
  icon: Cpu,
  title: "Resource-Constrained AI",
  desc: "Models that run reliably on edge devices, low-bandwidth networks, and emerging-market infrastructure."
}, {
  icon: FlaskConical,
  title: "Experimental Prototypes",
  desc: "Rapid-iteration prototypes exploring quantum-inspired and hybrid intelligence architectures."
}, {
  icon: CircuitBoard,
  title: "Model Optimization",
  desc: "Compression, quantization, distillation — turning research models into production assets."
}];
const TIMELINE = [{
  period: "2025 · Q3",
  title: "Lab Founded",
  desc: "Research charter, infrastructure, and core domains established."
}, {
  period: "2025 · Q4",
  title: "First Prototypes",
  desc: "Data-efficient learning baselines for agriculture and healthcare."
}, {
  period: "2026 · H1",
  title: "Optimization Stack",
  desc: "Edge-ready model compression toolkit goes internal beta."
}, {
  period: "2026 · H2",
  title: "Open Research",
  desc: "First public papers and partnerships with regional AI labs."
}, {
  period: "2027",
  title: "Continental Platform",
  desc: "Productized research artifacts powering enterprise deployments."
}];
function ResearchPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { eyebrow: "Research Lab", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      "The frontier of ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-purple", children: "resource-aware intelligence" })
    ] }), description: "Independent research, productized rigor. The WorlData Quantum Research Lab studies how intelligence behaves under real-world constraints." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative pb-24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-5 md:grid-cols-2", children: TRACKS.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i * 0.06, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "h-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(t.icon, { className: "h-7 w-7 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-5 font-display text-xl font-semibold", children: t.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: t.desc })
    ] }) }, t.title)) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-6xl px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden rounded-3xl border border-border glass-strong p-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -right-10 -top-10 h-72 w-72 rounded-full bg-primary/30 blur-3xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-10 -left-10 h-72 w-72 rounded-full bg-[#E11D48]/20 blur-3xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid items-center gap-10 md:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Atom, { className: "h-8 w-8 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-4 font-display text-2xl font-semibold sm:text-3xl", children: "Intelligence, engineered for constraint." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-muted-foreground", children: "Our lab studies how intelligence performs when data is scarce, compute is limited, and latency matters. The result: AI systems that thrive where conventional models fail." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NeuralVisual, {})
      ] })
    ] }) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { eyebrow: "Roadmap", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        "Research ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-purple", children: "trajectory" })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 overflow-x-auto pb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex min-w-[900px] gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-0 right-0 top-12 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" }),
        TIMELINE.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i * 0.08, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-64", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-1/2 top-12 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_18px_rgba(168,85,247,0.9)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-20 glass rounded-xl p-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-[0.18em] text-primary", children: t.period }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "mt-2 font-display text-base font-semibold", children: t.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: t.desc })
          ] })
        ] }) }, t.title))
      ] }) })
    ] }) })
  ] });
}
function NeuralVisual() {
  const layers = [4, 6, 6, 3];
  const W = 360, H = 240;
  const colX = (i) => W / (layers.length + 1) * (i + 1);
  const nodes = layers.flatMap((count, li) => Array.from({
    length: count
  }, (_, ni) => ({
    x: colX(li),
    y: H * ((ni + 1) / (count + 1)),
    l: li,
    n: ni
  })));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: `0 0 ${W} ${H}`, className: "h-auto w-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "line", x1: "0", x2: "1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0", stopColor: "#9333EA", stopOpacity: "0.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", stopColor: "#E11D48", stopOpacity: "0.4" })
    ] }) }),
    nodes.map((a, i) => nodes.filter((b) => b.l === a.l + 1).map((b, j) => /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: "url(#line)", strokeWidth: "0.6" }, `${i}-${j}`))),
    nodes.map((n, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: n.x, cy: n.y, r: "3.5", fill: "#A855F7", opacity: 0.9, children: /* @__PURE__ */ jsxRuntimeExports.jsx("animate", { attributeName: "r", values: "3.5;5;3.5", dur: `${2 + i % 3}s`, repeatCount: "indefinite" }) }, i))
  ] });
}
export {
  ResearchPage as component
};
