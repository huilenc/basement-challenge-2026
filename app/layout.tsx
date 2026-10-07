import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { shareImage } from "@/lib/sanity/image";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();

  const image = settings?.shareImage?.asset ? shareImage(settings.shareImage) : undefined;

  return {
    title: settings?.title,
    description: settings?.description,
    icons: settings?.favicon ? { icon: settings.favicon } : undefined,
    // The preview a link shows when shared. Posts replace it with their cover.
    openGraph: {
      type: "website",
      title: settings?.title ?? undefined,
      description: settings?.description ?? undefined,
      images: image ? [image] : undefined,
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const settings = await getSiteSettings();

  return (
    <html
      lang={settings?.language ?? "en"}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col selection:bg-accent selection:text-basement-black">{children}</body>
    </html>
  );
}
