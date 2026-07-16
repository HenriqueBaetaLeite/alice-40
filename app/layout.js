import "./globals.css";

import { Allura, Cormorant_Garamond } from "next/font/google";

const allura = Allura({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "Alice 40 anos",
  description: "Convite Alice 40 anos",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body
        className={`
          ${allura.variable}
          ${cormorant.variable}
        `}
      >
        {children}
      </body>
    </html>
  );
}