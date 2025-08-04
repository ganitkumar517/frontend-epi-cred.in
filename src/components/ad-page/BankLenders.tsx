'use client'
import Image from 'next/image';
import React, { useState, useEffect } from 'react';
import ClaimFormAdsDialog from './ClaimFormAdsDialog';
import { useRouter } from 'next/navigation';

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
    const [selectedBank, setSelectedBank] = useState<{ name: string; image: string; routeSlug?: string } | null>(null);
    const router = useRouter();

    // Use the custom hook to detect if the screen is below XL
    const isBelowXL = useWindowSize();

    const handleFormClose = () => {
        setIsDialogOpen(false);
        setSelectedBank(null);
    };

    const banks = [
        { name: 'idfc', image: '/banks/idfc-br.webp', routeSlug: 'idfc-bank-education-loan' },
        { name: 'Auxilo', image: '/banks/auxilo-br.webp', routeSlug: 'auxilo-education-loan' },
        { name: 'Avanse', image: '/banks/avanse-br.webp', routeSlug: 'avanse-education-loan' },
        { name: 'Icici', image: '/banks/icici-br.webp', routeSlug: 'icici-bank-study-abroad-loan' },
        { name: 'Bank of Baroda', image: '/banks/bob-br.webp', routeSlug: 'bank-of-baroda-education-loan' },
        { name: 'Credila', image: '/banks/credila-br.webp', routeSlug: 'hdfc-credila-education-loan' },
        { name: 'Prodigy', image: '/banks/prodigy-br.webp', routeSlug: 'prodigy-finance-education-loan' },
        { name: 'Leap finance', image: '/banks/leap-br.webp', routeSlug: 'leap-finance-education-loan' },
        { name: 'Incred', image: '/banks/incred-br.webp', routeSlug: 'incred-education-loan' },
        { name: 'Axis', image: '/banks/axis-br.webp' },
    ];

    const moreBanks = [
        { name: 'Union', image: '/banks/union-bank-br.webp' },
        { name: 'Punjab', image: '/banks/pnb-br.webp' },
        { name: 'Propelld', image: '/banks/propelld-br.webp' },
        { name: 'Leap finance', image: '/banks/leap-br.webp', routeSlug: 'leap-finance-education-loan' },
        { name: 'Sbi', image: '/banks/sbi-br.webp' },
        { name: 'Tata', image: '/banks/tata-br.webp' },
    ];

    const handleBankClick = (bank: { name: string; image: string; routeSlug?: string }) => {
        if (bank.routeSlug) {
            router.push(`/education-loan/${bank.routeSlug}`);
        } else {
            setSelectedBank(bank);
            setIsDialogOpen(true);
        }
    };

    // Show 4 banks in a row, display 8 items initially, others in "view more"
    const initialBanksToShow = isBelowXL ? 9 : 8; // Show 8 banks initially
    const displayedBanks = banks.slice(0, initialBanksToShow);
    const displayedMoreBanks = banks.slice(initialBanksToShow); // Remaining banks for "view more"

    return (
        <div className='pt-12 lg:px-20 px-4 flex flex-col gap-10'>
            <h2 className='lg:text-3xl md:text-2xl text-base font-bold text-center py-4'>
                Compare Interest from <h2 className='text-gradient inline'>15+ Lenders</h2>
            </h2>
            <div className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2 items-center justify-between pt-6'>
                {displayedBanks.map((bank, index) => (
                    <div
                        key={index}
                        className='text-center md:mx-auto flex flex-col justify-center items-center md:py-6 py-3 lg:w-[300px] md:px-12 px-4 gap-1 cursor-pointer'
                        onClick={() => handleBankClick(bank)}
                    >
                        <Image src={bank.image} alt={`${bank.name}-flag`} width={280} height={200} className='border rounded-2xl' />
                    </div>
                ))}
            </div>
            <div
                className={`grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2 items-center justify-between -mt-8 overflow-hidden transition-all duration-500 ease-in-out ${seeMore ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}
            >
                {displayedMoreBanks.map((bank, index) => (
                    <div
                        key={index}
                        className='text-center md:mx-auto flex flex-col justify-center items-center md:py-6 py-3 lg:w-[300px] md:px-12 px-4 gap-1 cursor-pointer'
                        onClick={() => handleBankClick(bank)}
                    >
                        <Image src={bank.image} alt={`${bank.name}`} width={280} height={200} className='border rounded-2xl' />
                    </div>
                ))}
                {/* Also show moreBanks array if you want to include them in "view more" */}
                {seeMore && moreBanks.map((bank, index) => (
                    <div
                        key={`more-${index}`}
                        className='text-center md:mx-auto flex flex-col justify-center items-center md:py-6 py-3 lg:w-[300px] md:px-12 px-4 gap-1 cursor-pointer'
                        onClick={() => handleBankClick(bank)}
                    >
                        <Image src={bank.image} alt={`${bank.name}`} width={280} height={200} className='border rounded-2xl' />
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