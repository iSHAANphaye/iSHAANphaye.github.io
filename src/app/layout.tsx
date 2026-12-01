import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Toaster } from "sonner";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { PROFILE } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.links.portfolio),
  title: `${PROFILE.name} | ${PROFILE.roleTitle}`,
  description: PROFILE.shortBio,
  openGraph: {
    title: `${PROFILE.name} — ${PROFILE.roleTitle}`,
    description: PROFILE.shortBio,
    url: PROFILE.links.portfolio,
    siteName: PROFILE.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.roleTitle}`,
    description: PROFILE.shortBio,
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem("color-scheme"),m=document.querySelector('meta[name="color-scheme"]');if(s==="dark"||s==="light"){if(m)m.content=s;document.documentElement.classList.toggle("dark",s==="dark");}else{var d=window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    url: PROFILE.links.portfolio,
    jobTitle: PROFILE.roleTitle,
    sameAs: [
      PROFILE.links.github,
      PROFILE.links.linkedin,
      PROFILE.links.leetcode,
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="font-sans antialiased bg-[var(--surface-canvas)] text-[var(--ink-primary)] selection:bg-blue-500/20 selection:text-[var(--ink-primary)] transition-colors duration-200">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>{children}</MotionProvider>
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}
