import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });

const SITIO = process.env.NEXT_PUBLIC_SITIO_URL ?? "http://localhost:3000";
const DESCRIPCION =
  "Invierte en ganado desde tu casa, con seguridad y transparencia: cada paso queda registrado en blockchain.";

export const metadata: Metadata = {
  metadataBase: new URL(SITIO),
  title: { default: "BovInvest · Sé ganadero desde tu casa", template: "%s · BovInvest" },
  description: DESCRIPCION,
  icons: { icon: "/images/favicon.png", apple: "/images/icon.png" },
  openGraph: {
    title: "BovInvest · Sé ganadero desde tu casa",
    description: DESCRIPCION,
    locale: "es_BO",
    type: "website",
    images: [{ url: "/images/negocio/portada-ganado.jpg" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${outfit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
