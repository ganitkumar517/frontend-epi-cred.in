'use client';
import React, { ReactNode } from 'react';
import Image from 'next/image';
import Logo from '../../../public/image/Logo.svg';
import ProgressBar from 'react-scroll-progress-bar';

interface NavProps {
    children: ReactNode;
}

const Nav: React.FC<NavProps> = ({ children }) => {
    return (
        <div>
            <div className='fixed top-0 left-0 right-0 z-[50000]'>
                <div className='flex justify-between items-center px-24 h-[60px] bg-[#FFFFFF]'>
                    <div className=' wow animate__animated animate__fadeInUp'>
                        <Image src={Logo} alt="Logo" />
                    </div>
                    <div className='flex items-center gap-16'>
                        <nav>
                            <ul className='flex gap-11 font-bold text-base  wow animate__animated animate__fadeInUp'>
                                <li>Our Services</li>
                                <li>Tools</li>
                                <li>Resources</li>
                                <li>Loans</li>
                                <li>Contact</li>
                            </ul>
                        </nav>
                        <button className='shin bg-custom-effect rounded-lg text-white text-base h-10 w-36 font-bold  wow animate__animated animate__fadeInUp'>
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
