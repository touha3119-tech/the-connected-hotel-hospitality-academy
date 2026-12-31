import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://the-connected-hotel-hospitality-academy.creamypistachio4.chatgpt.site",
  ),
  title: {
    default: "The Connected Hotel | Hospitality Academy",
    template: "%s | The Connected Hotel",
  },
  description:
    "Free bilingual English and French hospitality education for revenue, distribution, reservations and hotel operations.",
  openGraph: {
    title: "The Connected Hotel | Hospitality Academy",
    description:
      "Free bilingual English and French hospitality education for revenue, distribution, reservations and hotel operations.",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1600,
        height: 900,
        alt: "The Connected Hotel Hospitality Academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Connected Hotel | Hospitality Academy",
    description:
      "Free bilingual English and French hospitality education for revenue, distribution, reservations and hotel operations.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
