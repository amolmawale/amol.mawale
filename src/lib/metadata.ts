import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { getSiteUrl } from "@/lib/site";

const siteTitle = `${profile.name} | ${profile.role}`;

type PageMetadataOptions = {
  title?: string;
  description: string;
  path: string;
  index?: boolean;
  type?: "website" | "article";
  image?: string;
};

export function createPageMetadata({
  title,
  description,
  path,
  index = true,
  type = "website",
  image,
}: PageMetadataOptions): Metadata {
  const pageTitle = title ? `${title} | ${profile.name}` : siteTitle;

  return {
    title: title ?? { absolute: siteTitle },
    description,
    alternates: { canonical: path },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      title: pageTitle,
      description,
      url: path,
      siteName: profile.name,
      locale: "en_IN",
      type,
      ...(image ? { images: [image] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export function rootMetadata(): Metadata {
  const description = profile.introduction;

  return {
    metadataBase: new URL(getSiteUrl()),
    title: {
      default: siteTitle,
      template: `%s | ${profile.name}`,
    },
    description,
    applicationName: profile.name,
    authors: [{ name: profile.name, url: profile.linkedin }],
    creator: profile.name,
    alternates: { canonical: "/" },
    robots: { index: true, follow: true },
    openGraph: {
      title: siteTitle,
      description,
      url: "/",
      siteName: profile.name,
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: siteTitle,
      description,
    },
  };
}
