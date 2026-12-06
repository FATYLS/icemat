import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "icemat — matcha glacé, Paris 11e",
  description: "Matcha d'Uji fouetté à la minute et servi sur glace. Un film qu'on fait avancer au scroll.",
  openGraph: { title: "icemat — matcha glacé", description: "Le froid commence ici.", images: ["/frames/f_120.jpg"] },
};

export const viewport: Viewport = { themeColor: "#070d08" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT,WONK@9..144,300..900,0..100,0..1&family=Inter+Tight:wght@400;500;600&display=swap" rel="stylesheet" />
        <link rel="preload" as="image" href="/frames/f_000.jpg" />
      </head>
      <body>{children}</body>
    </html>
  );
}
