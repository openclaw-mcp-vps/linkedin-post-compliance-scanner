import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LinkedIn Post Compliance Scanner",
  description: "Scan LinkedIn posts for compliance violations before publishing. Built for finance, healthcare, and legal professionals."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1776fe2e-9d63-49e2-97ac-4f6ee24232cf"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
