import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, ArrowLeft, ShoppingBag, CreditCard, Truck, Layout, Smartphone,
  Search, Lock, ShieldCheck, Zap, Rocket, Globe, Package, BarChart3,
  CheckCircle2, Phone, Mail, Calendar, Store, Tag,
} from "lucide-react";
import showcaseImg from "@/assets/showcase-ecommerce.jpg";
import csLogo from "@/assets/cs-logo.jpg.asset.json";

export const Route = createFileRoute("/ecommerce")({
  head: () => ({
    meta: [
      { title: "Website & E-Commerce Solutions in Mauritius — Cyber Solution" },
      { name: "description", content: "High-converting websites and online stores with secure payments, mobile-first design and end-to-end logistics for Mauritian businesses." },
      { property: "og:title", content: "Website & E-Commerce Solutions in Mauritius — Cyber Solution" },
      { property: "og:description", content: "High-converting websites and online stores with secure payments, mobile-first design and end-to-end logistics for Mauritian businesses." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cybersolutiononline.lovable.app/ecommerce" },
      { property: "og:image", content: `https://cybersolutiononline.lovable.app${showcaseImg}` },
      { name: "twitter:image", content: `https://cybersolutiononline.lovable.app${showcaseImg}` },
    ],
    links: [{ rel: "canonical", href: "https://cybersolutiononline.lovable.app/ecommerce" }],
  }),
  component: EcommercePage,
});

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

function EcommercePage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <AmbientBackground />
      <Nav />
      <Hero />
      <Core />
      <WhyUs />
      <Toolkit />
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
            <ShoppingBag className="size-3.5" /> Website & E-Commerce Excellence
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold leading-[1.05] mb-4">
            Your business,{" "}
            <span className="text-[#FACC15] neon-text bg-gradient-to-r from-[#FACC15] via-[#fde68a] to-[#FACC15] bg-clip-text text-transparent animate-border-flow">
              online and always open
            </span>.
          </h1>
          <div className="inline-flex items-center gap-3 glass neon-border px-6 py-3.5 rounded-full mb-6">
            <Tag className="size-6 text-[#FACC15]" />
            <span className="text-lg sm:text-2xl font-bold">
              Starting price as from <span className="text-[#FACC15] neon-text text-2xl sm:text-3xl">Rs 5490</span>
            </span>
          </div>
          <p className="text-lg text-muted-foreground max-w-xl mb-8">
            We build powerful, secure and mobile-responsive e-commerce platforms tailored to the Mauritian and overseas market — engineered to turn visitors into buyers.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="https://www.cybersolutiononline.com/contact-us/" target="_blank" rel="noreferrer"
               className="inline-flex items-center gap-2 bg-gradient-brand text-primary-foreground font-semibold px-6 py-3 rounded-full shadow-glow hover:scale-[1.03] transition-transform animate-border-flow">
              <Rocket className="size-4" /> Start Your Digital Storefront
            </a>
            <a href="https://eshop.cybersolutiononline.com/" target="_blank" rel="noreferrer"
               className="inline-flex items-center gap-2 glass neon-border px-6 py-3 rounded-full font-medium hover:bg-white/10 transition-colors">
              <Store className="size-4" /> Visit our shop
            </a>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="relative" style={{ transform: `translate3d(0, ${y * -0.04}px, 0)` }}>
            <div className="absolute -inset-6 bg-gradient-brand opacity-30 blur-3xl rounded-3xl animate-pulse-glow" />
            <div className="relative rounded-3xl overflow-hidden neon-border glow-ring shadow-card">
              <img src={showcaseImg} alt="Futuristic e-commerce storefront concept" className="w-full block" loading="eager" width={1920} height={1080} />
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
    icon: Layout,
    tag: "Platform Development",
    title: "Storefronts engineered to convert",
    items: [
      { icon: Smartphone, label: "Mobile-first architecture" },
      { icon: Layout, label: "Bespoke UI/UX optimisation" },
      { icon: Zap, label: "Site speed & performance" },
    ],
  },
  {
    icon: CreditCard,
    tag: "Secure Payment & Checkout",
    title: "Friction-free, PCI-compliant transactions",
    items: [
      { icon: CreditCard, label: "Local & international gateways" },
      { icon: Lock, label: "SSL & fraud prevention" },
      { icon: ShieldCheck, label: "PCI-DSS aligned checkout" },
    ],
  },
  {
    icon: Truck,
    tag: "Operational Integration",
    title: "Keep your supply chain moving",
    items: [
      { icon: Package, label: "Real-time inventory management" },
      { icon: Truck, label: "Automated shipping workflows" },
      { icon: BarChart3, label: "Logistics tracking & reporting" },
    ],
  },
];

function Core() {
  const y = useScrollY();
  return (
    <section className="relative py-24 sm:py-32">
      <div className="absolute inset-0 grid-bg opacity-25" style={{ transform: `translate3d(0, ${y * 0.04}px, 0)` }} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <div className="text-xs uppercase tracking-[0.25em] text-accent mb-3">Our Website & E-Commerce Core</div>
            <h2 className="text-3xl sm:text-5xl font-bold leading-tight">
              Three pillars for a{" "}
              <span className="text-[#FACC15] neon-text">winning online store</span>.
            </h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5">
          {pillars.map((p, i) => (
            <Reveal key={p.tag} delay={i * 120}>
              <div className="group relative glass neon-border rounded-2xl p-7 h-full hover:bg-white/[0.06] hover:-translate-y-1 transition-all duration-500 overflow-hidden">
                <div className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-brand blur-2xl -z-10" />
                <div className="size-12 rounded-xl glass-strong grid place-items-center mb-5 group-hover:shadow-cyan transition-all">
                  <p.icon className="size-6 text-accent" />
                </div>
                <div className="text-xs uppercase tracking-[0.2em] text-accent mb-1">{p.tag}</div>
                <h3 className="text-xl font-semibold mb-4">{p.title}</h3>
                <ul className="space-y-2">
                  {p.items.map((it) => (
                    <li key={it.label} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <it.icon className="size-4 text-accent shrink-0" /> {it.label}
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

const reasons = [
  { icon: Zap, title: "Conversion-Centric Design", desc: "Every element — from site speed to button placement — engineered to increase sales." },
  { icon: Globe, title: "Local Market Expertise", desc: "Deep understanding of the logistical and financial landscape of Mauritian business." },
  { icon: ShieldCheck, title: "Full Lifecycle Management", desc: "Hosting, security and digital marketing — we keep your shop successful long after launch." },
];

function WhyUs() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <div className="text-xs uppercase tracking-[0.25em] text-accent mb-3">Why partner with us</div>
            <h2 className="text-3xl sm:text-5xl font-bold leading-tight">
              Built to sell,{" "}
              <span className="text-[#FACC15] neon-text">tuned to scale</span>.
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

const toolkit = [
  { icon: Layout, label: "Platforms", items: ["Shopify", "WooCommerce", "Custom Web Apps"] },
  { icon: Search, label: "Marketing", items: ["SEO-optimised structure", "E-marketing integration", "Analytics & tracking"] },
  { icon: Lock, label: "Security", items: ["SSL encryption", "Fraud prevention", "Secure hosting"] },
];

function Toolkit() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <div className="text-xs uppercase tracking-[0.25em] text-accent mb-3">The Toolkit</div>
            <h2 className="text-3xl sm:text-5xl font-bold leading-tight">
              The power{" "}
              <span className="text-[#FACC15] neon-text">behind your builds</span>.
            </h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5">
          {toolkit.map((t, i) => (
            <Reveal key={t.label} delay={i * 100}>
              <div className="glass-strong neon-border rounded-2xl p-6 h-full hover:shadow-cyan transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="size-10 rounded-lg glass grid place-items-center">
                    <t.icon className="size-5 text-accent" />
                  </div>
                  <div className="text-sm font-semibold">{t.label}</div>
                </div>
                <ul className="space-y-1.5">
                  {t.items.map((it) => (
                    <li key={it} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="size-3.5 text-accent shrink-0" /> {it}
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
              <Rocket className="size-3.5" /> Ready to go live
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold leading-tight mb-4">
              Ready to{" "}
              <span className="text-[#FACC15] neon-text">go live</span>?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Talk to our e-commerce team about your products, your market and your goals. We'll design a store that sells — and a plan that scales.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href="https://www.cybersolutiononline.com/contact-us/" target="_blank" rel="noreferrer"
                 className="inline-flex items-center gap-2 bg-gradient-brand text-primary-foreground font-semibold px-7 py-3.5 rounded-full shadow-glow hover:scale-[1.03] transition-transform animate-border-flow">
                <Calendar className="size-4" /> Request a Website & E-Commerce Consultation <ArrowRight className="size-4" />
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
          <a href="https://eshop.cybersolutiononline.com/" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">Shop</a>
          <a href="https://www.cybersolutiononline.com/our-services/" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">All Services</a>
        </div>
      </div>
    </footer>
  );
}
