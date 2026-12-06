import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { OrderProvider } from "@/components/OrderContext";
import { site } from "@/content/site";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

/*
  Fontes hospedadas no projeto (app/fonts, subconjunto latin do Google Fonts, licença OFL).
  next/font/google baixa no build e, se a rede falha, cai para Arial sem quebrar o build.
*/
const outfit = localFont({
  src: "./fonts/Outfit-Variable.woff2",
  weight: "400 600",
  variable: "--font-outfit",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});
const instrumentSerif = localFont({
  src: [
    { path: "./fonts/InstrumentSerif-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/InstrumentSerif-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
  fallback: ["Georgia", "serif"],
});
const manrope = localFont({
  src: "./fonts/Manrope-Variable.woff2",
  weight: "400 600",
  variable: "--font-manrope",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: ["/og.jpg"] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8F6" },
    { media: "(prefers-color-scheme: dark)", color: "#141212" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: o script do tema define data-theme antes da hidratação
    <html lang="pt-BR" className={`${outfit.variable} ${instrumentSerif.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        {/* define o tema antes da primeira pintura (escolha salva ou sistema), sem piscar */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <OrderProvider>{children}</OrderProvider>
      </body>
    </html>
  );
}
