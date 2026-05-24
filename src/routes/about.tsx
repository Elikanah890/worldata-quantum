import { createFileRoute, Link } from "@tanstack/react-router";
import { Linkedin, Target, Telescope, Sparkles, Calendar, MapPin, Mail, TrendingUp, Award, Users, Rocket } from "lucide-react";
import { GlassCard, PageHeader, Reveal, SectionHeader } from "@/components/ui-bits";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — WorlData Quantum" },
      { name: "description", content: "Discover the story, mission, and values behind WorlData Quantum — an Africa-rooted AI research company with global ambition." },
      { property: "og:title", content: "About — WorlData Quantum" },
      { property: "og:description", content: "An Africa-rooted AI research company with global ambition." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const VALUES = [
  "Innovation", "Integrity", "Excellence", "Ethical Intelligence",
  "Collaboration", "Sustainability", "Human-Centered Technology",
];

const TIMELINE = [
  { year: "2025", title: "Company Founded", description: "WorlData Quantum established in Mbeya, Tanzania.", icon: Rocket },
  { year: "2025", title: "Research Initiatives", description: "First applied AI research projects launched in agriculture and education.", icon: Award },
  { year: "2026", title: "Product Development", description: "Commercial AI platforms under development for finance and healthcare.", icon: TrendingUp },
  { year: "2027", title: "Pan-African Expansion", description: "Strategic partnerships and deployment across key African markets.", icon: Users },
];

function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Company"
        title={<>Built in Africa. <span className="text-gradient-purple">Engineered for the world.</span></>}
        description="WorlData Quantum exists to bring research-grade artificial intelligence to the markets that need it most — and to prove that the next frontier of intelligence will be built from emerging economies."
      />

      {/* Mission & Vision */}
      <section className="relative pb-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal>
              <GlassCard className="h-full" hover={false}>
                <Target className="h-7 w-7 text-primary" />
                <h3 className="mt-5 font-display text-2xl font-semibold">Mission</h3>
                <p className="mt-3 text-muted-foreground">
                  To leverage AI, data science, and intelligent systems to solve real societal and
                  business challenges through scalable innovation.
                </p>
              </GlassCard>
            </Reveal>
            <Reveal delay={0.1}>
              <GlassCard className="h-full" hover={false}>
                <Telescope className="h-7 w-7 text-primary" />
                <h3 className="mt-5 font-display text-2xl font-semibold">Vision</h3>
                <p className="mt-3 text-muted-foreground">
                  To become Africa's leading AI research and intelligent systems company with global
                  technological impact.
                </p>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Leadership Team - Two Founders */}
      <section className="relative py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Leadership Team"
              title={<>The minds behind <span className="text-gradient-purple">WorlData Quantum</span></>}
              description="A multidisciplinary team uniting AI research, finance, and growth strategy."
            />
          </Reveal>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {/* Elkanah Karera */}
            <Reveal delay={0.05}>
              <div className="group rounded-3xl border border-border glass-strong p-6 transition-all hover:border-primary/30">
                <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-6">
                  <div className="relative shrink-0">
                    <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-purple-600 to-red-500 blur-md opacity-0 group-hover:opacity-70 transition duration-500" />
                    <img
                      src="/founder.jpeg"
                      alt="Elkanah Karera"
                      className="relative h-28 w-28 rounded-2xl object-cover ring-1 ring-white/10"
                    />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.22em] text-primary">Founder & CEO</div>
                    <h3 className="mt-2 font-display text-2xl font-semibold">Elkanah Karera</h3>
                    <p className="mt-3 text-sm text-muted-foreground">
                      AI researcher and systems innovator building practical intelligence systems for Africa and global markets.
                    </p>
                    <div className="mt-4">
                      <a
                        href="https://www.linkedin.com/in/elkanahbaha/"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs transition hover:border-primary/50 hover:bg-primary/10"
                      >
                        <Linkedin size={12} /> LinkedIn
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Anna Petro */}
            <Reveal delay={0.1}>
              <div className="group rounded-3xl border border-border glass-strong p-6 transition-all hover:border-primary/30">
                <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-6">
                  <div className="relative shrink-0">
                    <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-purple-600 to-red-500 blur-md opacity-0 group-hover:opacity-70 transition duration-500" />
                    <img
                      src="/co_founder.jpg"
                      alt="Anna Petro"
                      className="relative h-28 w-28 rounded-2xl object-cover ring-1 ring-white/10"
                    />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.22em] text-primary">Co-founder & Chief Finance & Growth Officer</div>
                    <h3 className="mt-2 font-display text-2xl font-semibold">Anna Petro</h3>
                    <p className="mt-3 text-sm text-muted-foreground">
                      Responsible for financial strategy, business expansion, and sustainable growth across Africa.
                    </p>
                    <div className="mt-4">
                      <a
                        href="mailto:anna@worldataquantum.com"
                        className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs transition hover:border-primary/50 hover:bg-primary/10"
                      >
                        <Mail size={12} /> Email
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Our Journey"
              title={<>Company <span className="text-gradient-purple">Timeline</span></>}
              description="From founding to future milestones — shaping Africa's AI landscape."
            />
          </Reveal>

          <div className="mt-14 relative">
            {/* Vertical line for desktop */}
            <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-primary/50 to-transparent hidden md:block" />
            
            <div className="space-y-8">
              {TIMELINE.map((item, idx) => (
                <Reveal key={idx} delay={idx * 0.1}>
                  <div className={`relative flex flex-col md:flex-row md:items-center gap-6 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    {/* Timeline dot */}
                    <div className="absolute left-4 top-0 md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-900/50 border border-purple-500/50 backdrop-blur">
                        <item.icon className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                    
                    {/* Content card */}
                    <div className={`ml-14 md:ml-0 w-full md:w-[calc(50%-2rem)] ${idx % 2 === 0 ? 'md:pr-8' : 'md:pl-8 md:ml-auto'}`}>
                      <GlassCard className="p-6">
                        <div className="text-xs uppercase tracking-[0.2em] text-primary">{item.year}</div>
                        <h3 className="mt-2 font-display text-xl font-semibold">{item.title}</h3>
                        <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                      </GlassCard>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Office Location with Map */}
      <section className="relative py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Our Base"
              title={<><span className="text-gradient-purple">Where</span> we operate</>}
              description="Rooted in Mbeya, Tanzania — serving Africa and the world."
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-14 grid gap-8 md:grid-cols-2">
              {/* Address and details */}
              <div className="flex flex-col justify-center">
                <div className="flex items-start gap-4">
                  <MapPin className="h-8 w-8 text-primary shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display text-2xl font-semibold">Mbeya, Tanzania</h3>
                    <p className="mt-2 text-muted-foreground">
                      Our headquarters is located in the heart of Mbeya, strategically positioned to drive AI innovation across East Africa.
                    </p>
                    <p className="mt-4 text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">Business hours:</span> Monday–Friday, 9:00 AM – 6:00 PM (EAT)
                    </p>
                    <div className="mt-6">
                      <a
                        href="https://maps.google.com/?q=Mbeya,Tanzania"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#9333EA] to-[#A855F7] px-5 py-2 text-sm font-medium text-white shadow transition hover:scale-[1.02]"
                      >
                        View on Google Maps <MapPin size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Preview (OpenStreetMap static image) */}
              <div className="relative overflow-hidden rounded-2xl border border-border shadow-xl">
                <img
                  src="https://static.openstreetmap.org/staticmap.php?size=600x300&bbox=32.5,-9.2,34.5,-8.5&marker=33.5,-8.9"
                  alt="Map of Mbeya, Tanzania"
                  className="h-full w-full object-cover transition-transform hover:scale-105 duration-500"
                  loading="lazy"
                />
                <div className="absolute bottom-3 right-3 rounded-md bg-black/70 px-2 py-1 text-[10px] text-white backdrop-blur">
                  OpenStreetMap
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Values */}
      <section className="relative py-24">
        <div className="mx-auto max-w-5xl px-6 text-center lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Core Values"
              title={<>What we <span className="text-gradient-purple">stand for</span></>}
            />
          </Reveal>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {VALUES.map((v, i) => (
              <Reveal key={v} delay={i * 0.04}>
                <div className="group inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-5 py-2.5 text-sm text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:text-foreground hover:shadow-[0_0_24px_rgba(147,51,234,0.3)]">
                  <Sparkles size={13} className="text-primary" /> {v}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}