"use client";
import { Inter } from "next/font/google";
import "./globals.css";
import { Provider } from "react-redux";
import { store } from "../store/Store";
import { useEffect, useState } from "react";
import ValidateRoute from "@/components/common/ValidateRoute";
import { Toaster } from 'react-hot-toast';

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [screenSize, setScreenSize] = useState(100);

  useEffect(() => {
    function getZoomLevel() {
      const zoomLevel = Math.round(
        (window.outerWidth / window.innerWidth) * 100
      );
      setScreenSize(zoomLevel);
    }

    getZoomLevel();
    window.addEventListener("resize", getZoomLevel);

    return () => window.removeEventListener("resize", getZoomLevel);
  }, []);

  return (
    <html lang="en" style={{ zoom: screenSize >= 125 ? "80%" : "" }}>
      <head>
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
      </head>
      <body className={inter.className}>
        <Toaster position="top-right" />
        <Provider store={store}>
          <ValidateRoute>{children}</ValidateRoute>
        </Provider>
      </body>
    </html>
  );
}
