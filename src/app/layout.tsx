'use client';

import { Inter } from 'next/font/google';
import './globals.css';
import { Provider } from 'react-redux';
import { store } from './store/Store';
import { useEffect, useState } from 'react';
import ValidateRoute from './validateRoute';
import { BrowserRouter } from 'react-router-dom';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [screenSize, setScreenSize] = useState(100);

  useEffect(() => {
    function getZoomLevel() {
      const zoomLevel = Math.round((window.outerWidth / window.innerWidth) * 100);
      setScreenSize(zoomLevel);
    }

    getZoomLevel();
    window.addEventListener('resize', getZoomLevel);

    return () => window.removeEventListener('resize', getZoomLevel);
  }, []);

  return (
    <html lang="en" style={{ zoom: screenSize >= 125 ? '80%' : '100%' }}>
      <head>
        <meta charSet="UTF-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=0.8" />
        <title>EpiCred</title>
        <link href="https://fonts.googleapis.com/css2?family=Sarabun:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800&display=swap"
          rel="stylesheet" />
        <link
          rel="icon"
          href="/image/titleLogo.svg"
          type="image/x-icon"
        />
      </head>
      <body className={inter.className}>
        <Provider store={store}>
        <BrowserRouter>
          <ValidateRoute>
          {children}
          </ValidateRoute>
          </BrowserRouter>
        </Provider>
      </body>
    </html>
  );
}