'use client'
import Image from 'next/image';
import React, { useState, useEffect } from 'react';
import ClaimFormAdsDialog from '@/components/ad-page/ClaimFormAdsDialog';

// Custom hook to detect screen size
const useWindowSize = () => {
    const [isBelowXL, setIsBelowXL] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsBelowXL(window.innerWidth < 1280); // Tailwind's XL breakpoint is 1280px
        };

        // Initial check
        handleResize();

        // Add event listener for window resize
        window.addEventListener('resize', handleResize);

        // Cleanup on unmount
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return isBelowXL;
};

interface HowEpiCredProps {
    title: string;
    gradient: string;
    countryName: string;
}

export default function HowEpiCred({ title, gradient, countryName }: HowEpiCredProps) {
    const [seeMore, setSeeMore] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedBank, setSelectedBank] = useState<{ name: string; image: string } | null>(null);

    // Use the custom hook to detect if the screen is below XL
    const isBelowXL = useWindowSize();

    const handleFormClose = () => {
        setIsDialogOpen(false);
        setSelectedBank(null);
    };

    const banks = [
        { name: 'idfc', image: '/banks/idfc.svg' },
        { name: 'Sbi', image: '/banks/sbi.svg' },
        { name: 'Auxilo', image: '/banks/auxilo.svg' },
        { name: 'Union', image: '/banks/union-bank.svg' },
        { name: 'Avanse', image: '/banks/avanse.svg' },
        { name: 'Icici', image: '/banks/icici.svg' },
        { name: 'Axis', image: '/banks/axis.svg' },
        { name: 'Bank of Baroda', image: '/banks/baroda.svg' },
        { name: 'Credila', image: '/banks/credila.svg' },
        { name: 'Tata', image: '/banks/tata.svg' },
    ];

    const moreBanks = [
        { name: 'Incred', image: '/banks/incred.svg' },
        { name: 'Punjab', image: '/banks/punjab.svg' },
        { name: 'Propelld', image: '/banks/propelld.svg' },
        { name: 'Leap finance', image: '/banks/leap-finance.svg' },
        { name: 'Prodigy', image: '/banks/prodigy.svg' },
        { name: 'Tata', image: '/banks/tata.svg' },
    ];

    const handleBankClick = (bank: { name: string; image: string }) => {
        setSelectedBank(bank);
        setIsDialogOpen(true);
    };

    // Determine how many banks to show based on screen size
    const initialBanksToShow = isBelowXL ? 9 : 10;
    const moreBanksToShow = isBelowXL ? 6 : 5;

    // Slice the banks arrays accordingly
    const displayedBanks = banks.slice(0, initialBanksToShow);
    const displayedMoreBanks = moreBanks.slice(0, moreBanksToShow);

    return (
        <div className='  lg:px-20 px-4 flex flex-col gap-6 '>
            <h2 className='lmd:text-xl lg:text-2xl text-base font-bold text-center  '>
                {title} <span className='text-gradient'>{gradient}</span>
            </h2>
            <div className='flex flex-col gap-3'>
                <p className='md:text-sm text-xs font-light'>Are you still feeling overwhelmed? Don't worry, EpiCred helps you connect with our financial experts today to understand everything about an education loan and what expenses are covered under the education.</p>
                <ul className="list-disc md:text-sm text-xs font-light pl-6">
                    <li>Compare lenders side by side.</li>
                    <li>Assist with paperwork and approvals.</li>
                    <li>Help you calculate how much loan you need.</li>
                    <li>Support from start to finish — till you land in {countryName}</li>
                </ul>
                <p className='md:text-sm text-xs font-semibold'>We are partnered with multiple lenders. Here is the list:</p>
            </div>

            <div className='grid grid-cols-3 xl:gap-2 xl:grid-cols-5 items-center justify-between pt-6'>
                {displayedBanks.map((bank, index) => (
                    <div
                        key={index}
                        className='text-center md:mx-auto flex flex-col justify-center items-center md:py-6 py-3 lg:w-[300px] md:px-12 px-4 gap-1 cursor-pointer'
                        onClick={() => handleBankClick(bank)}
                    >
                        <Image src={bank.image} alt={`${bank.name}-flag`} width={280} height={200} />
                    </div>
                ))}
            </div>
            <div
                className={`grid grid-cols-3 xl:gap-2 xl:grid-cols-5 items-center justify-between -mt-8 overflow-hidden transition-all duration-500 ease-in-out ${seeMore ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}
            >
                {displayedMoreBanks.map((bank, index) => (
                    <div
                        key={index}
                        className='text-center md:mx-auto flex flex-col justify-center items-center md:py-6 py-3 lg:w-[300px] md:px-12 px-4 gap-1 cursor-pointer'
                        onClick={() => handleBankClick(bank)}
                    >
                        <Image src={bank.image} alt={`${bank.name}`} width={280} height={200} />
                    </div>
                ))}
            </div>
            <p
                className='text-end text-sm md:text-base -mt-10 md:mr-4 lg:mr-10 mr-0 xl:mr-0 hover:text-blue-600 cursor-pointer hover:underline'
                onClick={() => setSeeMore(!seeMore)}
            >
                {seeMore ? 'view Less' : 'view more....'}
            </p>
            {isDialogOpen && (
                <ClaimFormAdsDialog
                    isShow={isDialogOpen}
                    onClose={handleFormClose}
                    prize={"Banks Lenders"}
                    leadBySource={typeof window !== "undefined" ? window.location.href : "fallback-url"}
                    onClickName={selectedBank?.name || ''}
                    selectedBank={selectedBank}
                />
            )}
        </div>
    );
}