import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Insights, Resources & Industry News",
  description:
    "Ideas on AI, web development and digital growth, with practical guides and industry news from the Axiowntech team.",
  path: "/ourthought",
});

export default function Layout({ children }) {
  return children;
}
