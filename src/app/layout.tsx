import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Personal portfolio!",
  openGraph: {
    title: "Portfolio",
    description: "Personal portfolio for aestxz.",
    images: "https://github.com/aestxz.png",
  }
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", "font-sans", inter.variable)}
    >
      <body 
        className="min-h-full flex flex-col bg-primary-background-color text-primary-foreground"
      >{children}</body>
    </html>
  );
}
