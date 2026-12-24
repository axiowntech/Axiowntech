import HomePage from "@/components/HomePage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: { absolute: "Axiowntech | Websites, Apps, AI & Digital Marketing" },
  description:
    "Websites, apps, branding, marketing and automation, all from one team that helps your business get noticed and keep growing.",
  path: "/",
});

export default function Page() {
  return <HomePage />;
}
