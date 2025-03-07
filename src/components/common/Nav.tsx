"use client";
import React, { ReactNode, useState, useEffect } from "react";
import Image from "next/image";
const Logo =
  "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731586240/HomePage/qsnxylb2tv9oe3fs0e0c.svg";
import ProgressBar from "react-scroll-progress-bar";
import Typography from "@mui/material/Typography";
import Fade from "@mui/material/Fade";
import Paper from "@mui/material/Paper";
import { Popper } from "@mui/material";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
const HamburgerIcon =
  "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732174561/image/kjsqu0yj0xh1whvkadih.svg";
import { navContent } from "../../constants/navConstant";
import DrawerContent from "./DrawerContent";
import { useRouter } from "next/navigation";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import Link from "next/link";

interface NavProps {
  children: ReactNode;
}

const Nav: React.FC<NavProps> = ({ children }) => {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setHasScrolled(scrollPosition > 0);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleClick = (event: React.MouseEvent<HTMLElement>, index: number) => {
    if (open === index) {
      handleClose();
    } else {
      document.body.style.position = "static";
      document.body.style.paddingRight = "4.5px";
      document.body.style.overflow = "hidden";
      setAnchorEl(event.currentTarget);
      setOpen(index);
    }
  };

  const handleClose = () => {
    document.body.style.position = "static";
    document.body.style.paddingRight = "0px";
    document.body.style.overflowY = "scroll";
    setOpen(null);
    setAnchorEl(null);
  };

  const handleOnClickToggle = (name: string) => {
    document.body.style.position = "static";
    document.body.style.paddingRight = "0px";
    document.body.style.overflowY = "scroll";
    setDrawerOpen(false);
    const route = name.split(" ").join("-").toLowerCase();
    // if (typeof window !== "undefined") {
    //   window.location.href = `/${route}`;
    // }
    return `/${route}`
  };

  const handleContactToggle = (index: number) => {
    // if (typeof window !== "undefined") {
    if (index === 0) {
      const whatsappMessage = `https://wa.me/918968839609?text=Hello%20Epicred%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.`;
      // window.location.href = whatsappMessage;
      return whatsappMessage;
    } else if (index === 1) {
      // window.location.href = "tel:918968839609";
      return "tel:918968839609"
    } else if (index === 2) {
      // window.location.href = "mailto:info@epicred.in";
      return "mailto:info@epicred.in"
    }
    // }
  };

  const handleDashboardToggle = (name: string) => {
    if (name === "Login as Agent") {
      // router.push("https://agent.epicred.in/");
      return "https://agent.epicred.in/"
    }
  };

  const toggleDrawer =
    (open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
      if (
        event &&
        event.type === "keydown" &&
        ((event as React.KeyboardEvent).key === "Tab" ||
          (event as React.KeyboardEvent).key === "Shift")
      ) {
        return;
      }

      setDrawerOpen(open);
    };

  // Click outside handler to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (anchorEl && !anchorEl.contains(event.target as Node)) {
        handleClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [anchorEl]);

  const id = open !== null ? `spring-popper-${open}` : undefined;
  const popperContent = (menuItem: any) => (
    <ul className="list-none p-0 m-0 flex gap-x-2 py-2 flex-col">
      {menuItem.subItems.map((subItem: any, subIndex: number) => (
        <Link href={menuItem.name === "Contact" ? handleContactToggle(subIndex) || '/' : menuItem.name === "Dashboard" ? handleDashboardToggle(subItem.name) || '/' : handleOnClickToggle(subItem.name) || '/'}>
          <li
            key={subIndex}
            className="hover:bg-[#EDF3FD] rounded-[4px] py-2 px-4 cursor-pointer flex items-center gap-4"
          // onClick={() =>
          //   menuItem.name === "Contact"
          //     ? handleContactToggle(subIndex)
          //     : menuItem.name === "Dashboard"
          //       ? handleDashboardToggle(subItem.name)
          //       : handleOnClickToggle(subItem.name)
          // }
          >
            <Image src={subItem.icon} alt="icon" width={16} height={16} />
            <Typography
              sx={{ fontWeight: "bold", color: "#111B29" }}
              className="!font-sarabun"
            >
              {subItem.name}
            </Typography>
          </li>
        </Link>
      ))}
    </ul>
  );

  return (
    <div>
      <header
        id="nav"
        className={`sticky top-0 left-0 right-0 z-[50000] ${hasScrolled ? "shadow-md" : ""
          } transition-all`}
      >
        <div className="flex  items-center justify-between lg:px-3 xl:px-14 px-4 md:px-12 h-[60px] bg-white">
          <a
            href="/"
            className="flex items-center space-x-3 rtl:space-x-reverse"
          >
            <Image
              src={Logo}
              alt="Logo"
              width={142}
              height={34}
              layout="intrinsic"
            />
          </a>
          <div className="flex items-center gap-4 md:gap-16 lg:gap-2 xl:gap-5">
            <ul className="hidden  xl:flex lg:flex p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row gap-10 lg:gap-3 xl:gap-7 md:mt-0 md:border-0 md:bg-white">
              {navContent.map((menuItem, index) => (
                <li key={index} className="cursor-pointer relative">
                  <div
                    onClick={(e) => handleClick(e, index)}
                    className={`cursor-pointer text-[#3A3A3A] lg:text-sm xl:text-base text-base p-4 bg-transparent flex items-center gap-0 whitespace-nowrap ${open === index ? "text-gradient" : ""
                      }`}
                  >
                    <p className="whitespace-nowrap">{menuItem.name}</p>
                    <KeyboardArrowDownIcon
                      className="transition-all duration-300 ease-in-out"
                      style={{
                        fill: open === index
                          ? "url(#gradient1)"
                          : "#3A3A3A", // Default color
                        transition: "fill 0.3s ease-in-out",
                      }}
                    />
                    {/* Define the gradient in an SVG filter */}
                    <svg width="0" height="0">
                      <defs>
                        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#da00ff" />
                          <stop offset="100%" stopColor="#4479ce" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  <Popper
                    id={id}
                    open={open === index}
                    anchorEl={anchorEl}
                    transition
                    placement={"bottom"}
                    className="z-50"
                    sx={{
                      pr: "10px",
                      pt: "10px",
                      opacity: 1,
                      transform: "none",
                      transition:
                        "opacity 393ms cubic-bezier(0.4, 0, 0.2, 1) 0ms, transform 262ms cubic-bezier(0.4, 0, 0.2, 1) 0ms",
                      top: "18px",
                      transformOrigin: "514px 0px",
                      borderRadius: "24px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    {({ TransitionProps }) => (
                      <Fade {...TransitionProps} timeout={350}>
                        <Paper
                          sx={{
                            borderRadius: "8px",
                            boxShadow: "0px 4px 32px 0px #4479CE40",
                            px: "36px",
                            py: "10px",
                          }}
                        >
                          {menuItem.name === "Resources" ||
                            menuItem.name === "Contact" ||
                            menuItem.name === "Dashboard" ? (
                            popperContent(menuItem)
                          ) : (
                            <ul
                              className={`grid gap-x-6 overflow-auto justify-center list-none p-6 max-h-[500px] overflow-y-auto ${menuItem.name === "Loans"
                                ? "grid-cols-2"
                                : "grid-cols-3"
                                }`}
                            >
                              {menuItem.categories
                                ? menuItem.categories.map(
                                  (category, catIndex) => (
                                    <li
                                      key={catIndex}
                                      className="cursor-pointer max-w-64"
                                    >
                                      <Typography
                                        variant="subtitle1"
                                        sx={{
                                          color: "#97A3B7",
                                          fontSize: "12px",
                                          mb: "16px",
                                        }}
                                        className="!font-sarabun"
                                      >
                                        {category.name}
                                      </Typography>
                                      <ul className="list-none p-0 m-0 flex gap-x-2 flex-col">
                                        {category.subItems.map(
                                          (subItem, subIndex) => (
                                            <Link href={menuItem.name === "Loans"
                                              ? handleOnClickToggle(
                                                category.name ===
                                                  "OUR LENDING PARTNERS"
                                                  ? `Bank/${subItem.name}`
                                                  : `Country-Page/${subItem.name}`
                                              )
                                              : handleOnClickToggle(
                                                subItem.name
                                              )}
                                              rel="noopener noreferrer"
                                            >
                                              <li
                                                key={subIndex}
                                                className="cursor-pointer flex items-center gap-4 hover:bg-[#EDF3FD] rounded-[4px] py-2 px-4"
                                              // onClick={() =>
                                              //   menuItem.name === "Loans"
                                              //     ? handleOnClickToggle(
                                              //       category.name ===
                                              //         "OUR LENDING PARTNERS"
                                              //         ? `Bank/${subItem.name}`
                                              //         : `Country-Page/${subItem.name}`
                                              //     )
                                              //     : handleOnClickToggle(
                                              //       subItem.name
                                              //     )
                                              // }
                                              >
                                                <Image
                                                  src={subItem.icon}
                                                  alt="icon"
                                                  width={16}
                                                  height={16}
                                                />
                                                <Typography
                                                  sx={{
                                                    fontWeight: "bold",
                                                    color: "#111B29",
                                                  }}
                                                  className="!font-sarabun"
                                                >
                                                  {subItem.name}
                                                </Typography>
                                              </li>
                                            </Link>
                                          )
                                        )}
                                      </ul>
                                    </li>
                                  )
                                )
                                : menuItem.subItems.map((subItem, subIndex) => (
                                  <Link href={handleOnClickToggle(
                                    menuItem.name === "Our Services"
                                      ? `services/${subItem.name}`
                                      : subItem.name
                                  )
                                  }>
                                    <li
                                      key={subIndex}
                                      className="hover:bg-[#EDF3FD] rounded-[4px] py-2 px-2 cursor-pointer font-bold flex items-center gap-3 justify-center pl-10 max-w-72"
                                    // onClick={() =>
                                    //   handleOnClickToggle(
                                    //     menuItem.name === "Our Services"
                                    //       ? `services/${subItem.name}`
                                    //       : subItem.name
                                    //   )
                                    // }
                                    >
                                      <Image
                                        src={subItem.icon}
                                        alt="icon"
                                        width={16}
                                        height={16}
                                      />
                                      <Typography
                                        sx={{
                                          fontWeight: "bold",
                                          color: "#111B29",
                                          width: "100%",
                                        }}
                                        className="!font-sarabun"
                                      >
                                        {subItem.name}
                                      </Typography>
                                    </li>
                                  </Link>
                                ))}
                            </ul>
                          )}
                        </Paper>
                      </Fade>
                    )}
                  </Popper>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-4 md:gap-16 lg:gap-16">
              <button
                className="shin bg-custom-effect hover:scale-105 transition-custom rounded-lg text-white text-base h-10 nav-apply-now-button w-28 lg:w-36 font-bold"
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.location.href = "/auth";
                  }
                }}
              >
                Apply Now
              </button>
              <div className="relative lg:hidden xl:hidden">
                <button
                  type="button"
                  className="inline-flex items-center lg:hidden xl:hidden border border-neutral-400 rounded-md w-10 h-10 justify-center hover:bg-gray-100"
                  onClick={toggleDrawer(true)}
                >
                  <Image
                    src={HamburgerIcon}
                    width={24}
                    height={24}
                    alt="menuIcon"
                  />
                </button>
                <SwipeableDrawer
                  anchor="left"
                  open={drawerOpen}
                  onClose={toggleDrawer(false)}
                  onOpen={toggleDrawer(true)}
                  sx={{ width: "100%", zIndex: "500000" }}
                >
                  <DrawerContent onClose={toggleDrawer} />
                </SwipeableDrawer>
              </div>
            </div>
          </div>
        </div>
        <div className={`progressBar`}>
          <ProgressBar height="2" bgcolor="#2196f3" duration="0.2" />
        </div>
      </header >
      <div className="mb-10">{children}</div>
    </div >
  );
};

export default Nav;
