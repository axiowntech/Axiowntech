import { SITE_URL } from "@/lib/seo";

export default function sitemap() {
  return ["", "/ourservices", "/ourcore", "/ourthought", "/privacy-policy"].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
