'use client';
import React, { ReactNode, useState, useEffect } from 'react';
import Image from 'next/image';
import Logo from '../../../public/image/Logo.svg';
import ProgressBar from 'react-scroll-progress-bar';
import Typography from '@mui/material/Typography';
import Fade from '@mui/material/Fade';
import Paper from '@mui/material/Paper';
import { Popper } from '@mui/material';
import HamburgerIcon from '../../../public/image/hamburgerIcon.svg';
import { navContent } from './constant';

interface NavProps {
    children: ReactNode;
}

const Nav: React.FC<NavProps> = ({ children }) => {
    const [hasScrolled, setHasScrolled] = useState(false);
    const [open, setOpen] = useState<number | null>(null);
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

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
        document.body.style.position = 'fixed';
        document.body.style.overflowY = 'scroll';
        setAnchorEl(event.currentTarget);
        setOpen(index);
    };

    const handleClose = () => {
        document.body.style.position = 'static';
        setOpen(null);
        setAnchorEl(null);
    };

    const id = open !== null ? `spring-popper-${open}` : undefined;
    console.log(open, "this is open")
    const popperContent = (menuItem) => (
        <ul className="list-none p-0 m-0 flex gap-6 flex-col">
            {menuItem.subItems.map((subItem, subIndex) => (
                <li key={subIndex} className="cursor-pointer flex items-center gap-4">
                    <Image src={'image.svg'} alt='icon' width={16} height={16} />
                    <Typography sx={{ fontWeight: 'bold', color: "#111B29" }}>{subItem.name}</Typography>
                </li>
            ))}
        </ul>
    );

    return (
        <div>
            <div className={`fixed top-0 left-0 right-0 z-[50000] ${hasScrolled ? 'shadow-md' : ''} transition-all`}>
                <div className='flex flex-wrap items-center justify-between lg:px-20 xl:px-20 px-6 md:px-12 h-[60px] bg-white'>
                    <a href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                        <Image src={Logo} alt="Logo" className="h-8" />
                    </a>
                    <div className={`${!open && open !== 0 ? "hidden" : ""} fixed top-16 left-0 right-0 bottom-0 z-0`} style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}></div>
                    <div className='flex items-center gap-4 md:gap-16 lg:gap-16'>
                        <ul className="hidden font-bold xl:flex lg:flex p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row gap-10 md:mt-0 md:border-0 md:bg-white">
                            {navContent.map((menuItem, index) => (
                                <li
                                    key={index}
                                    onMouseEnter={(e) => handleHover(e, index)}
                                    onMouseLeave={handleClose}
                                >
                                    <div className='hover:text-gradient cursor-pointer text-[#3A3A3A]'>{menuItem.name}</div>
                                    <Popper id={id} open={open === index} anchorEl={anchorEl} transition placement={"bottom"} className='z-[50001]' sx={{ width: (menuItem.name === 'Resources' || menuItem.name === 'Contact') ? '295px' : '100%', p: '10px' }}>
                                        {({ TransitionProps }) => (
                                            <Fade {...TransitionProps} timeout={350}>
                                                <Paper sx={{ width: (menuItem.name === 'Resources' || menuItem.name === 'Contact') ? '295px' : '100%', borderRadius: '0px', mt: '10px', boxShadow: "0px 4px 38px 0px #4479CE40" }} className={`${menuItem.name === 'Resources' || menuItem.name === 'Contact' ? "p-9" : "py-9 px-40"}`}>
                                                    {menuItem.name === 'Resources' || menuItem.name === 'Contact' ? (
                                                        popperContent(menuItem)
                                                    ) : (
                                                        <ul className="grid grid-cols-3 gap-x-44 gap-y-6 justify-center list-none p-0 m-0">
                                                            {menuItem.categories ? (
                                                                menuItem.categories.map((category, catIndex) => (
                                                                    <li key={catIndex} className="cursor-pointer">
                                                                        <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: "#97A3B7", fontSize: "12px", mb: "16px" }}>{category.name}</Typography>
                                                                        <ul className="list-none p-0 m-0 flex gap-6 flex-col">
                                                                            {category.subItems.map((subItem, subIndex) => (
                                                                                <li key={subIndex} className="cursor-pointer flex items-center gap-4">
                                                                                    <Image src={'image.svg'} alt='icon' width={16} height={16} />
                                                                                    <Typography sx={{ fontWeight: 'bold', color: "#111B29" }}>{subItem.name}</Typography>
                                                                                </li>
                                                                            ))}
                                                                        </ul>
                                                                    </li>
                                                                ))
                                                            ) : (
                                                                menuItem.subItems.map((subItem, subIndex) => (
                                                                    <li key={subIndex} className="cursor-pointer font-bold flex items-center gap-4">
                                                                        <Image src={'image.svg'} alt='icon' width={16} height={16} />
                                                                        <Typography sx={{ fontWeight: 'bold', color: "#111B29", width: "100%" }}>{subItem.name}</Typography>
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
                                >
                                    <Image src={HamburgerIcon} alt='menuIcon' />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='progressBar'>
                    <ProgressBar height="2" bgcolor="#2196f3" duration="0.2" />
                </div>
            </div>
            {children}
        </div>
    );
};

export default Nav;
