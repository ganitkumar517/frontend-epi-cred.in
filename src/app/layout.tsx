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
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Sarabun:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800&display=swap"
        />
        <HeadScript />
        <meta charSet="UTF-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-KSGTQNSW');`
          }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-6Q8XRWSQWM"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-6Q8XRWSQWM');
            `
          }}
        />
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
            <ValidateRoute>
              <DialogForm>{children}</DialogForm>
            </ValidateRoute>

            <button
              onClick={handleWhatsAppClick}
              className="fixed bottom-4 right-4 animate-bounce-3s w-[48px] h-[48px] bg-green-500 rounded-full p-1 shadow-lg hover:bg-green-600 transition-all"
              aria-label="Chat on WhatsApp"
            >
              <div className="text-white ">
                <WhatsAppIcon style={{ fontSize: "36px" }} />
              </div>
            </button>
            {(pathName !== "/best-education-loans-with-rewards" && pathName !== "/abroad-study-loan" && pathName !== "/partnership-with-us") && (
              <button
                onClick={() => window.location.href = "/best-education-loans-with-rewards"}
                className="fixed bottom-20 w-[50px] h-[50px] right-4 transition-transform duration-500 ease-in-out transform hover:rotate-180"
                aria-label="Explore More"
              >
                <Image
                  src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281135/spinning_wfnqw1.webp"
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
