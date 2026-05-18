import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Mulish } from "next/font/google";



export const metadata: Metadata = {
  title: 'Muthoot FinCorp Gold Loan | Trust, Speed & Transparency',
  description: 'Apply for instant gold loans from Muthoot FinCorp. Reliable, fast, and secure financial services for all your needs. Get the best value for your gold today.',
  keywords: ["Gold Loan, Muthoot FinCorp, Instant Loan, Secure Gold Loan, Financial Services"],
  openGraph: {
    "title": "Muthoot FinCorp Gold Loan",
    "description": "Apply for instant gold loans from Muthoot FinCorp. Secure and reliable.",
    "siteName": "Muthoot FinCorp"
  },
};

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${mulish.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
