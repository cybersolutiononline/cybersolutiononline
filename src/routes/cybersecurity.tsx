import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, ArrowLeft, ShieldCheck, Lock, Eye, Server, KeyRound,
  Fingerprint, AlertTriangle, Activity, Layers, CheckCircle2,
  Phone, Mail, Calendar, Radar, Database, UserCheck, FileCheck2,
  Cpu, Bug, Cloud,
} from "lucide-react";
import showcaseImg from "@/assets/showcase-cybersecurity.jpg";
import csLogo from "@/assets/cs-logo.jpg.asset.json";

export const Route = createFileRoute("/cybersecurity")({
  head: () => ({
    meta: [
      { title: "Cybersecurity Solutions in Mauritius — Cyber Solution" },
      { name: "description", content: "Enterprise-grade cybersecurity for Mauritian businesses — threat defense, data protection, access governance and compliance." },
      { property: "og:title", content: "Cybersecurity Solutions in Mauritius — Cyber Solution" },
      { property: "og:description", content: "Enterprise-grade cybersecurity for Mauritian businesses — threat defense, data protection, access governance and compliance." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cybersolutiononline.lovable.app/cybersecurity" },
      { property: "og:image", content: `https://cybersolutiononline.lovable.app${showcaseImg}` },
      { name: "twitter:image", content: `https://cybersolutiononline.lovable.app${showcaseImg}` },
    ],
    links: [{ rel: "canonical", href: "https://cybersolutiononline.lovable.app/cybersecurity" }],
  }),
  component: CybersecurityPage,
});

/* -------- Hooks -------- */
function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setY(window.scrollY));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return y;
}

function useReveal<T extends HTMLElement>(delay = 0) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add("in"), delay);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return ref;
}

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useReveal<HTMLDivElement>(delay);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

/* -------- Page -------- */
function CybersecurityPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <AmbientBackground />
      <Nav />
      <Hero />
      <Challenge />
      <Pillars />
      <WhyUs />
      <CTA />
      <Footer />
    </div>
  );
}

function AmbientBackground() {
  const y = useScrollY();
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div
        className="absolute top-[-10%] left-[-10%] size-[640px] rounded-full bg-gradient-brand opacity-25 blur-[140px] animate-pulse-glow"
        style={{ transform: `translate3d(0, ${y * 0.08}px, 0)` }}
      />
      <div
        className="absolute bottom-[-15%] right-[-10%] size-[560px] rounded-full opacity-30 blur-[140px] animate-pulse-glow"
        style={{
          background: "radial-gradient(circle, oklch(0.85 0.15 205 / 0.6), transparent 70%)",
          transform: `translate3d(0, ${y * -0.06}px, 0)`,
        }}
      />
    </div>
  );
}

function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 glass-strong border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img src={csLogo.url} alt="Cybersolutiononline Eshop Ltd" className="size-9 rounded-lg object-cover ring-1 ring-white/15 group-hover:shadow-cyan transition-shadow" />
          <span className="font-display font-semibold tracking-tight hidden sm:inline">Cybersolutiononline Eshop Ltd</span>
        </Link>
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="size-4" /> Back to home
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  const y = useScrollY();
  return (
    <section className="relative pt-36 pb-28 sm:pt-44 sm:pb-36">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <div className="inline-flex items-center gap-2 glass neon-border px-3 py-1.5 rounded-full text-xs uppercase tracking-[0.2em] text-accent mb-6">
            <ShieldCheck className="size-3.5" /> Enterprise Cybersecurity
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold leading-[1.05] mb-6">
            Your business,{" "}
            <span className="text-[#FACC15] neon-text bg-gradient-to-r from-[#FACC15] via-[#fde68a] to-[#FACC15] bg-clip-text text-transparent animate-border-flow">
              secured
            </span>.
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mb-8">
            Advanced cybersecurity frameworks designed to protect your data, your reputation, and your operational uptime — against the evolving threat landscape.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="https://www.cybersolutiononline.com/contact-us/" target="_blank" rel="noreferrer"
               className="inline-flex items-center gap-2 bg-gradient-brand text-primary-foreground font-semibold px-6 py-3 rounded-full shadow-glow hover:scale-[1.03] transition-transform animate-border-flow">
              <Calendar className="size-4" /> Schedule a Vulnerability Assessment
            </a>
            <a href="tel:+23059691999"
               className="inline-flex items-center gap-2 glass neon-border px-6 py-3 rounded-full font-medium hover:bg-white/10 transition-colors">
              <Phone className="size-4" /> 5969 1999
            </a>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="relative" style={{ transform: `translate3d(0, ${y * -0.04}px, 0)` }}>
            <div className="absolute -inset-6 bg-gradient-brand opacity-30 blur-3xl rounded-3xl animate-pulse-glow" />
            <div className="relative rounded-3xl overflow-hidden neon-border glow-ring shadow-card">
              <img
                src={showcaseImg}
                alt="Cybersecurity operations center with shield hologram and secured server infrastructure"
                className="w-full block"
                loading="eager"
                width={1536}
                height={1024}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-cyan-300/10" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const challenges = [
  { icon: Bug, title: "Evolving threats", desc: "Ransomware, phishing and zero-days targeting SMBs and enterprises alike." },
  { icon: AlertTriangle, title: "Data & reputation risk", desc: "A single breach can erase years of customer trust and regulatory standing." },
  { icon: Eye, title: "Blind operations", desc: "Without 24/7 visibility, attackers dwell for weeks before you notice." },
];

function Challenge() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <div className="text-xs uppercase tracking-[0.25em] text-accent mb-3">The Challenge</div>
            <h2 className="text-3xl sm:text-5xl font-bold leading-tight">
              Today's threat landscape{" "}
              <span className="text-[#FACC15] neon-text">doesn't sleep</span>.
            </h2>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-3 gap-5">
          {challenges.map((c, i) => (
            <Reveal key={c.title} delay={i * 120}>
              <div className="group relative glass neon-border rounded-2xl p-7 h-full hover:bg-white/[0.07] hover:-translate-y-1 transition-all duration-500">
                <div className="size-12 rounded-xl glass-strong grid place-items-center mb-5 group-hover:shadow-cyan transition-all">
                  <c.icon className="size-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                  <AlertTriangle className="size-4 text-[#FACC15]" /> {c.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{c.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const pillars = [
  {
    icon: Radar,
    tag: "Threat Defense",
    title: "Detect and neutralize before impact",
    groups: [
      { icon: ShieldCheck, label: "Perimeter Security", items: ["Next-gen firewalls", "Intrusion detection & prevention", "DNS filtering & web gateway"] },
      { icon: Cpu, label: "Endpoint Protection", items: ["EDR / XDR platforms", "Anti-ransomware", "Patch management"] },
      { icon: Bug, label: "Threat Intelligence", items: ["Real-time threat feeds", "Behavioral analytics", "Proactive threat hunting"] },
    ],
  },
  {
    icon: Database,
    tag: "Data Protection",
    title: "Your data — resilient, encrypted, recoverable",
    groups: [
      { icon: Server, label: "Backup & Disaster Recovery", items: ["Immutable backups (BDR)", "RPO/RTO planning", "Off-site & cloud replication"] },
      { icon: Lock, label: "Encryption", items: ["Data-at-rest encryption", "Data-in-transit (TLS/VPN)", "Encrypted file sharing"] },
      { icon: Cloud, label: "Secure Cloud Storage", items: ["Hardened cloud vaults", "Access-scoped storage", "Retention & compliance controls"] },
    ],
  },
  {
    icon: KeyRound,
    tag: "Access Governance",
    title: "The right identity, the right access",
    groups: [
      { icon: Fingerprint, label: "Multi-Factor Authentication", items: ["MFA everywhere", "Biometric factors", "Passwordless options"] },
      { icon: UserCheck, label: "Identity Management", items: ["SSO / IAM platforms", "Role-based access control", "Privileged access management"] },
      { icon: Lock, label: "Secure Remote Access", items: ["Zero Trust Network Access", "Business VPN", "Session monitoring"] },
    ],
  },
  {
    icon: FileCheck2,
    tag: "Compliance & Audit",
    title: "Prove your posture, meet your standards",
    groups: [
      { icon: FileCheck2, label: "Security Assessments", items: ["Vulnerability scans", "Penetration testing", "Configuration review"] },
      { icon: Activity, label: "Continuous Monitoring", items: ["SIEM & log analytics", "24/7 SOC visibility", "Incident response playbooks"] },
      { icon: CheckCircle2, label: "Standards & Policy", items: ["ISO / NIST alignment", "Data protection policy", "Employee awareness training"] },
    ],
  },
];

function Pillars() {
  const y = useScrollY();
  return (
    <section className="relative py-24 sm:py-32">
      <div
        className="absolute inset-0 grid-bg opacity-25"
        style={{ transform: `translate3d(0, ${y * 0.04}px, 0)` }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <div className="text-xs uppercase tracking-[0.25em] text-accent mb-3">Cybersecurity Pillars</div>
            <h2 className="text-3xl sm:text-5xl font-bold leading-tight">
              A complete defense stack,{" "}
              <span className="text-[#FACC15] neon-text">tuned to your risk</span>.
            </h2>
          </div>
        </Reveal>
        <div className="space-y-6">
          {pillars.map((p, i) => (
            <Reveal key={p.tag} delay={i * 100}>
              <div className="group relative glass neon-border rounded-2xl p-8 overflow-hidden hover:bg-white/[0.06] transition-all duration-500">
                <div className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-brand blur-2xl -z-10" />
                <div className="flex items-start gap-4 mb-7">
                  <div className="size-12 rounded-xl glass-strong grid place-items-center shrink-0 group-hover:shadow-cyan transition-all">
                    <p.icon className="size-6 text-accent" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.2em] text-accent mb-1">{p.tag}</div>
                    <h3 className="text-2xl font-semibold">{p.title}</h3>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {p.groups.map((g) => (
                    <div key={g.label} className="glass-strong rounded-xl p-5 hover:shadow-cyan transition-shadow">
                      <div className="flex items-center gap-2 mb-3 text-sm font-semibold">
                        <g.icon className="size-4 text-accent" /> {g.label}
                      </div>
                      <ul className="space-y-1.5">
                        {g.items.map((it) => (
                          <li key={it} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle2 className="size-3.5 text-accent shrink-0" /> {it}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const reasons = [
  { icon: Radar, title: "Proactive, not reactive", desc: "We hunt vulnerabilities before they become liabilities — not after the breach." },
  { icon: Layers, title: "Tailored defense", desc: "Every business has a different risk profile. We build a roadmap matched to your industry." },
  { icon: Activity, title: "Managed vigilance", desc: "With our IT Managed Services, gain a dedicated security partner monitoring 24/7." },
];

function WhyUs() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <div className="text-xs uppercase tracking-[0.25em] text-accent mb-3">Why Cybersolutiononline?</div>
            <h2 className="text-3xl sm:text-5xl font-bold leading-tight">
              Trust-first security,{" "}
              <span className="text-[#FACC15] neon-text">built around your business</span>.
            </h2>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-3 gap-5">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 100}>
              <div className="group relative glass neon-border rounded-2xl p-7 h-full hover:bg-white/[0.07] hover:-translate-y-1 transition-all duration-500">
                <div className="size-12 rounded-xl glass-strong grid place-items-center mb-5 group-hover:shadow-cyan transition-all">
                  <r.icon className="size-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-1">{r.title}</h3>
                <p className="text-muted-foreground text-sm">{r.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  const y = useScrollY();
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="relative glass-strong neon-border rounded-3xl p-10 sm:p-14 text-center overflow-hidden">
            <div
              className="absolute -inset-10 bg-gradient-brand opacity-30 blur-3xl -z-10 animate-pulse-glow"
              style={{ transform: `translate3d(0, ${y * -0.03}px, 0)` }}
            />
            <div className="inline-flex items-center gap-2 glass px-3 py-1.5 rounded-full text-xs uppercase tracking-[0.2em] text-accent mb-6">
              <ShieldCheck className="size-3.5" /> Peace of mind, on demand
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold leading-tight mb-4">
              Don't leave your security{" "}
              <span className="text-[#FACC15] neon-text">to chance</span>.
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Talk to a security expert about your environment, your risks and your compliance goals. We'll design a defense strategy that fits — and a plan that scales.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href="https://www.cybersolutiononline.com/contact-us/" target="_blank" rel="noreferrer"
                 className="inline-flex items-center gap-2 bg-gradient-brand text-primary-foreground font-semibold px-7 py-3.5 rounded-full shadow-glow hover:scale-[1.03] transition-transform animate-border-flow">
                <Calendar className="size-4" /> Talk to a Security Expert <ArrowRight className="size-4" />
              </a>
              <a href="tel:+23059691999" className="inline-flex items-center gap-2 glass neon-border px-6 py-3.5 rounded-full font-medium hover:bg-white/10 transition-colors">
                <Phone className="size-4" /> Call 5969 1999
              </a>
              <a href="mailto:info@cybersolutiononline.com" className="inline-flex items-center gap-2 glass neon-border px-6 py-3.5 rounded-full font-medium hover:bg-white/10 transition-colors">
                <Mail className="size-4" /> Email us
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div>© {new Date().getFullYear()} Cybersolutiononline Eshop Ltd. All rights reserved.</div>
        <div className="flex items-center gap-4">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <a href="https://www.cybersolutiononline.com/our-services/" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">All Services</a>
          <a href="https://www.cybersolutiononline.com/contact-us/" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
