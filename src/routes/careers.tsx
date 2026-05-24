import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, FlaskConical, MapPin, ArrowUpRight } from "lucide-react";
import { GlassCard, PageHeader, Reveal, SectionHeader } from "@/components/ui-bits";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — WorlData Quantum" },
      { name: "description", content: "Join WorlData Quantum. Research, engineering, and product opportunities at Africa's emerging AI research company." },
      { property: "og:title", content: "Careers — WorlData Quantum" },
      { property: "og:description", content: "Help us build the intelligent future." },
      { property: "og:url", content: "/careers" },
    ],
    links: [{ rel: "canonical", href: "/careers" }],
  }),
  component: CareersPage,
});

const ROLES = [
  { title: "AI Research Intern", type: "Internship · Remote / Mbeya", desc: "Contribute to data-efficient learning research alongside our core team." },
  { title: "Software Engineer (Frontend)", type: "Full-time · Remote", desc: "Ship beautiful, performant interfaces for our intelligent systems." },
  { title: "ML Engineer", type: "Full-time · Remote", desc: "Build, optimize, and deploy production-grade machine learning systems." },
];

function CareersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title={<>Join us in building the <span className="text-gradient-purple">intelligent future</span></>}
        description="We're a small, focused team hiring researchers, engineers, and operators who want to compound real impact."
      />

      {/* Roles */}
      <section className="relative pb-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Open Roles"
              title={<>Current <span className="text-gradient-purple">opportunities</span></>}
            />
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {ROLES.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.06}>
                <GlassCard className="flex h-full flex-col">
                  <Briefcase className="h-7 w-7 text-primary" />
                  <h3 className="mt-5 font-display text-lg font-semibold">{r.title}</h3>
                  <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin size={12} /> {r.type}
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{r.desc}</p>
                  <a
                    href={`mailto:careers@worldataquantum.com?subject=Application — ${encodeURIComponent(r.title)}`}
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#9333EA] to-[#A855F7] px-5 py-2.5 text-sm font-medium text-white transition-transform hover:scale-[1.02]"
                  >
                    Apply <ArrowUpRight size={14} />
                  </a>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Research & Collaboration */}
      <section className="relative py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-border glass-strong p-10 md:p-14">
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/30 blur-3xl" />
              <div className="grid items-center gap-10 md:grid-cols-2">
                <div>
                  <FlaskConical className="h-8 w-8 text-primary" />
                  <h3 className="mt-4 font-display text-3xl font-semibold">
                    Research internships & collaborations
                  </h3>
                  <p className="mt-4 text-muted-foreground">
                    We host research interns and welcome collaboration proposals from universities,
                    independent researchers, and AI labs aligned with our mission.
                  </p>
                </div>
                <div className="flex justify-start md:justify-end">
                  <a
                    href="mailto:research@worldataquantum.com?subject=Research Collaboration"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-6 py-3 text-sm hover:border-primary/50"
                  >
                    Propose a collaboration <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission */}
      <section className="relative pb-24">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          <Reveal>
            <h3 className="font-display text-2xl font-semibold sm:text-3xl">
              Join our mission
            </h3>
            <p className="mt-4 text-muted-foreground">
              We believe the next leap in AI will be defined by how intelligence performs under
              constraint — and built by teams who care about the people it serves.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
