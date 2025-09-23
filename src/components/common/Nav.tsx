'use client';
import React, { ReactNode, useState, useEffect } from 'react';
import Image from 'next/image';
const Logo = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731586240/HomePage/qsnxylb2tv9oe3fs0e0c.svg";
import ProgressBar from 'react-scroll-progress-bar';
import Typography from '@mui/material/Typography';
import Fade from '@mui/material/Fade';
import Paper from '@mui/material/Paper';
import { Popper } from '@mui/material';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
const HamburgerIcon = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732174561/image/kjsqu0yj0xh1whvkadih.svg";
import { navContent } from '../../constants/navConstant';
import DrawerContent from './DrawerContent';
import { useRouter } from 'next/navigation';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
interface NavProps {
  children: ReactNode;
}

const Nav: React.FC<NavProps> = ({ children }) => {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token'); // or check session/cookie
      setIsLoggedIn(!!token);
    }
  }, []);

  // Remove handleClick and use anchor tags instead

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setHasScrolled(scrollPosition > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleHover = (event: React.MouseEvent<HTMLElement>, index: number) => {
    setAnchorEl(event.currentTarget);
    setOpen(index);
  };

  const handleClose = () => {
    setOpen(null);
    setAnchorEl(null);
  };

  // For navigation, return href instead of using window.location
  const getRouteHref = (name: string) => {
    const route = name.split(" ").join("-").toLowerCase();
    return `/${route}`;
  };

  const handleOnClickToggle = (name: string) => {
    setDrawerOpen(false);
    handleClose();
  };

  const handleContactToggle = (index: number) => {
    handleClose();
  };

  const handleDashboardToggle = (name: string) => {
    if (name === 'Login as Agent') {
      if (typeof window !== "undefined") {
        window.open('https://agent.epicred.in/', '_blank');
      }
    }
    handleClose();
  };

  const toggleDrawer = (open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
    if (
      event &&
      event.type === 'keydown' &&
      ((event as React.KeyboardEvent).key === 'Tab' || (event as React.KeyboardEvent).key === 'Shift')
    ) {
      return;
    }
    setDrawerOpen(open);
    if (!open) handleClose();
  };

  const id = open !== null ? `spring-popper-${open}` : undefined;
  const popperContent = (menuItem: any) => (
    <ul className="list-none p-0 m-0 flex gap-x-2 py-2 flex-col">
      {menuItem.subItems.map((subItem: any, subIndex: number) => {
        // For Contact and Dashboard, use <a> with appropriate href
        if (menuItem.name === "Contact") {
          let href = subItem.href;
          if (subIndex === 0) {
            href = "https://wa.me/918968839609?text=Hello%20Epicred%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.";
          } else if (subIndex === 1) {
            href = "tel:918968839609";
          } else if (subIndex === 2) {
            href = "mailto:info@epicred.in";
          }
          return (
            <li
              key={subIndex}
              className="hover:bg-[#EDF3FD] rounded-[4px]  cursor-pointer flex items-center gap-4"
              onClick={() => handleContactToggle(subIndex)}
            >
              <a href={href} target={subIndex === 0 ? "_blank" : undefined} rel={subIndex === 0 ? "noopener noreferrer" : undefined} className="flex items-center py-2 px-4 gap-4 w-full h-full">
                <Image src={subItem.icon} alt="icon" width={16} height={16} />
                <Typography sx={{ fontWeight: 'bold', color: "#111B29" }} className="!font-sarabun">
                  {subItem.name}
                </Typography>
              </a>
            </li>
          );
        } else if (menuItem.name === "Dashboard") {
          if (subItem.name === "Login as Agent") {
            return (
              <li
                key={subIndex}
                className="hover:bg-[#EDF3FD] rounded-[4px]  cursor-pointer flex items-center gap-4"
                onClick={() => handleDashboardToggle(subItem.name)}
              >
                <a href={subItem.href || "https://agent.epicred.in/"} target="_blank" rel="noopener noreferrer" className="flex items-center py-2 px-4 gap-4 w-full h-full">
                  <Image src={subItem.icon} alt="icon" width={16} height={16} />
                  <Typography sx={{ fontWeight: 'bold', color: "#111B29" }} className="!font-sarabun">
                    {subItem.name}
                  </Typography>
                </a>
              </li>
            );
          } else {
            // fallback, just in case
            return (
              <li
                key={subIndex}
                className="hover:bg-[#EDF3FD] rounded-[4px] py-2 px-4 cursor-pointer flex items-center gap-4"
                onClick={() => handleDashboardToggle(subItem.name)}
              >
                <span className="flex items-center gap-4 w-full h-full">
                  <Image src={subItem.icon} alt="icon" width={16} height={16} />
                  <Typography sx={{ fontWeight: 'bold', color: "#111B29" }} className="!font-sarabun">
                    {subItem.name}
                  </Typography>
                </span>
              </li>
            );
          }
        } else {
          // Default: use anchor tag for navigation
          return (
            <li
              key={subIndex}
              className="hover:bg-[#EDF3FD] rounded-[4px] cursor-pointer flex items-center gap-4"
              onClick={() => handleOnClickToggle(subItem.name)}
            >
              <a href={subItem.href} className="flex items-center py-2 px-4 gap-4 w-full h-full">
                <Image src={subItem.icon} alt="icon" width={16} height={16} />
                <Typography sx={{ fontWeight: 'bold', color: "#111B29" }} className="!font-sarabun">
                  {subItem.name}
                </Typography>
              </a>
            </li>
          );
        }
      })}
    </ul>
  );


  const countryPopperContent = (menuItem: any) => {
    // menuItem is expected to be the "Country" navContent item with categories as described
    const categories = menuItem.categories || [];
    const [selectedIndex, setSelectedIndex] = React.useState(0);

    // Defensive: if no categories, render nothing
    if (!categories.length) return null;

    const selectedCategory = categories[selectedIndex];

    return (
      <div className="flex w-[620px] min-h-[220px] py-4">
        <div className="w-1/2">
          <ul>
            {categories.map((cat: any, idx: number) => (
              <li
                key={cat.name}
                className={`px-4 py-3 flex justify-between items-center cursor-pointer rounded-s-md text-sm ${idx === selectedIndex
                  ? 'bg-[#4479CE26] font-bold '
                  : 'text-[#111B29] hover:bg-[#EDF3FD] '
                  }`}
                onMouseEnter={() => setSelectedIndex(idx)}
                style={{ transition: 'background 0.2s' }}
              >
                <div className='flex items-center gap-2'>
                  {cat.icon &&
                    <Image src={cat.icon} alt="icon" width={16} height={16} />
                  }
                  {cat.name}
                </div>
                <ArrowForwardIosIcon className='text-sm' />
              </li>
            ))}
          </ul>
        </div>
        <div className="w-2/3 p-4 flex flex-col justify-start bg-[#4479CE26]">
          <ul className='flex flex-col gap-5'>
            {selectedCategory.subItems.map((sub: any) => (
              <li key={sub.name} className="mb-2 last:mb-0">
                <a
                  href={sub.href}
                  className="flex items-center gap-3 text-[#111B29] hover:text-[#4479ce] hover:underline font-medium text-sm"
                >
                  {selectedCategory.name === 'Our Lending Partners' ? <Image src={sub.icon} alt="icon" width={50} height={16} /> :
                    <Image src={sub.icon} alt="icon" width={16} height={16} />
                  }
                  {sub.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  };


  return (
    <div>
      <header id="nav" className={`sticky top-0 left-0 right-0 z-[50000] ${hasScrolled ? 'shadow-md' : ''} transition-all`}>
        <div className="flex flex-wrap items-center justify-between lg:px-6 xl:px-20 px-4 md:px-12 h-[60px] bg-white">
          <a href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
            <Image src={Logo} alt="EpiCred" width={142} height={34} layout="intrinsic" />
          </a>
          <div className="flex items-center gap-4 md:gap-16 lg:gap-4 xl:gap-16">
            <ul className="hidden font-regular xl:flex lg:flex p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row gap-10 lg:gap-0 xl:gap-4 md:mt-0 md:border-0 md:bg-white">
              {navContent.map((menuItem, index) => (
                <li
                  key={index}
                  onMouseEnter={(e) => handleHover(e, index)}
                  onMouseLeave={handleClose}
                >
                  <div
                    className={`${open === index ? 'text-gradient' : ''} hover:text-gradient cursor-pointer text-[#3A3A3A] lg:text-sm xl:text-base text-base p-4 px-2  bg-transparent`}
                  >
                    {menuItem.name}
                    <KeyboardArrowDownIcon
                      sx={{
                        fill: open === index ? 'url(#gradient1)' : '#3A3A3A',
                        '&:hover': { fill: 'url(#gradient1)' },
                      }}
                    />
                    <svg width="0" height="0" style={{ position: 'absolute' }}>
                      <defs>
                        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" style={{ stopColor: '#da00ff' }} />
                          <stop offset="100%" style={{ stopColor: '#4479ce' }} />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  <Popper
                    id={id}
                    open={open === index}
                    anchorEl={anchorEl}
                    transition
                    placement="bottom"
                    className="z-50"
                    sx={{
                      pt: '10px',
                      opacity: 1,
                      transform: 'none',
                      transition: 'opacity 393ms cubic-bezier(0.4, 0, 0.2, 1) 0ms, transform 262ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
                      top: '18px',
                      borderRadius: '24px',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      pointerEvents: 'auto', // Ensure Popper captures events
                    }}
                  >
                    {({ TransitionProps }) => (
                      <Fade {...TransitionProps} timeout={350}>
                        <Paper
                          sx={{
                            borderRadius: '8px',
                            boxShadow: '0px 4px 32px 0px #4479CE40',
                            px: '36px',
                            py: '10px',
                            maxHeight: '600px',
                            overflowY: 'auto',
                            overscrollBehavior: 'contain', // Prevent scroll propagation to body
                            pointerEvents: 'auto', // Ensure Paper captures scroll events
                          }}
                          onWheel={(e) => e.stopPropagation()} // Stop wheel event from bubbling up
                        >
                          {menuItem.name === 'Resources' || menuItem.name === 'Contact' || menuItem.name === 'Dashboard' ? (
                            popperContent(menuItem)
                          ) : menuItem.name === 'Country' || menuItem.name === 'Our Services' || menuItem.name === 'Tools' || menuItem.name === 'Loans' ? (
                            countryPopperContent(menuItem)
                          ) : (
                            <ul
                              className={`grid gap-x-6 overflow-auto justify-center list-none p-6 max-h-[500px] overflow-y-auto ${menuItem.name === 'Loans' ? 'grid-cols-2' : 'grid-cols-3'
                                }`}
                            >
                              {menuItem.categories ? (
                                menuItem.categories.map((category, catIndex) => (
                                  <li key={catIndex} className="cursor-pointer max-w-64">
                                    <Typography
                                      variant="subtitle1"
                                      sx={{ color: '#97A3B7', fontSize: '12px', mb: '16px' }}
                                      className="!font-sarabun"
                                    >
                                      {category.name}
                                    </Typography>
                                    <ul className="list-none p-0 m-0 flex gap-x-2 flex-col">
                                      {category.subItems.map((subItem, subIndex) => (
                                        <li
                                          key={subIndex}
                                          className="cursor-pointer flex items-center gap-4 hover:bg-[#EDF3FD] rounded-[4px]"
                                          onClick={() => handleOnClickToggle(subItem.name)}
                                        >
                                          <a
                                            href={subItem.href}
                                            className="flex items-center py-2 px-4 gap-4 w-full h-full"
                                          >
                                            <Image src={subItem.icon} alt="icon" width={16} height={16} />
                                            <Typography
                                              sx={{ fontWeight: 'bold', color: '#111B29' }}
                                              className="!font-sarabun"
                                            >
                                              {subItem.name}
                                            </Typography>
                                          </a>
                                        </li>
                                      ))}
                                    </ul>
                                  </li>
                                ))
                              ) : (
                                menuItem.subItems.map((subItem, subIndex) => (
                                  <li
                                    key={subIndex}
                                    className="hover:bg-[#EDF3FD] rounded-[4px]  cursor-pointer font-bold flex items-center gap-3 justify-center max-w-72"
                                    onClick={() => handleOnClickToggle(subItem.name)}
                                  >
                                    <a
                                      href={subItem.href}
                                      className="flex items-center py-2 px-2 pl-10 gap-3 w-full h-full"
                                    >
                                      <Image src={subItem.icon} alt="icon" width={16} height={16} />
                                      <Typography
                                        sx={{ fontWeight: 'bold', color: '#111B29', width: '100%' }}
                                        className="!font-sarabun"
                                      >
                                        {subItem.name}
                                      </Typography>
                                    </a>
                                  </li>
                                ))
                              )}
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
              {isLoggedIn ? (
                <a
                  href="/dashboard"
                  className="shin bg-white border-gradient sm:text-base xs:text-sm text-xs p-2  sm:w-[180px] rounded-lg font-bold hover:scale-105 transition-custom flex items-center justify-center"
                >
                  <div className="text-gradient">Dashboard</div>
                </a>
              ) : (
                <a
                  href="/auth"
                  className="shin bg-custom-effect hover:scale-105 transition-custom rounded-lg text-white text-base h-10 nav-apply-now-button w-28 lg:w-36 font-bold flex items-center justify-center"
                >
                  Apply Now
                </a>
              )}

              <div className="relative lg:hidden xl:hidden">
                <button
                  type="button"
                  className="inline-flex items-center lg:hidden xl:hidden border border-neutral-400 rounded-md w-10 h-10 justify-center hover:bg-gray-100"
                  onClick={toggleDrawer(true)}
                >
                  <Image src={HamburgerIcon} width={24} height={24} alt="menuIcon" />
                </button>
                <SwipeableDrawer
                  anchor="left"
                  open={drawerOpen}
                  onClose={toggleDrawer(false)}
                  onOpen={toggleDrawer(true)}
                  sx={{ width: '100%', zIndex: '500000' }}
                >
                  <DrawerContent onClose={toggleDrawer(false)} />
                </SwipeableDrawer>
              </div>
            </div>
          </div>
        </div>
        <div className="progressBar">
          <ProgressBar height="2" bgcolor="#2196f3" duration="0.2" />
        </div>
      </header >
      <div className="mb-10">{children}</div>
    </div >
  );
};

export default Nav;