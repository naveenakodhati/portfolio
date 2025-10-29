import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Naveena Kodhati | Portfolio",
  description: "Frontend & Full Stack Developer Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
