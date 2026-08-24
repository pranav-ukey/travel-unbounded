import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Travel Unbounded | Experiential Travel Experts",
  description:
    "Travel Unbounded creates experiential journeys across India and international destinations.",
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