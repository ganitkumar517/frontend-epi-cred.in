"use client";
import { Inter } from "next/font/google";
import "./globals.css";
import { Provider } from "react-redux";
import { store } from "../store/Store";
import { Suspense, useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";
import { usePathname } from "next/navigation";
import Script from "next/script"; // ✅ Import Next.js Script component

import dynamic from 'next/dynamic';
import DialogForm from "./DialogForm";

const WhatsAppIcon = dynamic(() => import("@mui/icons-material/WhatsApp"));
const Image = dynamic(() => import("next/image"));
const HeadScript = dynamic(() => import('@/utils/HeadScript'));
const ValidateRoute = dynamic(() => import("@/components/common/ValidateRoute"));
const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [screenSize, setScreenSize] = useState(100);
  const pathName = usePathname();



  useEffect(() => {
    function getZoomLevel() {
      const zoomLevel = Math.round((window.outerWidth / window.innerWidth) * 100);
      setScreenSize(zoomLevel);
    }

    getZoomLevel();
    window.addEventListener("resize", getZoomLevel);

    return () => window.removeEventListener("resize", getZoomLevel);
  }, []);

  const handleWhatsAppClick = () => {
    const whatsappMessage = `https://wa.me/918968839609?text=Hello%20Epicred%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.`;
    window.location.href = whatsappMessage;
  };




  return (
    <html suppressHydrationWarning lang="en" style={{ zoom: screenSize >= 125 ? "80%" : "" }}>
      <head>
        <HeadScript />
        <meta charSet="UTF-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta
          name="description"
          content="EpiCred offers personalized educational loans, financial tools, and expert counseling for students to achieve their dream destinations."
        />
        <title>EpiCred - Fund your study abroad dream</title>
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link rel="icon" href="/image/titleLogo.png" type="image/x-icon" />
        <Script id="meta-pixel" strategy="lazyOnload">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}
            (window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');

            fbq('init', '1162315548955153');
            fbq('track', 'PageView');
          `}
        </Script>
        <Script
          id="google-analytics"
          strategy="lazyOnload"
          src="https://www.googletagmanager.com/gtag/js?id=G-6Q8XRWSQWM"
        />
        <Script id="google-analytics-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-6Q8XRWSQWM');
          `}
        </Script>
        <noscript>
          <img height="1" width="1" style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1162315548955153&ev=PageView&noscript=1"
          />
        </noscript>
      </head>
      <body className={inter.className}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KSGTQNSW"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>

        <Toaster position="top-right" />
        <Suspense fallback={<div>...loading</div>}>
          <Provider store={store}>
            <ValidateRoute>{children}</ValidateRoute>
            <DialogForm />
            <button
              onClick={handleWhatsAppClick}
              className="fixed bottom-4 right-4 animate-bounce-3s w-[48px] h-[48px] bg-green-500 rounded-full p-1 shadow-lg hover:bg-green-600 transition-all"
              aria-label="Chat on WhatsApp"
            >
              <div className="text-white ">
                <WhatsAppIcon style={{ fontSize: "36px" }} />
              </div>
            </button>
            {pathName !== "/best-education-loans-with-rewards" && (
              <button
                onClick={() => window.location.href = "/best-education-loans-with-rewards"}
                className="fixed bottom-20 w-[50px] h-[50px] right-4 transition-transform duration-500 ease-in-out transform hover:rotate-180"
                aria-label="Explore More"
              >
                <Image
                  src="/icons/spinning.svg"
                  alt=""
                  width={50}
                  height={50}
                  className=""
                  priority
                />
              </button>
            )}
          </Provider>
        </Suspense>
      </body>
    </html>
  );
}
