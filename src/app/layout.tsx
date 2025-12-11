import type { Metadata } from "next";
import { Montserrat, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
});

export const metadata: Metadata = {
  title: "Johann Egger | Guide de Haute Montagne UIAGM",
  description: "Guide de haute montagne certifié UIAGM basé en Suisse romande. Alpinisme, ski de randonnée et aventures en haute altitude.",
  keywords: "guide montagne, UIAGM, alpinisme, ski randonnée, Suisse, Fribourg",
  openGraph: {
    title: "Johann Egger | Guide de Haute Montagne",
    description: "Découvrez les Alpes suisses avec un guide professionnel certifié UIAGM",
    locale: "fr_CH",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${montserrat.variable} ${sourceSans.variable} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
