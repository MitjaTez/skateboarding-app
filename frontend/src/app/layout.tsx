import type { Metadata } from "next";
import { Abel, Playfair_Display, Roboto, Geist } from "next/font/google";
import "./globals.css";
import { Providers } from "../providers/Providers";
import Navbar from "../components/navigation/Navbar";
import { cn } from "@/lib/utils";
import Footer from "../components/footer/Footer";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const abel = Abel({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-abel",
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});
const roboto = Roboto({ subsets: ["latin"], variable: "--font-roboto" });

export const metadata: Metadata = {
  title: {
    default: "Skateboarding Slovenia",
    template: "%s | Skateboarding Slovenia",
  },
  description: "Discover, share, and explore the best skate spots in Slovenia.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cn(
        abel.variable,
        playfair.variable,
        roboto.variable,
        "font-sans",
        geist.variable,
      )}
    >
      <body>
        <Providers>
          <Navbar /> {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
