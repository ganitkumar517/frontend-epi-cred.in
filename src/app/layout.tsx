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
  };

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

  useEffect(() => {
    const leadFormExist = localStorage.getItem("leadForm");
    const excludedRoutes = ["/auth", "/verify", "/dashboard", "/profile","/success"];
    
    const isExcludedRoute = excludedRoutes.some(route => pathName.includes(route));
    
    if (!leadFormExist && !isExcludedRoute) {
      const timer = setTimeout(() => {
        handleButtonClicked();
      }, 20000);
      
      return () => clearTimeout(timer);
    }
  }, [pathName]);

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
         {/* Microsoft Clarity Script */}
         <script type="text/javascript" dangerouslySetInnerHTML={{
          __html: `
                (function(c,l,a,r,i,t,y){
                    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                })(window, document, "clarity", "script", "pyd5ve3j8t");
            `,
        }} />
      </head>
      <body className={inter.className}>
        <Toaster position="top-right" />
        <Provider store={store}>
          <ValidateRoute>{children}</ValidateRoute>
          <ClaimFormDialog isShow={isDialogOpen} onClose={handleFormClose} prize='Explore Best Loan Offers' leadBySource="website other pages" />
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
                className="fixed bottom-16 w-[80px] h-[80px] right-1"
              aria-label="Explore More"
            >
              <Image 
                src="/icons/spinner.svg" 
                alt="" 
                width={100} 
                height={100} 
                className="transition-transform duration-3000 ease-in-out transform hover:rotate-180" 
              />
            </button>
          )}
        </Provider>
      </body>
    </html>
  );
}
