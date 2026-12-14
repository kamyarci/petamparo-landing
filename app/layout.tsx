import type { Metadata } from "next";
import { Nunito_Sans, Dela_Gothic_One } from "next/font/google";
import "./globals.css";

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito-sans",
  display: "swap",
});

const delaGothicOne = Dela_Gothic_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dela-gothic-one",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PetAmparo",
  description: "O cuidado nos conecta.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${nunitoSans.variable} ${delaGothicOne.variable}`}>{children}</body>
    </html>
  );
}
