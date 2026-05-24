import { I as jsxRuntimeExports } from "./server-CZOKLWz3.mjs";
import { m as motion } from "./router-CcbGhdh5.mjs";
function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `mx-auto max-w-3xl ${align === "center" ? "text-center" : "text-left"}`, children: [
    eyebrow && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(168,85,247,0.9)]" }),
      eyebrow
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl", children: title }),
    description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-base text-muted-foreground sm:text-lg", children: description })
  ] });
}
function GlassCard({
  children,
  className = "",
  hover = true
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `group relative overflow-hidden rounded-2xl glass p-6 transition-all duration-300 ${hover ? "hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_0_40px_rgba(147,51,234,0.25)]" : ""} ${className}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100",
            style: { background: "linear-gradient(135deg, rgba(147,51,234,0.12), transparent 50%)" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", children })
      ]
    }
  );
}
function Reveal({ children, delay = 0 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-80px" },
      transition: { duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] },
      children
    }
  );
}
function PageHeader({
  eyebrow,
  title,
  description
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid-bg opacity-30" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-1/2 top-20 -z-10 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-5xl px-6 text-center lg:px-8", children: [
      eyebrow && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(168,85,247,0.9)]" }),
        eyebrow
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl", children: title }),
      description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg", children: description })
    ] })
  ] });
}
export {
  GlassCard as G,
  PageHeader as P,
  Reveal as R,
  SectionHeader as S
};
