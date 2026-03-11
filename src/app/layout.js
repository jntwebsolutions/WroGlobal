"use client";

import { Mona_Sans } from "next/font/google";
import { usePathname } from "next/navigation";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Header from "./common/header";
import Footer from "./common/footer";
import Loader from "./Loader";
import { useEffect, useState } from "react";
import Script from "next/script";

const monaSans = Mona_Sans({
  variable: "--font-mona-sans",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  // Loader state: only relevant for home page
  const [loading, setLoading] = useState(isHome); // ✅ START true ONLY if home

  // Bootstrap JS
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  // Loader logic for home page only
  useEffect(() => {
    if (!isHome) return; // 🔹 do nothing if not home

    const hasLoaded = sessionStorage.getItem("homeLoader");

    if (hasLoaded) {
      setLoading(false);
      return;
    }

    const timer = setTimeout(() => {
      setLoading(false);
      sessionStorage.setItem("homeLoader", "true");
    }, 1200);

    return () => clearTimeout(timer);
  }, [isHome]);

  const bodyId =
    pathname === "/"
      ? "home-page"
      : pathname.replace(/\//g, "-").substring(1) + "-page";

  return (
    <html lang="en" className={monaSans.variable}>
      <body id={bodyId}>
        {/* Google Analytics */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-BQSE8NC4P8"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-BQSE8NC4P8');
          `}
        </Script>

        {/* Loader ONLY for home */}
        {loading ? (
          <Loader />
        ) : (
          <>
            <Header />
            {children}
            <Footer />
          </>
        )}
      </body>
    </html>
  );
}
