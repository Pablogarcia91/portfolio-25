import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import GoogleAnalytics from "@/components/google-analytics";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

// Schibsted Grotesk for text (a newspaper grotesque, warm at small sizes),
// Bricolage Grotesque (optical sizes) for display headlines
const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pgarciadesign.org"),
  title: {
    default: "Pablo García · Senior Product Designer",
    template: "%s | Pablo García",
  },
  description: "Senior product designer in València. I find the gap between how systems work and how people actually think, then close it.",
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f4f1" },
    { media: "(prefers-color-scheme: dark)", color: "#151514" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        {/* Applies the saved theme (or the system one on first visit) before paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}})()`,
          }}
        />
      </head>
      <body className={`${schibsted.variable} ${bricolage.variable} font-sans antialiased`}>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:px-3 focus:py-2 focus:rounded-lg focus:bg-fg focus:text-bg focus:text-[13px]"
        >
          Skip to content
        </a>
        <GoogleAnalytics measurementId="G-V28NP3XGZ8" />
        <SiteHeader />
        <div id="content" tabIndex={-1} className="outline-none">
          {children}
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
