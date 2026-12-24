import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Web, App, AI & Digital Marketing Services",
  description:
    "Website and app development, e-commerce, UI/UX design, SEO, AI automation, CRM software, branding and digital marketing, all from one team.",
  path: "/ourservices",
});

export default function Layout({ children }) {
  return children;
}
