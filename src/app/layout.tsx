import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wispfolio — Capture Inspiration. Grow Projects. Share Journeys.",
  description:
    "Wispfolio helps creators, artists, students, indie developers, and startup founders grow their projects from idea to launch while sharing the journey with others.",
  keywords: ["project tracker", "creator platform", "portfolio", "inspiration", "indie dev"],
  openGraph: {
    title: "Wispfolio",
    description: "Capture Inspiration. Grow Projects. Share Journeys.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
