import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Us, Vision & Mission",
  description:
    "Meet Axiowntech: who we are, our vision and mission, and the leadership team behind our websites, apps and digital work.",
  path: "/ourcore",
});

export default function Layout({ children }) {
  return children;
}
