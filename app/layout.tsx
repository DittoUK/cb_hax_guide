
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Chromebook Hacks",
    template: "%s | Chromebook Hacks"
  },
  description:
    "Chromebook guides, tutorials, tips and documentation.",
  metadataBase: new URL("https://chromebook.hacks.guide")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
