import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, ArrowLeft, Navigation, MapPin, Truck, Route as RouteIcon,
  Gauge, ShieldCheck, Activity, Fuel, Bell, CheckCircle2, Phone, Mail, Calendar, Rocket,
} from "lucide-react";
import showcaseImg from "@/assets/showcase-gps-fleet.jpg";
import csLogo from "@/assets/cs-logo.jpg.asset.json";

export const Route = createFileRoute("/gps-fleet")({
  head: () => ({
    meta: [
      { title: "GPS & Fleet Management Systems in Mauritius — Cyber Solution" },
      { name: "description", content: "Real-time GPS tracking, route optimization, fuel monitoring and driver behavior insights for Mauritian fleets." },
      { property: "og:title", content: "GPS & Fleet Management Systems in Mauritius — Cyber Solution" },
      { property: "og:description", content: "Real-time GPS tracking, route optimization, fuel monitoring and driver behavior insights for Mauritian fleets." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cybersolutiononline.lovable.app/gps-fleet" },
      { property: "og:image", content: `https://cybersolutiononline.lovable.app${showcaseImg}` },
      { name: "twitter:image", content: `https://cybersolutiononline.lovable.app${showcaseImg}` },
    ],
    links: [{ rel: "canonical", href: "https://cybersolutiononline.lovable.app/gps-fleet" }],
  }),
  component: GpsFleetPage,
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
function GpsFleetPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <AmbientBackground />
      <Nav />
      <Hero />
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
            <Navigation className="size-3.5" /> Fleet Intelligence
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold leading-[1.05] mb-6">
            Track, optimize and protect your{" "}
            <span className="text-[#FACC15] neon-text bg-gradient-to-r from-[#FACC15] via-[#fde68a] to-[#FACC15] bg-clip-text text-transparent animate-border-flow">
              fleet
            </span>.
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mb-8">
            Real-time GPS tracking, smart routing and driver analytics for delivery, logistics and service fleets across Mauritius.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="https://www.cybersolutiononline.com/contact-us/" target="_blank" rel="noreferrer"
               className="inline-flex items-center gap-2 bg-gradient-brand text-primary-foreground font-semibold px-6 py-3 rounded-full shadow-glow hover:scale-[1.03] transition-transform animate-border-flow">
              <Calendar className="size-4" /> Optimize Your Fleet Today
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
                alt="GPS fleet tracking dashboard showing vehicles on a map of Mauritius"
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

const pillars = [
  {
    icon: MapPin,
    tag: "Real-Time GPS Tracking",
    title: "Always know where your vehicles are",
    groups: [
      { icon: RouteIcon, label: "Live Location", items: ["24/7 vehicle tracking", "Map-based dashboard", "Mobile app access"] },
      { icon: Bell, label: "Smart Alerts", items: ["Geofencing alerts", "Ignition on/off", "Unauthorized movement"] },
      { icon: RouteIcon, label: "Trip History", items: ["Route replay", "Stop reports", "Mileage logs"] },
    ],
  },
  {
    icon: RouteIcon,
    tag: "Route Optimization",
    title: "Cut distance, fuel and delivery time",
    groups: [
      { icon: RouteIcon, label: "Smart Routing", items: ["AI-optimized routes", "Traffic-aware planning", "Multi-stop scheduling"] },
      { icon: Fuel, label: "Fuel Efficiency", items: ["Fuel consumption tracking", "Idle time alerts", "Cost per trip analysis"] },
      { icon: Gauge, label: "Productivity", items: ["Delivery ETAs", "Driver workload balance", "Route compliance"] },
    ],
  },
  {
    icon: ShieldCheck,
    tag: "Driver Behavior & Safety",
    title: "Protect drivers, vehicles and reputation",
    groups: [
      { icon: Activity, label: "Behavior Monitoring", items: ["Harsh braking detection", "Speed alerts", "Cornering analysis"] },
      { icon: ShieldCheck, label: "Safety Scores", items: ["Driver ratings", "Incident reports", "Coaching insights"] },
      { icon: Bell, label: "Instant Alerts", items: ["Accident detection", "SOS buttons", "Maintenance reminders"] },
    ],
  },
  {
    icon: Truck,
    tag: "Fleet Maintenance",
    title: "Keep every vehicle road-ready",
    groups: [
      { icon: Activity, label: "Health Monitoring", items: ["Engine diagnostics", "Service schedules", "Parts inventory"] },
      { icon: Fuel, label: "Cost Control", items: ["Maintenance budgets", "Warranty tracking", "Fuel spend reports"] },
      { icon: CheckCircle2, label: "Compliance", items: ["Inspection logs", "License renewals", "Insurance records"] },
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
            <div className="text-xs uppercase tracking-[0.25em] text-accent mb-3">Fleet Management Suite</div>
            <h2 className="text-3xl sm:text-5xl font-bold leading-tight">
              Visibility and control,{" "}
              <span className="text-[#FACC15] neon-text">from depot to destination</span>.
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
  { icon: Gauge, title: "Reduce operating costs", desc: "Lower fuel bills, cut idle time and optimize routes to maximize fleet efficiency." },
  { icon: ShieldCheck, title: "Improve safety", desc: "Monitor driver behavior, reduce accidents and protect your team and assets." },
  { icon: Activity, title: "Boost productivity", desc: "Real-time dispatching, ETAs and automated reporting keep operations moving." },
];

function WhyUs() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <div className="text-xs uppercase tracking-[0.25em] text-accent mb-3">Why our fleet solutions?</div>
            <h2 className="text-3xl sm:text-5xl font-bold leading-tight">
              Smarter fleets,{" "}
              <span className="text-[#FACC15] neon-text">better margins</span>.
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
              <Rocket className="size-3.5" /> Ready to optimize?
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold leading-tight mb-4">
              Take control of your fleet{" "}
              <span className="text-[#FACC15] neon-text">today</span>.
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Schedule a demo and see how GPS tracking, route optimization and driver analytics can transform your operations.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href="https://www.cybersolutiononline.com/contact-us/" target="_blank" rel="noreferrer"
                 className="inline-flex items-center gap-2 bg-gradient-brand text-primary-foreground font-semibold px-7 py-3.5 rounded-full shadow-glow hover:scale-[1.03] transition-transform animate-border-flow">
                <Rocket className="size-4" /> Book a Fleet Demo <ArrowRight className="size-4" />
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
