import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "K. Nisarga | Developer Portfolio",
  description: "Portfolio of K. Nisarga — MCA student, aspiring software developer, and curious builder.",
  keywords: ["K Nisarga", "developer portfolio", "MCA", "Python", "software developer"],
  authors: [{ name: "K. Nisarga" }],
  openGraph: { title: "K. Nisarga | Developer Portfolio", description: "Code, curiosity, and a little cherry blossom magic.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning>
    <body><ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} storageKey="nisarga-theme">{children}</ThemeProvider></body>
  </html>;
}