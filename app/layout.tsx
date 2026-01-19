import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "SEELD פיננסים | ביטוח, פנסיה ושירותים פיננסיים",
  description: "סוכנות ביטוח ופיננסים עם ליווי אישי. ביטוח רכב, דירה, בריאות, חיים, פנסיה ומשכנתאות. שמוליק מרציאנו - 052-309-7444",
  keywords: "ביטוח, פנסיה, משכנתא, ביטוח רכב, ביטוח דירה, ביטוח בריאות, סוכן ביטוח רעננה",
  openGraph: {
    title: "SEELD פיננסים | ביטוח, פנסיה ושירותים פיננסיים",
    description: "סוכנות ביטוח ופיננסים עם ליווי אישי",
    type: "website",
    locale: "he_IL",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
