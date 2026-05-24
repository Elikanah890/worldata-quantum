import { I as jsxRuntimeExports } from "./server-CZOKLWz3.mjs";
import { P as PageHeader, R as Reveal, G as GlassCard } from "./ui-bits-k3cKnjiO.mjs";
import { B as Briefcase } from "./briefcase-ChSvnC_a.mjs";
import { a as Linkedin, M as Mail } from "./router-CcbGhdh5.mjs";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function AbstractAvatar({ seed, className = "" }) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = h * 31 + seed.charCodeAt(i) >>> 0;
  const hue1 = h % 360;
  const hue2 = (hue1 + 60) % 360;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `relative overflow-hidden ${className}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0",
        style: {
          background: `radial-gradient(circle at 30% 30%, hsl(${hue1} 90% 60% / 0.9), transparent 55%), radial-gradient(circle at 70% 70%, hsl(${hue2} 85% 55% / 0.8), transparent 55%), linear-gradient(135deg, #0F172A, #1E1B4B)`
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 100 100", className: "relative h-full w-full opacity-50 mix-blend-screen", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: `g-${seed}`, x1: "0", x2: "1", y1: "0", y2: "1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0", stopColor: "#A855F7", stopOpacity: "0.7" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", stopColor: "#E11D48", stopOpacity: "0.5" })
      ] }) }),
      Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "circle",
        {
          cx: 20 + (h >> i * 3) % 60,
          cy: 20 + (h >> i * 2 + 1) % 60,
          r: 3 + (h >> i) % 10,
          fill: "none",
          stroke: `url(#g-${seed})`,
          strokeWidth: "0.5"
        },
        i
      ))
    ] })
  ] });
}
const LEADERS = [{
  name: "Elkanah Karera",
  role: "Founder & Chief Executive Officer",
  bio: "Leads vision, AI strategy, systems architecture, and research direction. A multidisciplinary AI researcher building practical intelligence systems for Africa and global markets.",
  tags: ["AI Research", "Systems Architecture", "Strategic Leadership"],
  photo: "/founder.jpeg",
  social: {
    type: "linkedin",
    href: "https://www.linkedin.com/in/elkanahbaha/"
  }
}, {
  name: "Anna Petro",
  role: "Co-founder,Chief Finance & Growth Officer",
  bio: "Responsible for financial strategy, business expansion, and sustainable growth. Drives operational excellence and market penetration across Africa.",
  tags: ["Finance", "Business Growth", "Strategic Planning", "Investor Relations"],
  photo: "/co_founder.jpg",
  social: {
    type: "email",
    href: "mailto:anna@worldataquantum.com"
  }
}, {
  name: "Leadership Opportunity",
  role: "Future Leadership Position",
  bio: "Strategic technology leadership driving operational excellence and product scale. If you're a visionary leader passionate about African AI, this could be you.",
  tags: ["Operations", "Product", "Growth"],
  social: {
    type: "email",
    href: "mailto:careers@worldataquantum.com"
  },
  isPlaceholder: true
}];
function LeadershipPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { eyebrow: "Executive Leadership", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      "The people behind ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-purple", children: "WorlData Quantum" })
    ] }), description: "A focused, multidisciplinary leadership team uniting research, finance, engineering, and strategy." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative pb-32", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-6xl px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3", children: LEADERS.map((leader, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: idx * 0.1, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "h-full flex flex-col group hover:border-purple-500/40 transition-all duration-300", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-5", children: [
        leader.isPlaceholder || !leader.photo ? /* @__PURE__ */ jsxRuntimeExports.jsx(AbstractAvatar, { seed: leader.name, className: "h-20 w-20 shrink-0 rounded-2xl" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-600 to-red-500 blur-md opacity-60 group-hover:opacity-100 transition duration-500" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: leader.photo, alt: leader.name, className: "relative h-20 w-20 rounded-2xl object-cover ring-1 ring-white/10" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: leader.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex items-center gap-1 text-xs uppercase tracking-[0.18em] text-primary", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { size: 12 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: leader.role })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-sm text-muted-foreground flex-1", children: leader.bio }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 flex flex-wrap gap-2", children: leader.tags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full border border-border bg-white/5 px-3 py-1 text-xs text-muted-foreground", children: tag }, tag)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6", children: [
        leader.social && /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: leader.social.href, target: leader.social.type === "linkedin" ? "_blank" : void 0, rel: "noopener noreferrer", "aria-label": leader.social.type, className: "inline-grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition hover:border-primary hover:text-primary", children: leader.social.type === "linkedin" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Linkedin, { size: 15 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 15 }) }),
        leader.isPlaceholder && /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/careers", className: "inline-flex items-center gap-2 text-sm text-primary hover:underline", children: "Apply for this role →" })
      ] })
    ] }) }, leader.name)) }) }) })
  ] });
}
export {
  LeadershipPage as component
};
