import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "https://cybersolutiononline.lovable.app";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/products", changefreq: "weekly", priority: "0.9" },
          { path: "/news", changefreq: "daily", priority: "0.8" },
          { path: "/networking", changefreq: "monthly", priority: "0.8" },
          { path: "/cctv", changefreq: "monthly", priority: "0.8" },
          { path: "/ecommerce", changefreq: "monthly", priority: "0.8" },
          { path: "/cybersecurity", changefreq: "monthly", priority: "0.8" },
          { path: "/cloud", changefreq: "monthly", priority: "0.8" },
          { path: "/emarketing", changefreq: "monthly", priority: "0.8" },
          { path: "/gps-fleet", changefreq: "monthly", priority: "0.8" },
          { path: "/pos", changefreq: "monthly", priority: "0.8" },
          { path: "/solar", changefreq: "monthly", priority: "0.8" },
          { path: "/accounting", changefreq: "monthly", priority: "0.8" },
          { path: "/gaming", changefreq: "monthly", priority: "0.8" },
          { path: "/smart-business", changefreq: "monthly", priority: "0.8" },
          { path: "/privacy", changefreq: "yearly", priority: "0.3" },
        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
