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

export default function BankLenders() {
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
            <h2 className='lg:text-3xl md:text-2xl text-base font-bold text-center  '>
                Our Partner  <span className='text-gradient'>Banks and NBFCs</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>We at EPiCred know that finding the best is a complex process and takes too much effort. You will have to remember the jargon and compare it here and there, searching for the best student loan option. Things get worse if you do not have collateral to provide. All in all, there are plenty of things you will have to go through in this process. But here is what you can do: If you really want to find the best education loan, EpiCred can help you. We make this complex process very easy for you and take care of everything step by step, and there is no service charge. Additionally, we are partnered with multiple lenders. Here is the list:</p>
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