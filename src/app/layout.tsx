import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono, Noto_Sans_Arabic } from "next/font/google";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { QueryProvider } from "@/components/QueryProvider";
import { MaintenanceGate } from "@/components/MaintenanceGate";
import { LOCALE_STORAGE_KEY } from "@/lib/cms";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoArabic = Noto_Sans_Arabic({
  variable: "--font-noto-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const localeBoot = `try{var r=localStorage.getItem(${JSON.stringify(LOCALE_STORAGE_KEY)});if(!r)return;var v=JSON.parse(r);if(v&&typeof v.code==="string")document.documentElement.lang=v.code;if(v&&(v.direction==="rtl"||v.direction==="ltr"))document.documentElement.dir=v.direction;}catch(e){}`;

export const metadata: Metadata = {
  title: "Unni B | Smarter. Faster. Better.",
  description: "Experience the next generation of productivity with Unni B — a powerful, beautiful and easy-to-use solution for your modern workflow.",
  keywords: ["Unni B", "productivity app", "modern workflow", "SaaS landing page", "next generation software"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" className="dark scroll-smooth" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} ${notoArabic.variable} min-h-screen bg-[var(--background)] text-[var(--foreground)] antialiased selection:bg-purple-500/30 selection:text-white transition-colors duration-300`}
      >
        <Script id="cms-locale" strategy="beforeInteractive">
          {localeBoot}
        </Script>
        <ThemeProvider>
          <QueryProvider>
            <LanguageProvider>
              <MaintenanceGate>{children}</MaintenanceGate>
            </LanguageProvider>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
