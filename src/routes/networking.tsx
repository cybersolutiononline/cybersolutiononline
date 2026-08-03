import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, ArrowLeft, Wifi, Network, ShieldCheck, Activity,
  Cable, Gauge, CheckCircle2, AlertTriangle,
  Clock, ShieldAlert, Phone, Mail, Calendar,
} from "lucide-react";
import showcaseImg from "@/assets/showcase-network.jpg.asset.json";
import csLogo from "@/assets/cs-logo.jpg.asset.json";

export const Route = createFileRoute("/networking")({
  head: () => ({
    meta: [
      { title: "Networking Solutions in Mauritius — Cyber Solution" },
      { name: "description", content: "Enterprise Wi-Fi, structured cabling, switching, firewalls and 24/7 monitoring for Mauritian businesses." },
      { property: "og:title", content: "Networking Solutions in Mauritius — Cyber Solution" },
      { property: "og:description", content: "Enterprise Wi-Fi, structured cabling, switching, firewalls and 24/7 monitoring for Mauritian businesses." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cybersolutiononline.lovable.app/networking" },
      { property: "og:image", content: `https://cybersolutiononline.lovable.app${showcaseImg.url}` },
      { name: "twitter:image", content: `https://cybersolutiononline.lovable.app${showcaseImg.url}` },
    ],
    links: [{ rel: "canonical", href: "https://cybersolutiononline.lovable.app/networking" }],
     scripts: [{ type: "application/ld+json", children: "{\"@context\": \"https://schema.org\", \"@type\": \"Service\", \"name\": \"Business Networking Solutions\", \"description\": \"Enterprise Wi-Fi, structured cabling, firewalls, VPNs and proactive network monitoring for Mauritian businesses.\", \"serviceType\": \"Business Networking Solutions\", \"areaServed\": \"Mauritius\", \"url\": \"https://cybersolutiononline.lovable.app/networking\", \"provider\": {\"@type\": \"Organization\", \"name\": \"Cybersolutiononline Eshop Ltd\", \"url\": \"https://cybersolutiononline.lovable.app/\", \"telephone\": \"+230 5969 1999\", \"email\": \"info@cybersolutiononline.com\"}}" }],
  }),
  component: NetworkingPage,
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
function NetworkingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <AmbientBackground />
      <Nav />
      <Hero />
      <Challenge />
      <Solutions />
      <Process />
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
            <Wifi className="size-3.5" /> Networking Solutions
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold leading-[1.05] mb-6">
            Networks built for{" "}
            <span className="text-[#FACC15] neon-text bg-gradient-to-r from-[#FACC15] via-[#fde68a] to-[#FACC15] bg-clip-text text-transparent animate-border-flow">
              uptime, speed and security
            </span>.
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mb-8">
            End-to-end network design, deployment and management for businesses in Mauritius — from structured cabling to high-density Wi-Fi, firewalls and 24/7 monitoring.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="https://www.cybersolutiononline.com/contact-us/" target="_blank" rel="noreferrer"
               className="inline-flex items-center gap-2 bg-gradient-brand text-primary-foreground font-semibold px-6 py-3 rounded-full shadow-glow hover:scale-[1.03] transition-transform animate-border-flow">
              <Calendar className="size-4" /> Book a Consultation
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
                src={showcaseImg.url}
                alt="Enterprise network infrastructure diagram"
                className="w-full block"
                loading="eager"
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
  { icon: Clock, title: "Costly downtime", desc: "Every minute offline disrupts sales, productivity and customer trust." },
  { icon: ShieldAlert, title: "Security gaps", desc: "Unsegmented networks and weak firewalls expose business-critical data." },
  { icon: Gauge, title: "Slow speeds", desc: "Aging cabling, oversubscribed Wi-Fi and poor design throttle teams." },
];

function Challenge() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <div className="text-xs uppercase tracking-[0.25em] text-accent mb-3">The Challenge</div>
            <h2 className="text-3xl sm:text-5xl font-bold leading-tight">
              Modern businesses can't afford{" "}
              <span className="text-[#FACC15] neon-text">unreliable networks</span>.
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

const solutions = [
  {
    icon: Wifi,
    title: "High-Density Wi-Fi",
    desc: "Site-surveyed deployments using Ubiquiti, Cisco and Aruba — seamless roaming for offices, warehouses, hotels and retail.",
    bullets: ["Wi-Fi 6 & Wi-Fi 7 access points", "Captive portals & guest VLANs", "Heat-map planning & validation"],
  },
  {
    icon: Cable,
    title: "Core Infrastructure",
    desc: "Structured cabling, managed switching and routing engineered to scale with your business.",
    bullets: ["Cat6/Cat6A & fibre backbones", "Layer 2/3 managed switches", "Resilient core routing"],
  },
  {
    icon: ShieldCheck,
    title: "Network Security",
    desc: "Next-gen firewalls, secure VPN access and SD-WAN to protect every connection across every site.",
    bullets: ["NGFW & UTM appliances", "Site-to-site & remote VPN", "SD-WAN for multi-branch"],
  },
  {
    icon: Activity,
    title: "Proactive Monitoring",
    desc: "24/7 uptime tracking with alerts, SLAs and remote remediation — issues solved before you notice.",
    bullets: ["Live dashboards & alerts", "Capacity & health reports", "Priority SLA response"],
  },
];

function Solutions() {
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
            <div className="text-xs uppercase tracking-[0.25em] text-accent mb-3">The Solution Suite</div>
            <h2 className="text-3xl sm:text-5xl font-bold leading-tight">
              Everything your network needs,{" "}
              <span className="text-[#FACC15] neon-text">in one expert team</span>.
            </h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-5">
          {solutions.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <div className="group relative glass neon-border rounded-2xl p-8 h-full hover:bg-white/[0.07] transition-all duration-500 hover:-translate-y-1 overflow-hidden">
                <div className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-brand blur-2xl -z-10" />
                <div className="flex items-start gap-4 mb-5">
                  <div className="size-12 rounded-xl glass-strong grid place-items-center shrink-0 group-hover:shadow-cyan transition-all">
                    <s.icon className="size-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold mb-1">{s.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </div>
                <ul className="space-y-2 pl-1">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="size-4 text-accent shrink-0" /> {b}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  { n: "01", title: "Discovery", desc: "Site survey and audit of your current network and business goals." },
  { n: "02", title: "Design", desc: "Tailored architecture with vendor selection, diagrams and budget." },
  { n: "03", title: "Deploy", desc: "Clean installation, configuration and validated handover." },
  { n: "04", title: "Manage", desc: "Monitoring, updates and SLA-backed support — long-term." },
];

function Process() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <div className="text-xs uppercase tracking-[0.25em] text-accent mb-3">How we work</div>
            <h2 className="text-3xl sm:text-5xl font-bold leading-tight">
              A simple, proven process from{" "}
              <span className="text-[#FACC15] neon-text">survey to support</span>.
            </h2>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 100}>
              <div className="group relative glass neon-border rounded-2xl p-6 h-full hover:bg-white/[0.07] hover:-translate-y-1 transition-all duration-500">
                <div className="text-3xl font-display font-bold bg-gradient-to-br from-[#FACC15] to-[#fde68a] bg-clip-text text-transparent mb-3">{s.n}</div>
                <h3 className="text-lg font-semibold mb-1">{s.title}</h3>
                <p className="text-muted-foreground text-sm">{s.desc}</p>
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
              <Network className="size-3.5" /> Ready when you are
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold leading-tight mb-4">
              Let's design a network your business can{" "}
              <span className="text-[#FACC15] neon-text">rely on</span>.
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Talk to our engineers about your site, your users and your goals. We'll come back with a clear plan and a fair quote.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href="https://www.cybersolutiononline.com/contact-us/" target="_blank" rel="noreferrer"
                 className="inline-flex items-center gap-2 bg-gradient-brand text-primary-foreground font-semibold px-7 py-3.5 rounded-full shadow-glow hover:scale-[1.03] transition-transform animate-border-flow">
                <Calendar className="size-4" /> Book a Consultation <ArrowRight className="size-4" />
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
          <a href="https://www.cybersolutiononline.com/portfolio/" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">Portfolio</a>
        </div>
      </div>
    </footer>
  );
}
