import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import { ThemeProvider } from "./theme-provider";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AuraBlog // Insights on Code, Design & Productivity",
  description: "A highly curated developer & designer space covering Next.js, Tailwind CSS, engineering focus, and design systems. Built with Next.js, TanStack Query, and Tailwind v4.",
  metadataBase: new URL("https://aurablog.example.com"),
  openGraph: {
    title: "AuraBlog // Insights on Code, Design & Productivity",
    description: "A highly curated developer & designer space covering Next.js, Tailwind CSS, engineering focus, and design systems.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "AuraBlog // Insights on Code, Design & Productivity",
    description: "A highly curated developer & designer space covering Next.js, Tailwind CSS, engineering focus, and design systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${plusJakarta.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        <ThemeProvider>
          <Providers>
            {children}
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
