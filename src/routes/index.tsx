import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ShieldCheck, Network, Cloud, ShoppingBag, Cpu, Camera,
  ArrowRight, Sparkles, CheckCircle2, Mail, Phone, MapPin,
  Wifi, Lock, Server, Zap, Megaphone, TrendingUp, Navigation,
  Truck, CreditCard, Receipt, Sun, Battery, Calculator, BookOpen,
  Gamepad2, Menu, X,
} from "lucide-react";
import heroImg from "@/assets/hero-tech.jpg";
import showcaseImg from "@/assets/showcase-network.jpg.asset.json";
import cctvImg from "@/assets/float-cctv.png";
import routerImg from "@/assets/float-router.png";
import cloudImg from "@/assets/float-cloud.png";
import shieldImg from "@/assets/float-shield.png";
import shopImg from "@/assets/float-shop.png";
import gamepadImg from "@/assets/float-gamepad.png";
import solarImg from "@/assets/float-solar.png";
import posImg from "@/assets/float-pos.png";
import gpsImg from "@/assets/float-gps.png";
import csLogo from "@/assets/cs-logo.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cyber Solution Online — Future-Ready IT Mauritius" },
      { name: "description", content: "Networking, CCTV, cloud, e-commerce and smart business technology for Mauritius and overseas markets." },
      { property: "og:title", content: "Cyber Solution Online — Future-Ready IT Mauritius" },
      { property: "og:description", content: "Networking, CCTV, cloud, e-commerce and smart business technology for Mauritius and overseas markets." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cybersolutiononline.lovable.app/" },
    ],
    links: [{ rel: "canonical", href: "https://cybersolutiononline.lovable.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://cybersolutiononline.lovable.app/#organization",
              name: "Cybersolutiononline Eshop Ltd",
              url: "https://cybersolutiononline.lovable.app/",
              logo: `https://cybersolutiononline.lovable.app${csLogo.url}`,
              telephone: "+230 5969 1999",
              email: "info@cybersolutiononline.com",
              areaServed: ["Mauritius", "Worldwide"],
              description:
                "Networking, CCTV, cloud, cybersecurity, e-commerce and smart business technology for Mauritian and overseas businesses.",
            },
            {
              "@type": "WebSite",
              "@id": "https://cybersolutiononline.lovable.app/#website",
              url: "https://cybersolutiononline.lovable.app/",
              name: "Cybersolutiononline Eshop Ltd",
              publisher: { "@id": "https://cybersolutiononline.lovable.app/#organization" },
            },
          ],
        }),
      },
    ],
  }),
  component: Home,
});

/* -------- Parallax hook -------- */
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

/* -------- Particle canvas -------- */
function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    let w = 0, h = 0, raf = 0;
    const count = window.matchMedia("(max-width: 767px)").matches ? 30 : 90;
    const dots = Array.from({ length: count }, () => ({
      x: Math.random(), y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0006,
      vy: (Math.random() - 0.5) * 0.0006,
      r: Math.random() * 1.6 + 0.4,
    }));
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize(); window.addEventListener("resize", resize);
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > 1) d.vx *= -1;
        if (d.y < 0 || d.y > 1) d.vy *= -1;
      }
      // links
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const a = dots[i], b = dots[j];
          const dx = (a.x - b.x) * w, dy = (a.y - b.y) * h;
          const dist = Math.hypot(dx, dy);
          if (dist < 140) {
            ctx.strokeStyle = `rgba(125, 211, 252, ${(1 - dist / 140) * 0.18})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x * w, a.y * h);
            ctx.lineTo(b.x * w, b.y * h);
            ctx.stroke();
          }
        }
      }
      for (const d of dots) {
        ctx.fillStyle = "rgba(125, 211, 252, 0.8)";
        ctx.beginPath();
        ctx.arc(d.x * w, d.y * h, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none opacity-70" />;
}

/* -------- Nav -------- */
const navServices = [
  { title: "Networking", href: "/networking" as const },
  { title: "CCTV & Security", href: "/cctv" as const },
  { title: "Cloud Solutions", href: "/cloud" as const },
  { title: "Website & E-Commerce", href: "/ecommerce" as const },
  { title: "Cybersecurity", href: "/cybersecurity" as const },
  { title: "Smart Business Tech", href: "/smart-business" as const },
  { title: "eMarketing & Digital Ads", href: "/emarketing" as const },
  { title: "GPS & Fleet Management", href: "/gps-fleet" as const },
  { title: "Point-of-Sale (POS)", href: "/pos" as const },
  { title: "Solar Power Systems", href: "/solar" as const },
  { title: "Accounting Services", href: "/accounting" as const },
  { title: "Gaming & Esports", href: "/gaming" as const },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "py-2 sm:py-3" : "py-3 sm:py-5"}`}>
      <div className="mx-auto max-w-7xl px-3 sm:px-6">
        <div className={`flex items-center justify-between rounded-2xl px-3 sm:px-6 py-2.5 sm:py-3 transition-all duration-500 ${scrolled ? "glass-strong shadow-card" : "glass"}`}>
          <a href="#top" className="flex items-center gap-2 sm:gap-3 group min-w-0">
            <img
              src={csLogo.url}
              alt="Cybersolutiononline Eshop Ltd logo"
              width={48} height={48}
              className="h-9 sm:h-10 w-auto rounded-md bg-white/95 p-1 shadow-cyan shrink-0"
            />
            <div className="leading-tight min-w-0">
              <div className="font-display font-bold text-xs sm:text-base truncate">Cybersolutiononline Eshop Ltd</div>
              <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-accent truncate">The power of innovation</div>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
            <a href="#services" className="hover:text-foreground transition">Services</a>
            <Link to="/products" className="hover:text-foreground transition">Products</Link>
            <Link to="/news" className="hover:text-foreground transition">News</Link>
            <a href="#showcase" className="hover:text-foreground transition">Solutions</a>
            <a href="https://www.cybersolutiononline.com/portfolio/" target="_blank" rel="noreferrer" className="hover:text-foreground transition">Portfolio</a>
            <a href="#why" className="hover:text-foreground transition">Why us</a>
            <a href="#contact" className="hover:text-foreground transition">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="https://eshop.cybersolutiononline.com/"
              target="_blank" rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-brand text-[color:var(--cyber-deep)] font-semibold text-sm px-4 py-2 shadow-cyan hover:shadow-glow transition-all min-h-11"
            >
              <ShoppingBag className="size-4" /> Shop
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen(v => !v)}
              className="md:hidden inline-flex items-center justify-center size-11 rounded-full glass-strong text-foreground active:scale-95 transition"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden fixed inset-0 top-0 z-40 transition-opacity duration-300 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div className="absolute inset-0 bg-background/80 backdrop-blur-xl" onClick={() => setOpen(false)} />
        <div className={`absolute inset-x-3 top-20 rounded-3xl glass-strong shadow-glow p-4 max-h-[calc(100dvh-6rem)] overflow-y-auto transition-transform duration-300 ${open ? "translate-y-0" : "-translate-y-4"}`}>
          <div className="text-[10px] uppercase tracking-[0.25em] text-accent px-2 pb-2">Services</div>
          <ul className="grid grid-cols-1 gap-1.5">
            {navServices.map(s => (
              <li key={s.href}>
                <Link
                  to={s.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-3 min-h-12 text-sm font-medium bg-white/[0.03] hover:bg-white/[0.08] active:bg-white/[0.12] transition"
                >
                  <span>{s.title}</span>
                  <ArrowRight className="size-4 text-accent" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-2 gap-2 mt-4">
            <Link to="/news" onClick={() => setOpen(false)} className="inline-flex items-center justify-center gap-2 rounded-full glass px-4 py-3 min-h-12 font-semibold text-sm">News</Link>
            <Link
              to="/products"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full glass px-4 py-3 min-h-12 font-semibold text-sm"
            >
              Products
            </Link>
            <a
              href="https://eshop.cybersolutiononline.com/"
              target="_blank" rel="noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand text-[color:var(--cyber-deep)] font-semibold text-sm px-4 py-3 min-h-12 shadow-cyan"
            >
              <ShoppingBag className="size-4" /> Shop
            </a>
            <a
              href="https://www.cybersolutiononline.com/contact-us/"
              target="_blank" rel="noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full glass px-4 py-3 min-h-12 font-semibold text-sm"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

/* -------- Hero -------- */
function Hero() {
  const y = useScrollY();
  const p = (k: number) => `translate3d(0, ${y * k}px, 0)`;
  return (
    <section id="top" className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0 grid-bg" />
      <ParticleField />

      {/* glows */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 size-[700px] rounded-full bg-primary/30 blur-[140px] animate-pulse-glow" />
      <div className="absolute bottom-0 right-0 size-[500px] rounded-full bg-accent/20 blur-[120px]" />

      {/* floating objects with parallax */}
      <img
        src={cctvImg} alt="" aria-hidden width={220} height={220}
        className="hidden md:block absolute top-32 left-6 lg:left-16 w-32 lg:w-44 animate-float opacity-80 drop-shadow-[0_0_30px_rgba(56,189,248,0.35)]"
        style={{ transform: p(-0.18) }}
      />
      <img
        src={routerImg} alt="" aria-hidden width={260} height={260}
        className="hidden md:block absolute top-44 right-8 lg:right-20 w-36 lg:w-52 animate-float-slow opacity-90 drop-shadow-[0_0_40px_rgba(59,130,246,0.4)]"
        style={{ transform: p(-0.28) }}
      />
      <img
        src={cloudImg} alt="" aria-hidden width={200} height={200}
        className="hidden lg:block absolute bottom-24 left-24 w-32 animate-float opacity-90 drop-shadow-[0_0_40px_rgba(125,211,252,0.6)]"
        style={{ transform: p(-0.12) }}
      />
      <img
        src={shieldImg} alt="" aria-hidden width={200} height={200}
        className="hidden lg:block absolute top-[38%] left-4 w-24 animate-float-slow opacity-80 drop-shadow-[0_0_35px_rgba(56,189,248,0.55)]"
        style={{ transform: p(-0.22) }}
      />
      <img
        src={shopImg} alt="" aria-hidden width={200} height={200}
        className="hidden lg:block absolute top-[42%] right-6 w-28 animate-float opacity-85 drop-shadow-[0_0_35px_rgba(59,130,246,0.55)]"
        style={{ transform: p(-0.16) }}
      />
      <img
        src={gpsImg} alt="" aria-hidden width={200} height={200}
        className="hidden md:block absolute bottom-[22%] right-10 w-24 animate-float-slow opacity-85 drop-shadow-[0_0_35px_rgba(125,211,252,0.55)]"
        style={{ transform: p(-0.2) }}
      />
      <img
        src={posImg} alt="" aria-hidden width={200} height={200}
        className="hidden lg:block absolute bottom-[10%] right-[28%] w-24 animate-float opacity-80 drop-shadow-[0_0_35px_rgba(56,189,248,0.5)]"
        style={{ transform: p(-0.1) }}
      />
      <img
        src={solarImg} alt="" aria-hidden width={200} height={200}
        className="hidden lg:block absolute top-24 left-[42%] w-24 animate-float-slow opacity-75 drop-shadow-[0_0_35px_rgba(250,204,21,0.45)]"
        style={{ transform: p(-0.14) }}
      />
      <img
        src={gamepadImg} alt="" aria-hidden width={200} height={200}
        className="hidden md:block absolute bottom-24 left-[38%] w-24 animate-float opacity-80 drop-shadow-[0_0_35px_rgba(217,70,239,0.5)]"
        style={{ transform: p(-0.24) }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 w-full">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs sm:text-sm text-accent mb-6 animate-fade-in">
            <Sparkles className="size-3.5" />
            Trusted Technology Partner · Mauritius
          </div>

          <h1
            className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6"
            style={{ transform: `translate3d(0, ${y * -0.05}px, 0)` }}
          >
            <span className="text-[#FACC15] drop-shadow-[0_2px_12px_rgba(250,204,21,0.35)]">
              Powering the Future
            </span>
            <br />
            <span className="text-foreground">of Business Technology</span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto mb-3">
            Networking, Security, Cloud Solutions, Website & E-Commerce and Smart Business Technologies for Mauritius and Overseas Market.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <a
              href="https://eshop.cybersolutiononline.com/"
              target="_blank" rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-brand text-[color:var(--cyber-deep)] font-semibold px-6 py-3.5 shadow-glow hover:scale-[1.03] transition-transform"
            >
              <ShoppingBag className="size-4" />
              Shop Now
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://www.cybersolutiononline.com/our-services/"
              target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full glass-strong px-6 py-3.5 font-semibold hover:border-accent/50 transition-all"
            >
              Our Services <ArrowRight className="size-4" />
            </a>
            <a
              href="https://www.cybersolutiononline.com/contact-us/"
              target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-semibold text-foreground/90 hover:text-accent transition-colors"
            >
              Contact Us
            </a>
          </div>

          {/* hero image */}
          <div
            className="relative mt-16 mx-auto max-w-5xl"
            style={{ transform: `translate3d(0, ${y * -0.08}px, 0)` }}
          >
            <div className="relative glass-strong rounded-3xl p-2 shadow-glow overflow-hidden">
              <div className="absolute inset-0 bg-gradient-brand opacity-20 blur-3xl" />
              <img
                src={heroImg}
                alt="Futuristic technology environment showing CCTV, networking, cloud and smart devices"
                width={1920} height={1280}
                fetchPriority="high"
                className="relative w-full h-auto rounded-2xl"
              />
              <div className="absolute inset-0 rounded-3xl pointer-events-none glow-ring" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------- Marquee -------- */
function TrustBar() {
  const items = [
    "Networking", "CCTV & Security", "Cloud Solutions", "Website & E-Commerce",
    "Cybersecurity", "Smart Business Tech", "eMarketing & Digital Ads",
    "GPS & Fleet Management", "Point-of-Sale (POS)", "Solar Power Systems",
    "Accounting Services", "Gaming & Esports",
  ];
  return (
    <section className="relative py-10 border-y border-border/50 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-brand opacity-[0.04]" />
      <div className="flex gap-12 animate-marquee whitespace-nowrap">
        {[...items, ...items, ...items].map((t, i) => (
          <div key={i} className="flex items-center gap-3 text-muted-foreground/80">
            <Sparkles className="size-4 text-accent" />
            <span className="font-display font-medium text-lg">{t}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* -------- Services -------- */
const services = [
  { icon: Network, title: "Networking", desc: "Enterprise-grade LAN, Wi-Fi 6/7 and structured cabling engineered for speed and uptime.", href: "/networking" as const, cta: "Explore networking services" },
  { icon: Camera, title: "CCTV & Security", desc: "IP camera systems, access control and 24/7 monitoring with intelligent analytics.", href: "/cctv" as const, cta: "See CCTV & security solutions" },
  { icon: Cloud, title: "Cloud Solutions", desc: "Migrations, hybrid cloud, backups and disaster recovery built for resilience.", href: "/cloud" as const, cta: "Discover cloud solutions" },
  { icon: ShoppingBag, title: "Website & E-Commerce", desc: "High-converting websites and online stores with secure payments and seamless logistics.", href: "/ecommerce" as const, cta: "Explore website & e-commerce services" },
  { icon: Lock, title: "Cybersecurity", desc: "Threat detection, endpoint protection and security audits to keep you ahead.", href: "/cybersecurity" as const, cta: "See cybersecurity services" },
  { icon: Cpu, title: "Smart Business Tech", desc: "AI tools, automation and IoT to power smarter, faster operations.", href: "/smart-business" as const, cta: "Discover smart business tech" },
  { icon: Megaphone, title: "eMarketing & Digital Advertising", desc: "SEO, social ads, PPC and email campaigns that turn clicks into customers.", href: "/emarketing" as const, cta: "Explore digital marketing" },
  { icon: Navigation, title: "GPS & Fleet Management", desc: "Real-time vehicle tracking, route optimization and driver behavior insights.", href: "/gps-fleet" as const, cta: "See fleet tracking solutions" },
  { icon: CreditCard, title: "Point-of-Sale (POS)", desc: "Modern retail and hospitality checkout systems with payments and inventory.", href: "/pos" as const, cta: "Explore POS systems" },
  { icon: Sun, title: "Solar Power Systems", desc: "Commercial solar panels, battery storage and energy audits for lower bills.", href: "/solar" as const, cta: "See solar solutions" },
  { icon: Calculator, title: "Accounting Services", desc: "Bookkeeping, payroll, tax preparation and cloud accounting for businesses.", href: "/accounting" as const, cta: "Explore accounting services" },
  { icon: Gamepad2, title: "Gaming & Esports", desc: "Custom gaming PCs, esports setups, peripherals and streaming room builds.", href: "/gaming" as const, cta: "Explore gaming setups" },
];

function Services() {
  return (
    <section id="services" className="relative py-28 sm:py-36">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl mb-16">
          <div className="text-xs uppercase tracking-[0.25em] text-accent mb-3">What we deliver</div>
          <h2 className="text-3xl sm:text-5xl font-bold leading-tight">
            End-to-end technology, <span className="text-[#FACC15]">engineered to perform</span>.
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => {
            const inner = (
              <>
                <div className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-brand blur-xl -z-10" />
                <div className="size-12 rounded-xl glass-strong grid place-items-center mb-5 group-hover:shadow-cyan transition-all">
                  <s.icon className="size-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs text-accent/90 group-hover:gap-2.5 transition-all">
                  {s.cta} <ArrowRight className="size-3.5" />
                </div>
              </>
            );
            const className = "group relative glass rounded-2xl p-7 hover:bg-white/[0.06] transition-all duration-500 hover:-translate-y-1 overflow-hidden block";
            return (
              <Link key={s.title} to={s.href} className={className} style={{ animationDelay: `${i * 60}ms` }}>
                {inner}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------- Showcase with parallax -------- */
function Showcase() {
  const y = useScrollY();
  return (
    <section id="showcase" className="relative py-28 sm:py-36 overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[800px] rounded-full bg-primary/20 blur-[150px]"
        style={{ transform: `translate(-50%, calc(-50% + ${y * 0.04}px))` }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative" style={{ transform: `translate3d(0, ${y * -0.04}px, 0)` }}>
            <div className="relative glass-strong rounded-3xl p-3 shadow-glow">
              <img
                src={showcaseImg.url}
                alt="Cyber Solution unified technology stack"
                loading="lazy"
                width={1920} height={1080}
                className="rounded-2xl w-full h-auto"
              />
              {/* scanning line */}
              <div className="absolute inset-3 rounded-2xl overflow-hidden pointer-events-none">
                <div className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-accent/30 to-transparent animate-scan" />
              </div>
            </div>
            {/* floating chips */}
            <div className="absolute -top-6 -left-6 glass-strong rounded-2xl p-4 shadow-card animate-float">
              <div className="flex items-center gap-3">
                <Wifi className="size-5 text-accent" />
                <div>
                  <div className="text-xs text-muted-foreground">Uptime</div>
                  <div className="font-bold text-lg">99.99%</div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 glass-strong rounded-2xl p-4 shadow-card animate-float-slow">
              <div className="flex items-center gap-3">
                <Server className="size-5 text-primary" />
                <div>
                  <div className="text-xs text-muted-foreground">Devices secured</div>
                  <div className="font-bold text-lg">12,400+</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-accent mb-3">One stack. Total control.</div>
            <h2 className="text-3xl sm:text-5xl font-bold leading-tight mb-6">
              Unified <span className="text-[#FACC15]">infrastructure</span> for modern Mauritian businesses.
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              From the cable in the wall to the AI in the cloud — we design, deploy and manage every layer so your business runs faster, safer and smarter.
            </p>
            <ul className="space-y-3">
              {[
                "Certified engineers and 24/7 local support",
                "Best-in-class hardware from trusted global brands",
                "Security-first architecture and compliance ready",
                "Transparent pricing and SLA-backed delivery",
              ].map(t => (
                <li key={t} className="flex items-start gap-3">
                  <CheckCircle2 className="size-5 text-accent mt-0.5 shrink-0" />
                  <span className="text-foreground/90">{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="https://www.cybersolutiononline.com/our-services/"
                target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-brand text-[color:var(--cyber-deep)] font-semibold px-5 py-3 shadow-cyan hover:shadow-glow transition-all"
              >
                Explore Services <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------- Why us / stats -------- */
function WhyUs() {
  const stats = [
    { k: "8+", v: "Years of expertise" },
    { k: "200+", v: "Projects delivered" },
    { k: "98%", v: "Client retention" },
    { k: "24/7", v: "Support coverage" },
  ];
  return (
    <section id="why" className="relative py-28 sm:py-36">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="glass-strong rounded-3xl p-8 sm:p-14 relative overflow-hidden">
          <div className="absolute -top-32 -right-32 size-96 rounded-full bg-primary/30 blur-[120px]" />
          <div className="absolute -bottom-32 -left-32 size-96 rounded-full bg-accent/20 blur-[120px]" />
          <div className="relative grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-accent mb-3">Why Cyber Solution</div>
              <h2 className="text-3xl sm:text-5xl font-bold leading-tight mb-5">
                Built on <span className="text-[#FACC15]">trust</span>, measured in performance.
              </h2>
              <p className="text-muted-foreground text-lg">
                We blend engineering precision with deep local expertise to deliver technology that simply works — every time.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map(s => (
                <div key={s.v} className="glass rounded-2xl p-6 text-center hover:shadow-cyan transition-shadow">
                  <div className="text-3xl sm:text-4xl font-bold text-[#FACC15]">{s.k}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground mt-1">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------- CTA / Contact -------- */
function CTA() {
  return (
    <section id="contact" className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[700px] rounded-full bg-gradient-brand opacity-20 blur-[140px]" />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs text-accent mb-6">
          <Zap className="size-3.5" /> Let's build what's next
        </div>
        <h2 className="text-4xl sm:text-6xl font-bold leading-tight mb-6">
          Ready to <span className="text-[#FACC15]">power up</span> your business?
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
          Talk to our team about your networking, security, cloud or e-commerce project. We'll respond within one business day.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="https://www.cybersolutiononline.com/contact-us/"
            target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-brand text-[color:var(--cyber-deep)] font-semibold px-7 py-4 shadow-glow hover:scale-[1.03] transition-transform"
          >
            Contact Us <ArrowRight className="size-4" />
          </a>
          <a
            href="https://eshop.cybersolutiononline.com/"
            target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full glass-strong px-7 py-4 font-semibold hover:border-accent/50"
          >
            <ShoppingBag className="size-4" /> Visit our Shop
          </a>
        </div>

        <div className="mt-16 grid sm:grid-cols-3 gap-4 text-left">
          {[
            { i: Phone, t: "Call us", v: "+230 5969 1999", href: "tel:+23059691999" },
            { i: Mail,  t: "Email",   v: "info@cybersolutiononline.com", href: "mailto:info@cybersolutiononline.com" },
            { i: MapPin,t: "Visit",   v: "Based in Mauritius", href: "https://www.cybersolutiononline.com/contact-us/" },
          ].map(({ i: Icon, t, v, href }) => (
            <a key={t} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="glass rounded-2xl p-5 flex items-center gap-4 hover:bg-white/[0.06] transition">
              <div className="size-11 rounded-xl glass-strong grid place-items-center shrink-0">
                <Icon className="size-5 text-accent" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold">{t}</div>
                <div className="text-xs text-muted-foreground truncate">{v}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------- Footer -------- */
function Footer() {
  return (
    <footer className="relative border-t border-border/50 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src={csLogo.url} alt="Cybersolutiononline Eshop Ltd" width={40} height={40} className="h-8 w-auto rounded bg-white/95 p-0.5" />
          <span className="font-display font-semibold text-sm">Cybersolutiononline Eshop Ltd</span>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 text-xs text-muted-foreground">
          <a href="tel:+23059691999" className="hover:text-accent transition">+230 5969 1999</a>
          <a href="mailto:info@cybersolutiononline.com" className="hover:text-accent transition">info@cybersolutiononline.com</a>
          <Link to="/privacy" className="hover:text-accent transition">Privacy Policy</Link>
          <span>© {new Date().getFullYear()} Cybersolutiononline Eshop Ltd</span>
        </div>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <div className="relative bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <Showcase />
        <WhyUs />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
