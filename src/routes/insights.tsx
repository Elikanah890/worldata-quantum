import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Calendar } from "lucide-react";
import { GlassCard, PageHeader, Reveal } from "@/components/ui-bits";

export const Route = createFileRoute("/insights")({
  head: () => ({
    meta: [
      { title: "News & Insights — WorlData Quantum" },
      { name: "description", content: "Latest research notes, perspectives, and announcements from the WorlData Quantum team." },
      { property: "og:title", content: "News & Insights — WorlData Quantum" },
      { property: "og:description", content: "Research notes, perspectives, and announcements." },
      { property: "og:url", content: "/insights" },
    ],
    links: [{ rel: "canonical", href: "/insights" }],
  }),
  component: InsightsPage,
});

const POSTS = [
  {
    date: "October 12, 2025",
    title: "Why Resource-Constrained AI Matters for Africa",
    excerpt: "Most state-of-the-art AI assumes infinite compute and abundant data. The next frontier is building intelligence that thrives under real-world limits.",
    tag: "Research",
  },
  {
    date: "September 28, 2025",
    title: "WorlData Quantum joins Tanzania AI Lab",
    excerpt: "Our partnership with the Tanzania AI Lab marks a new chapter in continental research collaboration and shared infrastructure.",
    tag: "Announcement",
  },
  {
    date: "September 14, 2025",
    title: "The Future of Predictive Agriculture",
    excerpt: "How time-series models, satellite data, and edge inference are reshaping yield prediction for smallholder farms.",
    tag: "Perspective",
  },
];

function InsightsPage() {
  return (
    <>
      <PageHeader
        eyebrow="News & Insights"
        title={<>Notes from the <span className="text-gradient-purple">frontier</span></>}
        description="Long-form perspectives, research updates, and announcements from the WorlData Quantum team."
      />

      <section className="relative pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {POSTS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <GlassCard className="flex h-full flex-col">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-border bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-primary">
                      {p.tag}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar size={12} /> {p.date}
                    </div>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold leading-snug">
                    {p.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm text-muted-foreground">{p.excerpt}</p>
                  <button className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-medium text-primary hover:underline">
                    Read more <ArrowRight size={14} />
                  </button>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
