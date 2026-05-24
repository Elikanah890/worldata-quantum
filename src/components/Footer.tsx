import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Mail, MapPin } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-[#070710]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3">
              <Logo className="h-10 w-10" />
              <div>
                <div className="font-display text-lg font-semibold">
                  WorlData <span className="text-gradient-purple">Quantum</span>
                </div>
                <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  AI · Research · Quantum
                </div>
              </div>
            </Link>
            <p className="mt-5 max-w-md text-sm text-muted-foreground">
              Where Data Meets AI and Code Builds the Future. Engineering Africa's intelligent
              future through research-driven AI systems.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.instagram.com/worldata_quantum/"
                target="_blank" rel="noreferrer"
                aria-label="Instagram"
                className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition hover:border-primary hover:text-primary"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/elkanahbaha/"
                target="_blank" rel="noreferrer"
                aria-label="LinkedIn"
                className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition hover:border-primary hover:text-primary"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="mailto:contact@worldataquantum.com"
                aria-label="Email"
                className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition hover:border-primary hover:text-primary"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground">Company</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-foreground">About</Link></li>
              <li><Link to="/leadership" className="hover:text-foreground">Leadership</Link></li>
              <li><Link to="/careers" className="hover:text-foreground">Careers</Link></li>
              <li><Link to="/insights" className="hover:text-foreground">Insights</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground">Explore</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li><Link to="/solutions" className="hover:text-foreground">Solutions</Link></li>
              <li><Link to="/research-lab" className="hover:text-foreground">Research Lab</Link></li>
              <li><Link to="/portfolio" className="hover:text-foreground">Portfolio</Link></li>
              <li><Link to="/partnerships" className="hover:text-foreground">Partnerships</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center">
          <p>© 2026 WorlData Quantum. All rights reserved.</p>
          <div className="flex items-center gap-2"><MapPin size={12} /> Mbeya, Tanzania</div>
        </div>
      </div>
    </footer>
  );
}
