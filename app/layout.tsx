import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Service Temporarily Unavailable | University of Denver",
  description:
    "This University of Denver website is temporarily unavailable. Please try again shortly.",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* DU brand fonts: Neue Haas Unica and Sole Serif (Adobe Fonts) */}
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="" />
        <link rel="stylesheet" href="https://use.typekit.net/tir4vjc.css" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
