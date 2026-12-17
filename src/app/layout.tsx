import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "./ClientLayout";

export const metadata: Metadata = {
  metadataBase: new URL("https://woodwork.studio"),
  title: { default: "Woodwork Studio | Bespoke Furniture & Millwork", template: "%s | Woodwork Studio" },
  description: "Bespoke furniture, architectural millwork, and heirloom restoration—crafted for spaces with a point of view.",
  openGraph: { type: "website", siteName: "Woodwork Studio", title: "Woodwork Studio", description: "Bespoke furniture and architectural millwork, crafted to last." },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <ClientLayout>
        {children}
      </ClientLayout>
    </html>
  );
}
