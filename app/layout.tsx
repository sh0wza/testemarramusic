import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marra Music",
  description:
    "A produtora por trás de DVDs, EPs e videoclipes com direção, estética e visão de mercado.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
