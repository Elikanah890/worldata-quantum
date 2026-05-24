import { I as jsxRuntimeExports } from "./server-CZOKLWz3.mjs";
import { P as PageHeader, R as Reveal, S as SectionHeader, G as GlassCard } from "./ui-bits-k3cKnjiO.mjs";
import { B as Briefcase } from "./briefcase-ChSvnC_a.mjs";
import { c as MapPin } from "./router-CcbGhdh5.mjs";
import { A as ArrowUpRight } from "./arrow-up-right-B5d3j0Cb.mjs";
import { F as FlaskConical } from "./flask-conical-BEFgQWot.mjs";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const ROLES = [{
  title: "AI Research Intern",
  type: "Internship · Remote / Mbeya",
  desc: "Contribute to data-efficient learning research alongside our core team."
}, {
  title: "Software Engineer (Frontend)",
  type: "Full-time · Remote",
  desc: "Ship beautiful, performant interfaces for our intelligent systems."
}, {
  title: "ML Engineer",
  type: "Full-time · Remote",
  desc: "Build, optimize, and deploy production-grade machine learning systems."
}];
function CareersPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { eyebrow: "Careers", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      "Join us in building the ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-purple", children: "intelligent future" })
    ] }), description: "We're a small, focused team hiring researchers, engineers, and operators who want to compound real impact." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative pb-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { eyebrow: "Open Roles", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        "Current ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-purple", children: "opportunities" })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-14 grid gap-5 md:grid-cols-3", children: ROLES.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i * 0.06, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "flex h-full flex-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "h-7 w-7 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-5 font-display text-lg font-semibold", children: r.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex items-center gap-1 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 12 }),
          " ",
          r.type
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: r.desc }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `mailto:careers@worldataquantum.com?subject=Application — ${encodeURIComponent(r.title)}`, className: "mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#9333EA] to-[#A855F7] px-5 py-2.5 text-sm font-medium text-white transition-transform hover:scale-[1.02]", children: [
          "Apply ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { size: 14 })
        ] })
      ] }) }, r.title)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-6xl px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden rounded-3xl border border-border glass-strong p-10 md:p-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/30 blur-3xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid items-center gap-10 md:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "h-8 w-8 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-4 font-display text-3xl font-semibold", children: "Research internships & collaborations" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-muted-foreground", children: "We host research interns and welcome collaboration proposals from universities, independent researchers, and AI labs aligned with our mission." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-start md:justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "mailto:research@worldataquantum.com?subject=Research Collaboration", className: "inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-6 py-3 text-sm hover:border-primary/50", children: [
          "Propose a collaboration ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { size: 14 })
        ] }) })
      ] })
    ] }) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative pb-24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-3xl px-6 text-center lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Reveal, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl font-semibold sm:text-3xl", children: "Join our mission" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-muted-foreground", children: "We believe the next leap in AI will be defined by how intelligence performs under constraint — and built by teams who care about the people it serves." })
    ] }) }) })
  ] });
}
export {
  CareersPage as component
};
