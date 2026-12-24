export const SITE_URL = "https://www.axiowntech.com";

// Title, description, canonical address and sharing preview for one page
export function pageMeta({ title, description, path }) {
  const fullTitle = typeof title === "string" ? `${title} | Axiowntech` : title.absolute;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Axiowntech",
      locale: "en_IN",
      url: path,
      title: fullTitle,
      description,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "Axiowntech" }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/og.png"] },
  };
}
