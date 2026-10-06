import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Wifi, ShieldCheck, Cloud, Cpu, ShoppingBag, Headset,
  ArrowRight, CheckCircle2, ArrowLeft,
} from "lucide-react";
import ProductRoller from "@/components/ProductRoller";


export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products & Solutions — Cyber Solution" },
      { name: "description", content: "Explore Cyber Solution's product hub: Networking, CCTV, Cloud, Smart Business Tech, Website & E-Commerce and IT Managed Services." },
      { property: "og:title", content: "Products & Solutions — Cyber Solution" },
      { property: "og:description", content: "Interactive product hub covering networking, security, cloud, smart business, e-commerce and IT managed services." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cybersolutiononline.lovable.app/products" },
    ],
    links: [{ rel: "canonical", href: "https://cybersolutiononline.lovable.app/products" }],
  }),
  component: ProductsPage,
});

type Category = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  external?: boolean;
  accent: string; // tailwind gradient stops
};

const CATEGORIES: Category[] = [
  {
    id: "networking",
    title: "Networking Solutions",
    tagline: "Future-proof connectivity infrastructure.",
    description: "High-performance infrastructure for seamless business connectivity.",
    features: ["Wi-Fi deployment", "Structured cabling", "UTP & patch cords", "Patch panels & racks", "Transmission equipment"],
    icon: Wifi,
    href: "/networking",
    accent: "from-cyan-400/70 to-blue-500/70",
  },
  {
    id: "security",
    title: "CCTV & Security",
    tagline: "Advanced surveillance & access control.",
    description: "Enterprise-grade surveillance & access control featuring Hikvision & Dahua.",
    features: ["Analog/IP Cameras & NVRs", "IP/Analog Intercoms", "Face / Fingerprint / Card access", "Hotel locks & ZK Teco terminals", "EAS retail & Ezviz smart home"],
    icon: ShieldCheck,
    href: "/cctv",
    accent: "from-emerald-400/70 to-teal-500/70",
  },
  {
    id: "cloud",
    title: "Cloud & Resilience",
    tagline: "Migrations, backups & disaster recovery.",
    description: "Secure cloud migrations, hybrid infrastructure, and disaster recovery.",
    features: ["Automated backups", "Off-site recovery", "Hybrid cloud architectures", "Managed migrations"],
    icon: Cloud,
    href: "/cloud",
    accent: "from-sky-400/70 to-indigo-500/70",
  },
  {
    id: "smart",
    title: "Smart Business Tech",
    tagline: "AI tools, automation & IoT.",
    description: "AI-driven tools, automation, and IoT for smarter, faster operations.",
    features: ["AI workflow automation", "Smart environment sensors", "IoT-enabled management"],
    icon: Cpu,
    href: "/smart-business",
    accent: "from-fuchsia-400/70 to-purple-500/70",
  },
  {
    id: "ecommerce",
    title: "Website & E-Commerce",
    tagline: "Conversion-driven digital stores.",
    description: "Conversion-driven websites and digital storefronts with secure payment & logistics.",
    features: ["Web design & UX", "E-marketing services", "E-commerce platform development"],
    icon: ShoppingBag,
    href: "/ecommerce",
    accent: "from-amber-400/70 to-orange-500/70",
  },
  {
    id: "managed",
    title: "IT Managed Services",
    tagline: "Proactive consultancy & support.",
    description: "Proactive, tailormade consultancy, maintenance, and support.",
    features: ["Dedicated support desk", "Hardware maintenance (UPS, Power Packs, HDDs)", "IT consultancy & roadmap"],
    icon: Headset,
    href: "#managed-details",
    accent: "from-rose-400/70 to-pink-500/70",
  },
];

function useReveal<T extends HTMLElement>(delay = 0) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => el.classList.add("in"), delay);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return ref;
}

function ProductsPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#05070d] text-white">
      <Background />
      <TopBar />
      <StickyMenu />
      <ProductRoller />
      <Hero />

      <Grid />
      <ManagedDetails />
      <CTA />
      <Footer />
      <style>{`
        .reveal { opacity: 0; transform: translateY(14px); transition: opacity .7s ease, transform .7s ease; }
        .reveal.in { opacity: 1; transform: none; }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
}

function Background() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(56,189,248,0.18),transparent_60%),radial-gradient(50%_40%_at_80%_30%,rgba(168,85,247,0.15),transparent_60%),radial-gradient(50%_40%_at_10%_60%,rgba(16,185,129,0.12),transparent_60%)]" />
      <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:48px_48px]" />
    </div>
  );
}

function TopBar() {
  return (
    <header className="relative z-20 border-b border-white/10 backdrop-blur bg-black/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white transition min-h-11">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
        <Link
          to="/"
          className="text-xs sm:text-sm font-semibold tracking-wide bg-gradient-to-r from-cyan-300 to-fuchsia-300 bg-clip-text text-transparent"
        >
          CYBER SOLUTION
        </Link>
      </div>
    </header>
  );
}

function StickyMenu() {
  return (
    <nav className="sticky top-0 z-30 border-b border-white/10 backdrop-blur-xl bg-black/50">
      <div className="mx-auto max-w-7xl px-3 sm:px-6">
        <ul className="flex gap-1 sm:gap-2 overflow-x-auto no-scrollbar py-2">
          {CATEGORIES.map((c) => (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs sm:text-sm text-white/80 hover:text-white hover:bg-white/10 transition min-h-11"
              >
                <c.icon className="h-4 w-4" />
                {c.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <style>{`.no-scrollbar::-webkit-scrollbar{display:none}.no-scrollbar{scrollbar-width:none}`}</style>
    </nav>
  );
}

function Hero() {
  const ref = useReveal<HTMLDivElement>(0);
  return (
    <section className="relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-14 sm:pt-20 pb-10 text-center">
        <div ref={ref} className="reveal">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] tracking-wider uppercase text-white/70">
            Interactive Product Hub
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl md:text-6xl font-black tracking-tight">
            Solutions built for{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-fuchsia-300 bg-clip-text text-transparent">
              modern businesses
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-white/70">
            Explore our six product families. Each card links to a dedicated solutions page with
            deployments, features and expert consultancy.
          </p>
        </div>
      </div>
    </section>
  );
}

function Grid() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {CATEGORIES.map((cat, i) => (
            <CategoryCard key={cat.id} cat={cat} delay={i * 60} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryCard({ cat, delay }: { cat: Category; delay: number }) {
  const ref = useReveal<HTMLDivElement>(delay);
  const Icon = cat.icon;
  return (
    <div ref={ref} id={cat.id} className="reveal group scroll-mt-24">
      <article className="relative h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20 hover:bg-white/[0.07] hover:shadow-[0_20px_60px_-15px_rgba(56,189,248,0.35)]">
        <div className={`absolute inset-x-0 -top-px h-px bg-gradient-to-r ${cat.accent} opacity-70`} />
        <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${cat.accent} shadow-inner shadow-black/30`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <h3 className="mt-4 text-lg sm:text-xl font-bold">{cat.title}</h3>
        <p className="mt-1 text-sm text-white/60">{cat.tagline}</p>
        <p className="mt-3 text-sm text-white/80">{cat.description}</p>
        <ul className="mt-4 space-y-1.5">
          {cat.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-xs sm:text-sm text-white/75">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300/90" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          {cat.href.startsWith("#") ? (
            <a
              href={cat.href}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold text-white hover:bg-white/20 transition min-h-12"
            >
              View Solutions <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          ) : (
            <Link
              to={cat.href}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-400 px-4 py-3 text-sm font-semibold text-black hover:brightness-110 transition min-h-12"
            >
              View Solutions <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      </article>
    </div>
  );
}

function ManagedDetails() {
  const ref = useReveal<HTMLDivElement>(0);
  return (
    <section id="managed-details" className="relative scroll-mt-24">
      <div ref={ref} className="reveal mx-auto max-w-7xl px-4 sm:px-6 pb-16">
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-10 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-rose-400/70 to-pink-500/70">
              <Headset className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black">IT Managed Services</h2>
          </div>
          <p className="mt-4 max-w-3xl text-white/75">
            A dedicated partner for proactive monitoring, maintenance and consultancy — so your teams
            stay focused on the business while we keep the tech running.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              { t: "Dedicated Support", d: "Priority helpdesk with SLA-backed response times." },
              { t: "Hardware Maintenance", d: "UPS, Power Packs, HDDs and every device we install." },
              { t: "IT Consultancy", d: "Roadmaps aligned with your business goals and budgets." },
            ].map((b) => (
              <div key={b.t} className="rounded-2xl border border-white/10 bg-black/30 p-5">
                <h3 className="font-semibold">{b.t}</h3>
                <p className="mt-2 text-sm text-white/70">{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 pb-20 text-center">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/10 via-white/[0.04] to-fuchsia-500/10 p-8 sm:p-12 backdrop-blur-xl">
          <h2 className="text-2xl sm:text-4xl font-black">Not sure where to start?</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/70">
            Book a discovery call and we'll map the right stack to your goals.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-400 px-6 py-3 text-sm font-semibold text-black hover:brightness-110 transition min-h-12"
            >
              Talk to an Expert <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition min-h-12"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-8 text-center text-xs text-white/50">
      © {new Date().getFullYear()} Cyber Solution — Products & Solutions
    </footer>
  );
}
