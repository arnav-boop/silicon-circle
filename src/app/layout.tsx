import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

export const metadata: Metadata = {
  metadataBase: new URL("https://thesiliconcircle.online"),
  title: "Silicon Circle — Make something together",
  description: "A welcoming community for teen creators to share projects, find collaborators, and learn by building together.",
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    type: "website",
    url: "https://thesiliconcircle.online",
    siteName: "Silicon Circle",
    title: "Silicon Circle — Make something together",
    description: "A welcoming community for teen creators to share projects, find collaborators, and learn by building together.",
  },
  twitter: {
    card: "summary",
    title: "Silicon Circle — Make something together",
    description: "A welcoming community for teen creators to share projects, find collaborators, and learn by building together.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-[var(--background)]">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}