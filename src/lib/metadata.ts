import type { Metadata } from "next";

export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "Greyline Web", locale: "en_GB", title, description, url: path },
    twitter: { title, description },
  };
}
