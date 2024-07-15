'use client';
import React, { ReactNode, useState, useEffect } from 'react';
import Image from 'next/image';
import Logo from '../../../public/image/Logo.svg';
import ProgressBar from 'react-scroll-progress-bar';
import Typography from '@mui/material/Typography';
import Fade from '@mui/material/Fade';
import Paper from '@mui/material/Paper';
import { Popper } from '@mui/material';
import HamburgerIcon from '../../../public/image/hamburgerIcon.svg'
interface NavProps {
    children: ReactNode;
}

const Nav: React.FC<NavProps> = ({ children }) => {
    const [hasScrolled, setHasScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY;
            if (scrollPosition > 0) {
                setHasScrolled(true);
            } else {
                setHasScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
        setOpen((previousOpen) => !previousOpen);
    };
    const canBeOpen = open && Boolean(anchorEl);
    const id = canBeOpen ? 'spring-popper' : undefined;


    return (
        <div>
            <div className={`fixed top-0 left-0 right-0 z-[50000] ${hasScrolled ? 'shadow-md' : ''} transition-all`}>
                <div className='flex flex-wrap items-center justify-between lg:px-20 xl:px-20 px-6 md:px-12 h-[60px]  bg-white'>
                    <a href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                        <Image src={Logo} alt="Logo" className="h-8" />
                    </a>
                    <div className='flex items-center gap-4 md:gap-16 lg:gap-16'>
                        <ul className="hidden  font-bold xl:flex lg:flex p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 md:mt-0 md:border-0 md:bg-white">
                            <li>
                                <a href="#" >Our Services</a>
                            </li>
                            <li>
                                <a href="#" >Tools</a>
                            </li>
                            <li>
                                <a href="#" >Resources</a>
                            </li>
                            <li>
                                <a href="#" >Loans</a>
                            </li>
                            <li>
                                <a href="#">Contact</a>
                            </li>
                        </ul>
                        <div className='flex items-center gap-4 md:gap-16 lg:gap-16'>
                            <button className=" shin bg-custom-effect hover:scale-105 transition-custom rounded-lg text-white text-base h-10 w-36 font-bold">
                                Apply Now
                            </button>
                            <div className='relative lg:hidden xl:hidden'>
                                <button
                                    type="button"
                                    aria-describedby={id}
                                    className="inline-flex items-center lg:hidden xl:hidden  border border-neutral-400 rounded-md w-10 h-10 justify-center hover:bg-gray-100"
                                    onClick={handleClick}
                                >
                                    <Image src={HamburgerIcon} alt='menuIcon'></Image>
                                </button>
                                <Popper id={id} open={open} anchorEl={anchorEl} transition placement={"bottom-end"} className='z-[50001]'>
                                    {({ TransitionProps }) => (
                                        <Fade {...TransitionProps} timeout={350}>
                                            <Paper>
                                                <Typography sx={{ p: 2 }}>The content of the Popper.</Typography>
                                            </Paper>
                                        </Fade>
                                    )}
                                </Popper>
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