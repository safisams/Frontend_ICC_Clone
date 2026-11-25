import type { Metadata } from "next";

const OG_IMAGE = { url: "/assets/img/logo.png", width: 240, height: 90 };

type PageMeta = {
  path: string;
  title: string;
  description: string;
  keywords?: string;
  robots?: string;
  openGraph?: { title?: string; description?: string; type?: "website" | "article"; siteName?: string };
  twitter?: { card?: "summary" | "summary_large_image"; title?: string; description?: string };
};

/** Metadata for an inner page, laid out like the original site's meta tags (canonical, Open Graph, Twitter). */
export function pageMetadata({ path, title, description, keywords, robots, openGraph = {}, twitter }: PageMeta): Metadata {
  return {
    title,
    description,
    keywords,
    robots,
    alternates: { canonical: path },
    openGraph: {
      type: openGraph.type ?? "website",
      locale: "en_US",
      url: path,
      siteName: openGraph.siteName ?? "ICC Communication Ltd",
      title: openGraph.title ?? title,
      description: openGraph.description ?? description,
      images: [OG_IMAGE],
    },
    ...(twitter && {
      twitter: {
        card: twitter.card ?? "summary",
        title: twitter.title,
        description: twitter.description,
        images: [OG_IMAGE.url],
      },
    }),
  };
}
