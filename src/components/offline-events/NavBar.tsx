'use client'
import React, { ReactNode, useEffect, useState } from 'react'
import Logo from '../../../public/image/Logo.svg';
import Image from 'next/image';
import ProgressBar from 'react-scroll-progress-bar';

interface NavBarProps {
    children: ReactNode;
}

export default function NavBar({ children }: NavBarProps) {
    const [hasScrolled, setHasScrolled] = useState(false);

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
    return (
        <div>
            <header id='nav' className={`sticky top-0 left-0 right-0 z-[50000] ${hasScrolled ? 'shadow-md' : ''} transition-all`}>
                <div className='flex items-center justify-between lg:px-20 xl:px-20 px-6 md:px-12 h-[60px] bg-white' >
                    <div>
                        <a href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                            <Image src={Logo} alt="Logo" className="h-8" />
                        </a>
                    </div>
                    <button className='shin bg-custom-effect py-2 w-32 md:w-56 rounded-full text-white font-bold'>Register Now</button>
                </div>
                <div className={`progressBar `}>
                    <ProgressBar height="2" bgcolor="#2196f3" duration="0.2" />
                </div>
            </header>
            <div className='mt-10'>
                {children}
            </div>
        </div>
    )
}
