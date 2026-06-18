import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeScript } from "@/features/tema/components/ThemeScript";
import { SITE_NAME, SITE_URL } from "@/shared/config";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Sánguches de Amin | Sándwiches de Miga Frescos",
  description:
    "Sánguches de Amin - Sándwiches de miga artesanales de Jamón & Queso, frescos y sabrosos en el instituto. ¡Pedí el tuyo por WhatsApp!",
  keywords: [
    "sanguches",
    "sandwiches de miga",
    "comida estudiante",
    "la plata",
    "buenos aires",
    "sanguches de amin",
  ],
  authors: [{ name: SITE_NAME }],
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: SITE_NAME,
    title: "Sánguches de Amin | Miga fresca al instante",
    description:
      "Sándwiches de miga artesanales de Jamón & Queso, hechos hoy mismo. ¡Desde $2000 ARS!",
    images: ["/sanguches_miga.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: el ThemeScript setea data-theme en <html>
    // antes de que React hidrate, y eso es intencional.
    <html
      lang="es"
      suppressHydrationWarning
      className={`${inter.variable} ${jakarta.variable}`}
    >
      <body>
        <ThemeScript />
        {children}
      </body>
    </html>
  );
}
