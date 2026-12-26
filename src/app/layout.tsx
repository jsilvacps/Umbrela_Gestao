import "./globals.css";
import type { Metadata, Viewport } from "next";
import PresenceTracker from "@/components/PresenceTracker";
import MensagemCliente from "@/components/MensagemCliente";
import PWAInstallBanner from "@/components/PWAInstallBanner";

export const metadata: Metadata = {
  title: "Umbrela Gestão",
  description: "Sistema PDV para qualquer tipo de comércio",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Umbrela Gestão",
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192x192.png",  sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#16a34a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <PresenceTracker />
        <PWAInstallBanner />
        {children}
        <MensagemCliente />
      </body>
    </html>
  );
}
