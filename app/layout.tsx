import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "Meridian Capital",
  description: "Institutional Portfolio Analytics Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}