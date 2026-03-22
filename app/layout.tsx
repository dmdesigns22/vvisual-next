import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const neueMontreal = localFont({
  src: "../public/fonts/NeueMontreal-Bold.woff2",
  weight: "700",
  style: "normal",
  variable: "--font-nm",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vvisual",
  description: "Vvisual — model management agency",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${neueMontreal.variable} font-nm bg-white text-black`}>
        {children}
      </body>
    </html>
  );
}
