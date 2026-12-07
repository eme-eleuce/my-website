import { Roboto_Mono, Alegreya_Sans_SC } from "next/font/google";
import "./globals.css";
import Navbar from "./components/navbar";

const a = Alegreya_Sans_SC({
  subsets: ["latin"],
  weight: ['400'],
  variable: "--font-display",
  display: "swap",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  weight: ['400'],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: {
    default: "luis eme",
    template: "%s | luis eme",
  },
  description:
    "Diseño y desarrollo de páginas web, y automatizaciones para negocios: cotizadores, pedidos por WhatsApp, reportes y procesos que hoy te consumen tiempo.",
  keywords: [
    "páginas web",
    "automatizaciones",
    "sitios web para negocios",
    "WhatsApp pedidos",
    "cotizador",
    "luis eme",
  ],
  authors: [{ name: "luis eme" }],
  creator: "luis eme",
  openGraph: {
    title: "luis eme",
    description:
      "Presencia online y automatizaciones prácticas para tu negocio: web, cotizadores, pedidos y reportes.",
    type: "website",
    locale: "es_ES",
  },
  twitter: {
    card: "summary",
    title: "luis eme",
    description:
      "Páginas web y automatizaciones para negocios: menos trabajo manual, más presencia online.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${a.className} ${robotoMono.variable}`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
