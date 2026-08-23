import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { NationProvider } from "@/contexts/NationContext";
import { SidebarProvider } from "@/contexts/SidebarContext";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: "Concord — Cross-Border Citizen Infrastructure Intelligence Platform",
  description: "Pluggable BRICS Statutory Rulesets, Gemini AI Evidence Citations & Sovereign Human-in-the-Loop Governance for Civic Infrastructure.",
  icons: {
    icon: "/favicon.ico"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.className} ${inter.variable}`}>
      <body className={`${inter.className} min-h-screen bg-white antialiased text-slate-900 selection:bg-primary/15 selection:text-primary`}>
        <ThemeProvider>
          <LanguageProvider>
            <NationProvider>
              <SidebarProvider>
                {children}
              </SidebarProvider>
            </NationProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
