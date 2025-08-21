import type { Metadata } from "next";
import { Geist, Geist_Mono, Manrope } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/components/auth-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
})


const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sonar AI - Voice-Driven CRM",
  description: "Professional voice-driven AI system for customer relationship management and automated calling",
};

/**
 * Root layout component that wraps the app with global providers, fonts, and toasts.
 *
 * Renders the top-level HTML scaffold (<html lang="en"> and <body>) and applies global font CSS variables
 * to the body. Wraps children with ThemeProvider and AuthProvider and mounts a Toaster (top-right, dark).
 *
 * @param children - The page or app content to be rendered inside the layout; will receive theme and auth contexts.
 * @returns The root JSX layout for the application.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${manrope.variable} antialiased`} 
      >
        <ThemeProvider>
          <AuthProvider>
            {children}
            <Toaster position="top-right" theme="dark" />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}


