import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { SITE_CONFIG } from "@/lib/constants";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://miandari.dev"),
  title: {
    default: SITE_CONFIG.title,
    template: "%s | Mostafa Miandari Hossein",
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Mostafa Miandari",
    "Computational Social Science",
    "NLP",
    "Machine Learning",
    "PhD Candidate",
    "University of Toronto",
    "LLM",
    "Social Media Research",
  ],
  authors: [{ name: "Mostafa Miandari Hossein" }],
  creator: "Mostafa Miandari Hossein",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://miandari.dev",
    siteName: "Mostafa Miandari Hossein",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0B" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen bg-background text-foreground">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
