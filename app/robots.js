import { siteUrl } from "@/lib/site.mjs";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/resume" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
