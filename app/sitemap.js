import { siteUrl } from "@/lib/site.mjs";

export default function sitemap() {
  return [{ url: `${siteUrl}/` }];
}
