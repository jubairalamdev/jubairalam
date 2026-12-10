import type { Metadata } from "next";
import { Bricolage_Grotesque, Poppins } from "next/font/google";

import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jubair Alam Alif",
  description: "Next Generation AI Web Engineer",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="">
        {children}
      </body>
    </html>
  );
}
