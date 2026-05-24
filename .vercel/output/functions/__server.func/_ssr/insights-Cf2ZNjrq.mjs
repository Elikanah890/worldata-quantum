import { I as jsxRuntimeExports } from "./server-CZOKLWz3.mjs";
import { P as PageHeader, R as Reveal, G as GlassCard } from "./ui-bits-k3cKnjiO.mjs";
import { d as createLucideIcon } from "./router-CcbGhdh5.mjs";
import { A as ArrowRight } from "./arrow-right-BfLoD4-5.mjs";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode);
const POSTS = [{
  date: "October 12, 2025",
  title: "Why Resource-Constrained AI Matters for Africa",
  excerpt: "Most state-of-the-art AI assumes infinite compute and abundant data. The next frontier is building intelligence that thrives under real-world limits.",
  tag: "Research"
}, {
  date: "September 28, 2025",
  title: "WorlData Quantum joins Tanzania AI Lab",
  excerpt: "Our partnership with the Tanzania AI Lab marks a new chapter in continental research collaboration and shared infrastructure.",
  tag: "Announcement"
}, {
  date: "September 14, 2025",
  title: "The Future of Predictive Agriculture",
  excerpt: "How time-series models, satellite data, and edge inference are reshaping yield prediction for smallholder farms.",
  tag: "Perspective"
}];
function InsightsPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { eyebrow: "News & Insights", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      "Notes from the ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-purple", children: "frontier" })
    ] }), description: "Long-form perspectives, research updates, and announcements from the WorlData Quantum team." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative pb-32", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-5 md:grid-cols-2 lg:grid-cols-3", children: POSTS.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i * 0.06, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "flex h-full flex-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full border border-border bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-primary", children: p.tag }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 12 }),
          " ",
          p.date
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-5 font-display text-xl font-semibold leading-snug", children: p.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 flex-1 text-sm text-muted-foreground", children: p.excerpt }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "mt-6 inline-flex items-center gap-1.5 self-start text-sm font-medium text-primary hover:underline", children: [
        "Read more ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14 })
      ] })
    ] }) }, p.title)) }) }) })
  ] });
}
export {
  InsightsPage as component
};
