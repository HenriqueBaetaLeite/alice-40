import "./globals.css";
import { Great_Vibes, Playfair_Display, Inter } from "next/font/google";

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body
        className={`${greatVibes.variable} ${playfair.variable} ${inter.variable}`}
      >
        {children}
      </body>
    </html>
  );
}