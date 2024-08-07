'use client';
import React, { ReactNode, useState, useEffect } from 'react';
import Image from 'next/image';
import Logo from '../../../public/image/Logo.svg';
import ProgressBar from 'react-scroll-progress-bar';
import Typography from '@mui/material/Typography';
import Fade from '@mui/material/Fade';
import Paper from '@mui/material/Paper';
import { Popper } from '@mui/material';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import HamburgerIcon from '../../../public/image/hamburgerIcon.svg';
import { navContent } from './constant';
import DrawerContent from './DrawerContent';

interface NavProps {
    children: ReactNode;
}

const Nav: React.FC<NavProps> = ({ children }) => {
    const [hasScrolled, setHasScrolled] = useState(false);
    const [open, setOpen] = useState<number | null>(null);
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const [drawerOpen, setDrawerOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY;
            setHasScrolled(scrollPosition > 0);
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const handleHover = (event: React.MouseEvent<HTMLElement>, index: number) => {
        setAnchorEl(event.currentTarget);
        setOpen(index);
    };

    const handleClose = () => {
        document.body.style.position = 'static';
        document.body.style.paddingRight = "0px"
        document.body.style.overflowY = 'scroll';
        setOpen(null);
        setAnchorEl(null);
    };

    const toggleDrawer = (open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
        if (
            event &&
            event.type === 'keydown' &&
            ((event as React.KeyboardEvent).key === 'Tab' ||
                (event as React.KeyboardEvent).key === 'Shift')
        ) {
            return;
        }

        setDrawerOpen(open);
    };
    const id = open !== null ? `spring-popper-${open}` : undefined;
    const popperContent = (menuItem: any) => (
        <ul className="list-none p-0 m-0 flex gap-6 flex-col">
            {menuItem.subItems.map((subItem: any, subIndex: number) => (
                <li key={subIndex} className="cursor-pointer flex items-center gap-4">
                    <Image src={subItem.icon} alt='icon' width={16} height={16} />
                    <Typography sx={{ fontWeight: 'bold', color: "#111B29" }} className='!font-sarabun'>{subItem.name}</Typography>
                </li>
            ))}
        </ul>
    );

    return (
        <div>
            <div className={`${!open && open !== 0 ? "hidden" : ""} fixed top-16 left-0 right-0 bottom-0 z-50`} style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}></div>
            <header id='nav' className={`sticky top-0 left-0 right-0 z-[50000] ${hasScrolled ? 'shadow-md' : ''} transition-all`}>
                <div className='flex flex-wrap items-center justify-between lg:px-20 xl:px-20 px-6 md:px-12 h-[60px] bg-white'>
                    <a href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                        <Image src={Logo} alt="Logo" className="h-8" />
                    </a>
                    <div className='flex items-center gap-4 md:gap-16 lg:gap-16'>
                        <ul className="hidden font-bold xl:flex lg:flex p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row gap-10 md:mt-0 md:border-0 md:bg-white">
                            {navContent.map((menuItem, index) => (
                                <li
                                    key={index}
                                    onMouseEnter={(e) => {
                                        document.body.style.paddingRight = "17px"
                                        document.body.style.overflow = 'hidden';
                                        handleHover(e, index)
                                    }}
                                    onMouseLeave={handleClose}
                                >
                                    <div className='hover:text-gradient cursor-pointer text-[#3A3A3A]'>{menuItem.name}</div>
                                    <Popper id={id} open={open === index} anchorEl={anchorEl} transition placement={"bottom"} className='z-50 ' sx={{
                                        width: (menuItem.name === 'Resources' || menuItem.name === 'Contact') ? '295px' : '97.5%',
                                        p: '10px',
                                        pt: '5px',
                                        opacity: 1,
                                        transform: 'none',
                                        transition: 'opacity 393ms cubic-bezier(0.4, 0, 0.2, 1) 0ms, transform 262ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
                                        top: '48px',
                                        left: '138px',
                                        transformOrigin: '514px 0px',
                                    }}>
                                        {({ TransitionProps }) => (
                                            <Fade {...TransitionProps} timeout={350}>
                                                <Paper sx={{ width: (menuItem.name === 'Resources' || menuItem.name === 'Contact') ? '295px' : '1440px', borderRadius: '0px', mt: '10px', boxShadow: "0px 4px 38px 0px #4479CE40" }} className={`${menuItem.name === 'Resources' || menuItem.name === 'Contact' ? "p-9" : "py-9 px-40"} `}>
                                                    {menuItem.name === 'Resources' || menuItem.name === 'Contact' ? (
                                                        popperContent(menuItem)
                                                    ) : (
                                                        <ul className={`grid grid-cols-3 gap-x-44 gap-y-6 overflow-auto justify-center list-none p-0 m-0 ${menuItem.name === 'Loans' ? "h-screen scroll-hide" : ""}`}>
                                                            {menuItem.categories ? (
                                                                menuItem.categories.map((category, catIndex) => (
                                                                    <li key={catIndex} className="cursor-pointer">
                                                                        <Typography variant="subtitle1" sx={{ color: "#97A3B7", fontSize: "12px", mb: "16px" }} className='!font-sarabun'>{category.name}</Typography>
                                                                        <ul className="list-none p-0 m-0 flex gap-6 flex-col">
                                                                            {category.subItems.map((subItem, subIndex) => (
                                                                                <li key={subIndex} className="cursor-pointer flex items-center gap-4">
                                                                                    <Image src={subItem.icon} alt='icon' width={16} height={16} />
                                                                                    <Typography sx={{ fontWeight: 'bold', color: "#111B29" }} className='!font-sarabun'>{subItem.name}</Typography>
                                                                                </li>
                                                                            ))}
                                                                        </ul>
                                                                    </li>
                                                                ))
                                                            ) : (
                                                                menuItem.subItems.map((subItem, subIndex) => (
                                                                    <li key={subIndex} className="cursor-pointer font-bold flex items-center gap-4">
                                                                        <Image src={subItem.icon} alt='icon' width={16} height={16} />
                                                                        <Typography sx={{ fontWeight: 'bold', color: "#111B29", width: "100%" }} className='!font-sarabun'>{subItem.name}</Typography>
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
                        <div className='flex items-center gap-4 md:gap-16 lg:gap-16'>
                            <button className="shin bg-custom-effect hover:scale-105 transition-custom rounded-lg text-white text-base h-10 w-36 font-bold">
                                Apply Now
                            </button>
                            <div className='relative lg:hidden xl:hidden'>
                                <button
                                    type="button"
                                    className="inline-flex items-center lg:hidden xl:hidden border border-neutral-400 rounded-md w-10 h-10 justify-center hover:bg-gray-100"
                                    onClick={toggleDrawer(true)}

                                >
                                    <Image src={HamburgerIcon} alt='menuIcon' />
                                </button>
                                <SwipeableDrawer
                                    anchor='left'
                                    open={drawerOpen}
                                    onClose={toggleDrawer(false)}
                                    onOpen={toggleDrawer(true)}
                                    sx={{ width: "100%", zIndex: "500000" }}
                                >
                                    <DrawerContent onClose={toggleDrawer(false)} />
                                </SwipeableDrawer>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={`progressBar `}>
                    <ProgressBar height="2" bgcolor="#2196f3" duration="0.2" />
                </div>
            </header>
            <div className=''>

            {children}
            </div>
        </div>
    );
};

export default Nav;
