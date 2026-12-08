import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft, ShieldCheck, Cookie, Database, Users, Share2, Lock,
  CalendarClock, UserCheck, Phone, Mail, Eye, Trash2, Pencil, FileText,
} from "lucide-react";
import csLogo from "@/assets/cs-logo.jpg.asset.json";

const SITE = "https://cybersolutiononline.lovable.app";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Cybersolutiononline Eshop Ltd" },
      { name: "description", content: "What data Cybersolutiononline Eshop Ltd collects on this site, how it is used and stored, and who it is shared with." },
      { property: "og:title", content: "Privacy Policy — Cybersolutiononline Eshop Ltd" },
      { property: "og:description", content: "What data we collect on this site, how it is used and stored, and whether it is shared with third parties." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}/privacy` },
    ],
    links: [{ rel: "canonical", href: `${SITE}/privacy` }],
  }),
  component: PrivacyPage,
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
      { threshold: 0.12 }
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

/* -------- Building blocks -------- */
function Section({
  icon: Icon, title, children, delay = 0,
}: {
  icon: typeof ShieldCheck;
  title: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <section className="glass neon-border rounded-3xl p-6 sm:p-9">
        <div className="flex items-start gap-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/30">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-foreground">{title}</h2>
            <div className="mt-4 space-y-4 text-sm sm:text-base leading-relaxed text-muted-foreground">
              {children}
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_8px] shadow-accent/70" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const RETENTION = [
  { what: "Analytics detail (pages, country, device, errors)", how: "90 days" },
  { what: "Daily analytics summaries (visit and page-view counts)", how: "1 year" },
  { what: "Author account (email, display name, avatar link, role)", how: "Until you ask us to delete it" },
  { what: "Published news posts", how: "Until we remove them" },
  { what: "Hosting cookie", how: "Within 7 days" },
];

/* -------- Page -------- */
function PrivacyPage() {
  const y = useScrollY();

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {/* Ambient parallax */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-40 -left-32 size-[34rem] rounded-full bg-accent/20 blur-[120px]"
          style={{ transform: `translate3d(0, ${y * 0.12}px, 0)` }}
        />
        <div
          className="absolute top-1/3 -right-32 size-[30rem] rounded-full bg-cyan-400/10 blur-[130px]"
          style={{ transform: `translate3d(0, ${-y * 0.08}px, 0)` }}
        />
        <div
          className="absolute bottom-0 left-1/3 size-[26rem] rounded-full bg-accent/10 blur-[140px]"
          style={{ transform: `translate3d(0, ${-y * 0.05}px, 0)` }}
        />
      </div>

      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-3 min-h-11">
            <img src={csLogo.url} alt="Cybersolutiononline Eshop Ltd" width={36} height={36} className="h-8 w-auto rounded bg-white/95 p-0.5" />
            <span className="font-display text-sm font-semibold">Cybersolutiononline Eshop Ltd</span>
          </Link>
          <Link
            to="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border/60 px-4 text-xs font-medium text-muted-foreground transition hover:border-accent/50 hover:text-foreground sm:text-sm"
          >
            <ArrowLeft className="size-4" aria-hidden="true" /> Back to site
          </Link>
        </div>
      </header>

      <main className="relative mx-auto max-w-4xl px-4 pb-24 sm:px-6">
        {/* Hero */}
        <section className="pt-14 pb-10 sm:pt-20">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.28em] text-accent sm:text-sm">LEGAL</p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-6xl">
              Privacy <span className="text-[#FACC15] drop-shadow-[0_2px_12px_rgba(250,204,21,0.35)]">Policy</span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-lg">
              This page explains what personal data Cybersolutiononline Eshop Ltd collects when you
              visit this website or create an author account, how we use and store it, and who we
              share it with.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/40 px-4 py-2 text-xs text-muted-foreground sm:text-sm">
              <CalendarClock className="size-4 text-accent" aria-hidden="true" />
              Last updated: 8 December 2026
            </p>
          </Reveal>
        </section>

        <div className="space-y-6 sm:space-y-8">
          <Section icon={Users} title="Who we are">
            <p>
              Cybersolutiononline Eshop Ltd is a Mauritius-based technology company. We run this
              website and decide what happens to the personal data described here. You can reach us
              at{" "}
              <a className="text-accent hover:underline" href="mailto:info@cybersolutiononline.com">
                info@cybersolutiononline.com
              </a>{" "}
              or on{" "}
              <a className="text-accent hover:underline" href="tel:+23059691999">
                +230 5969 1999
              </a>
              .
            </p>
          </Section>

          <Section icon={Database} title="What we collect" delay={60}>
            <p className="font-medium text-foreground">Information you give us</p>
            <Bullets
              items={[
                "Your name, email address, phone number and message when you contact us by email or phone.",
                "Your email address, a display name and an optional avatar link when you create an author account, plus the password you choose (stored in a scrambled, one-way form that we cannot read back).",
                "Your name, email address and profile picture when you sign in with Google or Lovable, which those services pass to us.",
              ]}
            />
            <p className="pt-2 font-medium text-foreground">Information collected automatically</p>
            <Bullets
              items={[
                "Basic visit statistics for every visitor: pages visited, time on page, page speed and errors.",
                "Clicks and other actions on the site, and the technical details listed in the analytics section below.",
              ]}
            />
            <p className="pt-2 text-sm">
              We do not ask for payment card details, and this site does not collect payment data.
            </p>
          </Section>

          <Section icon={Eye} title="How we use your data" delay={60}>
            <Bullets
              items={[
                "To answer your enquiries, prepare quotes and deliver the services you ask for.",
                "To run the author workspace: verify who you are, remember your sign-in, and show your display name on the news items you publish.",
                "To understand which pages and services people are interested in, and to keep the site fast and working.",
                "To keep the site secure and investigate abuse or suspicious sign-in attempts.",
              ]}
            />
            <p>We do not sell your personal data, and we do not use it for automated decisions about you.</p>
          </Section>

          <Section icon={Cookie} title="Analytics and cookies" delay={60}>
            <p>
              This site uses Lovable's built-in visitor analytics. It uses no cookies, stores nothing
              on your device, does not keep your IP address and does not identify you. Lovable
              collects this data for us.{" "}
              <a className="text-accent hover:underline" href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">
                Lovable's privacy policy
              </a>{" "}
              explains how it handles it.
            </p>
            <p>It records:</p>
            <Bullets
              items={[
                "the pages you visit and where you came from,",
                "your country, browser, operating system and device type,",
                "how long you stay, how fast pages load, and errors,",
                "which buttons and links you click.",
              ]}
            />
            <p>
              We record clicks and other actions for every visitor, unless your browser sends a
              Global Privacy Control signal. We count basic visit statistics for every visitor: pages
              visited, time on page, page speed and errors. This uses no cookies and doesn't identify
              you.
            </p>
            <p>
              Detailed analytics data is kept for 90 days. Daily summaries — visit and page-view
              counts, the pages seen and where visitors came from — are kept for a year.
            </p>
            <p>
              Our hosting provider sets one strictly necessary cookie. It makes sure every page you
              load comes from the same version of the site. It holds no information about you and
              expires within 7 days.
            </p>
            <p>
              If you sign in as an author, our authentication service also stores small tokens in
              your browser so you stay signed in. They are removed when you sign out or they expire.
            </p>
          </Section>

          <Section icon={UserCheck} title="Author accounts and news" delay={60}>
            <p>
              The author workspace is for people we approve to publish. Your email address and
              display name are visible only to you and to us; your role (author or administrator)
              decides what you can publish.
            </p>
            <p>
              The display name you choose is shown publicly next to every news item you publish, so
              please pick a name you are happy for clients to see. News items you publish stay
              public until we remove them.
            </p>
          </Section>

          <Section icon={Share2} title="Who we share it with" delay={60}>
            <Bullets
              items={[
                "Lovable — hosts this site and runs the visitor analytics described above.",
                "Lovable Cloud — the database and sign-in service behind the author workspace and the news pages.",
                "Google — loads the web fonts used on this site and, if you choose it, handles your sign-in. Your browser sends its IP address and device details to Google when these load.",
                "www.cybersolutiononline.com — our shop site, whose product photos are displayed on our Products page. Your browser contacts that site to load those photos.",
                "External news feeds — the news tool can pull article headlines from third-party RSS feeds. Those requests come from our server and contain no visitor data.",
              ]}
            />
            <p>
              We share personal data with no advertising networks, data brokers or analytics
              resellers, and only ever with the services named above to operate the site.
            </p>
          </Section>

          <Section icon={Lock} title="How we keep it safe" delay={60}>
            <p>
              The site is served over HTTPS, passwords are stored in a scrambled form, and access to
              the news database is restricted by role, so only approved authors can publish and
              clients can only read items marked as published.
            </p>
            <p>
              No method of transmission or storage is completely secure, so we cannot promise
              absolute safety, but we keep access to personal data limited to the people and systems
              that need it.
            </p>
          </Section>

          <Section icon={CalendarClock} title="How long we keep it" delay={60}>
            <div className="overflow-hidden rounded-2xl border border-border/60">
              {RETENTION.map((row, i) => (
                <div
                  key={row.what}
                  className={`flex flex-col gap-1 px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-6 ${
                    i % 2 === 0 ? "bg-card/40" : ""
                  }`}
                >
                  <span className="text-muted-foreground">{row.what}</span>
                  <span className="shrink-0 font-medium text-foreground">{row.how}</span>
                </div>
              ))}
            </div>
            <p>
              Enquiries and account records are kept only as long as we need them for the job you
              contacted us about, or as long as the law requires.
            </p>
          </Section>

          <Section icon={Pencil} title="Your choices and rights" delay={60}>
            <p>You can ask us at any time to:</p>
            <Bullets
              items={[
                "tell you what personal data we hold about you,",
                "correct anything that is wrong,",
                "delete your author account and the data attached to it,",
                "stop contacting you about our services.",
              ]}
            />
            <p>
              You can also tell your browser to send a Global Privacy Control signal, and we will not
              record your clicks or other actions. If you are in Mauritius, the Personal Data
              Protection Act gives you rights over your personal data; if you are elsewhere, similar
              rights may apply where you live. The rules differ by country, so if you need advice on
              how they apply to you, please check with someone who knows the rules where you are.
            </p>
            <p>
              Email{" "}
              <a className="text-accent hover:underline" href="mailto:info@cybersolutiononline.com">
                info@cybersolutiononline.com
              </a>{" "}
              with the subject "Privacy request" and we will come back to you.
            </p>
          </Section>

          <Section icon={FileText} title="Changes to this policy" delay={60}>
            <p>
              If we change the way we handle personal data, we will update this page and change the
              "last updated" date above. The version published at the address of this page is the one
              that applies.
            </p>
          </Section>

          <Section icon={ShieldCheck} title="Contact us about privacy" delay={60}>
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href="mailto:info@cybersolutiononline.com"
                className="glass neon-border flex min-h-12 items-center gap-3 rounded-2xl px-4 py-3 text-sm transition hover:-translate-y-0.5"
              >
                <Mail className="size-5 text-accent" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-xs text-muted-foreground">Email</span>
                  <span className="truncate font-medium text-foreground">info@cybersolutiononline.com</span>
                </span>
              </a>
              <a
                href="tel:+23059691999"
                className="glass neon-border flex min-h-12 items-center gap-3 rounded-2xl px-4 py-3 text-sm transition hover:-translate-y-0.5"
              >
                <Phone className="size-5 text-accent" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-xs text-muted-foreground">Call us</span>
                  <span className="font-medium text-foreground">+230 5969 1999</span>
                </span>
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-background transition hover:brightness-110"
              >
                Back to the site
              </Link>
              <Link
                to="/news"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border/60 px-5 text-sm font-medium text-muted-foreground transition hover:border-accent/50 hover:text-foreground"
              >
                Read our news
              </Link>
            </div>
          </Section>

          <Reveal delay={40}>
            <p className="flex items-center gap-2 text-xs text-muted-foreground">
              <Trash2 className="size-3.5" aria-hidden="true" />
              We keep personal data only for the periods listed above and never sell it.
            </p>
          </Reveal>
        </div>
      </main>

      <footer className="relative border-t border-border/50 py-10">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <div className="flex items-center gap-3">
            <img src={csLogo.url} alt="Cybersolutiononline Eshop Ltd" width={32} height={32} className="h-8 w-auto rounded bg-white/95 p-0.5" />
            <span className="font-display text-sm font-semibold">Cybersolutiononline Eshop Ltd</span>
          </div>
          <div className="flex flex-col items-center gap-3 text-xs text-muted-foreground sm:flex-row sm:gap-6">
            <a href="tel:+23059691999" className="hover:text-accent transition">+230 5969 1999</a>
            <a href="mailto:info@cybersolutiononline.com" className="hover:text-accent transition">info@cybersolutiononline.com</a>
            <span>© {new Date().getFullYear()} Cybersolutiononline Eshop Ltd</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
