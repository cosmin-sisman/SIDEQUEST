import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./design.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "SIDEQUEST",
  description: "Side quests for live events. Play the festival, earn real rewards.",
};

export const viewport: Viewport = { themeColor: "#100c24", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=JetBrains+Mono:wght@700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
