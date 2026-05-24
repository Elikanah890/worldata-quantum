import { createFileRoute } from "@tanstack/react-router";
import { Linkedin, Mail, Briefcase } from "lucide-react";
import { GlassCard, PageHeader, Reveal } from "@/components/ui-bits";
import { AbstractAvatar } from "@/components/AbstractAvatar";

export const Route = createFileRoute("/leadership")({
  head: () => ({
    meta: [
      { title: "Leadership — WorlData Quantum" },
      { name: "description", content: "Meet the executive leadership driving WorlData Quantum's AI research and global strategy." },
      { property: "og:title", content: "Leadership — WorlData Quantum" },
      { property: "og:description", content: "Executive leadership behind WorlData Quantum." },
      { property: "og:url", content: "/leadership" },
    ],
    links: [{ rel: "canonical", href: "/leadership" }],
  }),
  component: LeadershipPage,
});

interface Leader {
  name: string;
  role: string;
  bio: string;
  tags: string[];
  photo?: string;            // path to image in public folder, e.g. "/founder.jpeg"
  social?: { type: "linkedin" | "email"; href: string };
  isPlaceholder?: boolean;   // if true, show AbstractAvatar instead of photo
}

const LEADERS: Leader[] = [
  {
    name: "Elkanah Karera",
    role: "Founder & Chief Executive Officer",
    bio: "Leads vision, AI strategy, systems architecture, and research direction. A multidisciplinary AI researcher building practical intelligence systems for Africa and global markets.",
    tags: ["AI Research", "Systems Architecture", "Strategic Leadership"],
    photo: "/founder.jpeg",
    social: { type: "linkedin", href: "https://www.linkedin.com/in/elkanahbaha/" },
  },
  {
    name: "Anna Petro",
    role: "Co-founder,Chief Finance & Growth Officer",
    bio: "Responsible for financial strategy, business expansion, and sustainable growth. Drives operational excellence and market penetration across Africa.",
    tags: ["Finance", "Business Growth", "Strategic Planning", "Investor Relations"],
    photo: "/co_founder.jpg",
    social: { type: "email", href: "mailto:anna@worldataquantum.com" },
  },
  {
    name: "Leadership Opportunity",
    role: "Future Leadership Position",
    bio: "Strategic technology leadership driving operational excellence and product scale. If you're a visionary leader passionate about African AI, this could be you.",
    tags: ["Operations", "Product", "Growth"],
    social: { type: "email", href: "mailto:careers@worldataquantum.com" },
    isPlaceholder: true,
  },
];

function LeadershipPage() {
  return (
    <>
      <PageHeader
        eyebrow="Executive Leadership"
        title={<>The people behind <span className="text-gradient-purple">WorlData Quantum</span></>}
        description="A focused, multidisciplinary leadership team uniting research, finance, engineering, and strategy."
      />

      <section className="relative pb-32">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {LEADERS.map((leader, idx) => (
              <Reveal key={leader.name} delay={idx * 0.1}>
                <GlassCard className="h-full flex flex-col group hover:border-purple-500/40 transition-all duration-300">
                  {/* Avatar / Photo */}
                  <div className="flex items-start gap-5">
                    {leader.isPlaceholder || !leader.photo ? (
                      <AbstractAvatar seed={leader.name} className="h-20 w-20 shrink-0 rounded-2xl" />
                    ) : (
                      <div className="relative shrink-0">
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-600 to-red-500 blur-md opacity-60 group-hover:opacity-100 transition duration-500" />
                        <img
                          src={leader.photo}
                          alt={leader.name}
                          className="relative h-20 w-20 rounded-2xl object-cover ring-1 ring-white/10"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-semibold">{leader.name}</h3>
                      <div className="mt-1 flex items-center gap-1 text-xs uppercase tracking-[0.18em] text-primary">
                        <Briefcase size={12} />
                        <span>{leader.role}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="mt-5 text-sm text-muted-foreground flex-1">{leader.bio}</p>

                  {/* Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {leader.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border bg-white/5 px-3 py-1 text-xs text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Social / Contact */}
                  <div className="mt-6">
                    {leader.social && (
                      <a
                        href={leader.social.href}
                        target={leader.social.type === "linkedin" ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        aria-label={leader.social.type}
                        className="inline-grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition hover:border-primary hover:text-primary"
                      >
                        {leader.social.type === "linkedin" ? <Linkedin size={15} /> : <Mail size={15} />}
                      </a>
                    )}
                    {leader.isPlaceholder && (
                      <a
                        href="/careers"
                        className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                      >
                        Apply for this role →
                      </a>
                    )}
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}