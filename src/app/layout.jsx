import { Suspense } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MotionProvider } from "@/components/layout/motion-provider";
import { siteConfig } from "@/config/site";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata = {
  title: {
    default: siteConfig.title,
    template: "%s | Suitmedia",
  },
  description: siteConfig.description,
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={plusJakartaSans.variable}>
      <body className="flex min-h-screen flex-col bg-white text-[#222222] antialiased">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FF6600] focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#FF6600]"
          >
            Lewati ke konten utama
          </a>
          <Suspense
            fallback={
              <div
                aria-hidden="true"
                className="fixed inset-x-0 top-0 z-50 h-[72px] bg-[#FF6600]"
              />
            }
          >
            <Header />
          </Suspense>
          <main id="main-content" className="flex-1 pt-[72px]">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
