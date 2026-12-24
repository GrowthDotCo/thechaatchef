import type { MetadataRoute } from "next";
const base = "https://www.thechaatchef.co.in";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/menu", "/gallery", "/chaat-catering", "/wedding-catering", "/corporate-catering", "/live-chaat-counters", "/chaat-catering-in-chandigarh", "/chaat-catering-in-mohali", "/chaat-catering-in-panchkula", "/chaat-catering-in-punjab", "/chaat-catering-in-shimla", "/chaat-catering-in-delhi", "/blog", "/blog/planning-live-chaat-counter", "/blog/corporate-event-catering-checklist", "/blog/choosing-food-counters"];
  return paths.map((path) => ({ url: base + path, changeFrequency: path === "/" ? "weekly" : "monthly", priority: path === "/" ? 1 : path === "/blog" ? 0.8 : 0.7 }));
}
