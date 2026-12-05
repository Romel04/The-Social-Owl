import { Inter, JetBrains_Mono, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const bn = Noto_Sans_Bengali({ subsets: ["bengali"], variable: "--font-bn" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata = {
  title: "The Social Owl | Global AI-powered business growth partner",
  description: "The Social Owl is a global AI-powered marketing, lead generation and sales growth agency. Grow smarter, sell more, scale faster.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} ${bn.variable}`}>
      <body>{children}</body>
    </html>
  );
}