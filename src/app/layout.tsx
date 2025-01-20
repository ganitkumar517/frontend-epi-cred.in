"use client";
import { Inter } from "next/font/google";
import "./globals.css";
import { Provider } from "react-redux";
import { store } from "../store/Store";
import { useEffect, useState } from "react";
import ValidateRoute from "@/components/common/ValidateRoute";
import { Toaster } from "react-hot-toast";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import Image from "next/image";
import { usePathname } from "next/navigation";
import ClaimFormDialog from "@/components/explore-more/ClaimFormDialog";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [screenSize, setScreenSize] = useState(100);
  const pathName = usePathname();
  const [isDialogOpen, setDialogOpen] = useState(false);


  const handleButtonClicked = () => {
    setDialogOpen(true);
  };

  const handleFormClose = () => {
    setDialogOpen(false);
  }; // State to track if button has been clicked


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

  const handleWhatsAppClick = () => {
    const whatsappMessage = `https://wa.me/918968839609?text=Hello%20Epicred%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.`;
    window.location.href = whatsappMessage;
  };

  useEffect(() => {
    const leadFormExist = localStorage.getItem("leadForm");
    if (!leadFormExist) {
      const handleUserActivity = () => {

        clearTimeout(timeoutId); // Clear the timeout on user activity
        timeoutId = setTimeout(() => { handleButtonClicked() }, 10000); // Set timeout for 5 seconds
      };

      let timeoutId = setTimeout(() => { handleButtonClicked() }, 10000); // Initial timeout

      window.addEventListener('click', handleUserActivity);
      window.addEventListener('keypress', handleUserActivity);
      window.addEventListener('mousemove', handleUserActivity);
      window.addEventListener('scroll', handleUserActivity);

      return () => {
        clearTimeout(timeoutId); // Cleanup timeout on unmount
        window.removeEventListener('click', handleUserActivity);
        window.removeEventListener('keypress', handleUserActivity);
        window.removeEventListener('mousemove', handleUserActivity);
        window.removeEventListener('scroll', handleUserActivity);
      };
    }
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
          {/* WhatsApp Floating Icon */}
          <ClaimFormDialog isShow={isDialogOpen}
            onClose={handleFormClose}
            prize='Explore Best Loan Offers'
            leadBySource="website other pages" />
          <button
            onClick={handleWhatsAppClick}
            className="fixed bottom-4 right-4 animate-bounce-3s w-[48px] h-[48px] bg-green-500 rounded-full p-1 shadow-lg hover:bg-green-600 transition-all"
            aria-label="Chat on WhatsApp"
          >
            <div className="text-white ">
              <WhatsAppIcon style={{ fontSize: "36px" }} />
            </div>
          </button>
          {/* Conditional Button for Explore More */}
          {pathName !== "/best-education-loans-with-rewards" && (
            <button
              onClick={() => window.location.href = "/best-education-loans-with-rewards"}
              className="fixed bottom-20 right-2 w-[64px] h-[64px]    "
              aria-label="Explore More"
            >
              <Image src="/icons/gift.gif" alt="" width={64} height={64} />
            </button>
          )}
        </Provider>
      </body>
    </html>
  );
}
