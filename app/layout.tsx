import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Credit Expert - Smart, Fast, Effective Debt Recovery",
  description: "Professional debt recovery services in Georgia. A team of qualified lawyers and experts with extensive experience in financial market recovery.",
  keywords: "debt recovery, credit expert, georgia, legal services, financial recovery",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ka">
      <body className="antialiased">
        <LanguageProvider>
          <Navigation />
          <main className="min-h-screen pt-20">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
