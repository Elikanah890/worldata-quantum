import { I as jsxRuntimeExports, Q as reactExports } from "./server-CZOKLWz3.mjs";
import { m as motion, b as Logo, L as Link, d as createLucideIcon } from "./router-CcbGhdh5.mjs";
import { R as Reveal, S as SectionHeader, G as GlassCard } from "./ui-bits-k3cKnjiO.mjs";
import { A as ArrowRight } from "./arrow-right-BfLoD4-5.mjs";
import { B as Brain, D as Database, C as ChartLine } from "./database-CclxIZ_z.mjs";
import { A as Atom } from "./atom-BcWbrCN4.mjs";
import { E as Earth } from "./earth-C93py3xs.mjs";
import { S as Sparkles } from "./sparkles-C5AhbRDK.mjs";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const ShieldCheck = createLucideIcon("shield-check", __iconNode$1);
const __iconNode = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
function ParticleField({ density = 60, connect = true }) {
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf = 0;
    let particles = [];
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
    };
    const init = () => {
      particles = Array.from({ length: density }, () => ({
        x: Math.random() * canvas.offsetWidth,
        y: Math.random() * canvas.offsetHeight,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.6 + 0.4
      }));
    };
    const draw = () => {
      const w = canvas.offsetWidth, h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(168, 85, 247, 0.7)";
        ctx.fill();
      }
      if (connect) {
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const d = Math.hypot(dx, dy);
            if (d < 120) {
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.strokeStyle = `rgba(147, 51, 234, ${0.18 * (1 - d / 120)})`;
              ctx.lineWidth = 0.6;
              ctx.stroke();
            }
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    resize();
    init();
    draw();
    const onResize = () => {
      resize();
      init();
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [density, connect]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("canvas", { ref, className: "absolute inset-0 h-full w-full" });
}
function CountUp({ to, suffix = "", duration = 1800 }) {
  const [value, setValue] = reactExports.useState(0);
  const ref = reactExports.useRef(null);
  const started = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setValue(Math.round(to * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.3 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to, duration]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { ref, children: [
    value,
    suffix
  ] });
}
const METRICS = [{
  value: 12,
  suffix: "+",
  label: "AI Research Domains"
}, {
  value: 9,
  suffix: "",
  label: "Sector Solutions"
}, {
  value: 24,
  suffix: "+",
  label: "Innovation Projects"
}, {
  value: 6,
  suffix: "",
  label: "Strategic Growth Areas"
}];
const SOLUTIONS_PREVIEW = [{
  icon: Brain,
  title: "Applied AI Research",
  desc: "From hypothesis to production-grade intelligent systems."
}, {
  icon: Database,
  title: "Machine Learning Systems",
  desc: "Scalable ML pipelines built for emerging markets."
}, {
  icon: ChartLine,
  title: "Predictive Analytics",
  desc: "Forecasting models that turn data into foresight."
}, {
  icon: Atom,
  title: "Quantum-Inspired Compute",
  desc: "Optimization for resource-constrained environments."
}, {
  icon: ShieldCheck,
  title: "Governance Intelligence",
  desc: "Ethical AI frameworks for trusted decision systems."
}, {
  icon: Earth,
  title: "Continental Platforms",
  desc: "Africa-first products with global engineering rigor."
}];
function HomePage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative isolate overflow-hidden pt-32 pb-24 md:pt-44 md:pb-32", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 -z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ParticleField, { density: 70 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-1/2 top-24 -z-10 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-primary/20 blur-[140px]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 -z-10 grid-bg opacity-20" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl px-6 text-center lg:px-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
          opacity: 0,
          scale: 0.9
        }, animate: {
          opacity: 1,
          scale: 1
        }, transition: {
          duration: 0.8
        }, className: "mx-auto mb-6 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Logo, { className: "h-20 w-20", glow: true }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
          opacity: 0,
          y: 20
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          duration: 0.6,
          delay: 0.05
        }, className: "mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-semibold tracking-tight text-gradient-purple sm:text-3xl", children: "WorlData Quantum" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 20
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          duration: 0.6,
          delay: 0.1
        }, className: "mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-[#E11D48] shadow-[0_0_8px_rgba(225,29,72,0.9)]" }),
          "AI · Research · Quantum Systems"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.h1, { initial: {
          opacity: 0,
          y: 30
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          duration: 0.8,
          delay: 0.2
        }, className: "font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl", children: [
          "Engineering Africa's ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", { className: "hidden md:block" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-purple", children: "Intelligent Future" }),
          " Through",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", { className: "hidden md:block" }),
          " Data, AI, and Quantum Innovation"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { initial: {
          opacity: 0,
          y: 20
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          duration: 0.8,
          delay: 0.4
        }, className: "mx-auto mt-7 max-w-2xl text-base text-muted-foreground sm:text-lg", children: "WorlData Quantum develops research-driven AI systems that transform industries, solve complex societal challenges, and build scalable intelligent solutions for Africa and the world." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 20
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          duration: 0.8,
          delay: 0.55
        }, className: "mt-10 flex flex-wrap items-center justify-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/solutions", className: "group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#9333EA] to-[#A855F7] px-6 py-3 text-sm font-medium text-white shadow-[0_0_40px_rgba(147,51,234,0.5)] transition-transform hover:scale-[1.03]", children: [
            "Explore Solutions",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16, className: "transition-transform group-hover:translate-x-0.5" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-6 py-3 text-sm font-medium text-foreground backdrop-blur transition hover:border-primary/50 hover:bg-white/10", children: "Partner With Us" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { initial: {
          opacity: 0
        }, animate: {
          opacity: 1
        }, transition: {
          duration: 0.8,
          delay: 0.7
        }, className: "mt-8 text-xs uppercase tracking-[0.2em] text-muted-foreground", children: "Where Data Meets AI and Code Builds the Future" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mt-20 max-w-6xl px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4 md:grid-cols-4", children: METRICS.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i * 0.08, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-6 text-center backdrop-blur-sm transition-all hover:border-primary/30", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-4xl font-semibold text-gradient-purple sm:text-5xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CountUp, { to: m.value, suffix: m.suffix }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-xs uppercase tracking-[0.18em] text-muted-foreground", children: m.label })
      ] }) }, m.label)) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "solutions", className: "relative py-24 md:py-32", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { eyebrow: "What We Build", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        "Intelligent systems for ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-purple", children: "real-world impact" })
      ] }), description: "A research-led portfolio spanning applied machine learning, predictive analytics, and quantum-inspired optimization." }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3", children: SOLUTIONS_PREVIEW.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i * 0.05, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "h-full transition-all hover:border-primary/30 hover:shadow-xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { className: "h-7 w-7 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-5 font-display text-lg font-semibold", children: s.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: s.desc })
      ] }) }, s.title)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/solutions", className: "inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline", children: [
        "View all solutions ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14 })
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-6xl px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden rounded-3xl border border-border glass-strong p-10 md:p-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/30 blur-3xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-[#E11D48]/20 blur-3xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative grid gap-10 lg:grid-cols-2 lg:items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-8 w-8 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-5 font-display text-3xl font-semibold sm:text-4xl", children: [
            "Research-grade rigor. ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            " Production-grade systems."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-muted-foreground", children: "We build at the intersection of academic research and enterprise reliability — delivering intelligent infrastructure that scales across continents." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/research-lab", className: "rounded-full border border-border px-5 py-2 text-sm hover:border-primary/50", children: "Research Lab" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/partnerships", className: "rounded-full bg-gradient-to-r from-[#9333EA] to-[#A855F7] px-5 py-2 text-sm text-white", children: "Investment & Partnerships" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: [{
          icon: Zap,
          label: "Data-efficient learning"
        }, {
          icon: Brain,
          label: "Applied AI research"
        }, {
          icon: Atom,
          label: "Quantum-inspired methods"
        }, {
          icon: ShieldCheck,
          label: "Ethical intelligence"
        }].map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-xl p-5 transition-all hover:border-primary/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(p.icon, { className: "h-5 w-5 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 text-sm font-medium", children: p.label })
        ] }, p.label)) })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-4xl px-6 text-center lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Reveal, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-3xl font-semibold sm:text-5xl", children: [
        "Let's build the ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-purple", children: "intelligent future" }),
        " together."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-muted-foreground", children: "Investors, governments, research institutions, and enterprises shaping tomorrow with WorlData Quantum." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/contact", className: "mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#9333EA] to-[#A855F7] px-7 py-3.5 text-sm font-medium text-white shadow-[0_0_40px_rgba(147,51,234,0.5)] transition-transform hover:scale-[1.03]", children: [
        "Contact Us ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
      ] })
    ] }) }) })
  ] });
}
export {
  HomePage as component
};
