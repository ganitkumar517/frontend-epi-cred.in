'use client';
import React, { ReactNode, useState, useEffect } from 'react';
import Image from 'next/image';
import Logo from '../../../public/image/Logo.svg';
import ProgressBar from 'react-scroll-progress-bar';

interface NavProps {
    children: ReactNode;
}

const Nav: React.FC<NavProps> = ({ children }) => {
    const [hasScrolled, setHasScrolled] = useState(false);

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

        // Clean up the event listener
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <div>
            <div className={`fixed top-0 left-0 right-0 z-[50000] ${hasScrolled ? 'shadow-md' : ''} transition-all`}>
                <div className='flex justify-between items-center px-24 h-[60px] bg-[#FFFFFF]'>
                    <div >
                        <Image src={Logo} alt="Logo" />
                    </div>
                    <div className='flex items-center gap-16'>
                        <nav>
                            <ul className='flex gap-11 font-bold text-base'>
                                <li>Our Services</li>
                                <li>Tools</li>
                                <li>Resources</li>
                                <li>Loans</li>
                                <li>Contact</li>
                            </ul>
                        </nav>
                        <button className='shin bg-custom-effect hover:scale-105 transition-custom rounded-lg text-white text-base h-10 w-36 font-bold '>
                            Apply Now
                        </button>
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