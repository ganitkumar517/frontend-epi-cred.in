import Image from 'next/image';
import React, { useState } from 'react';
import ClaimFormAdsDialog from './ClaimFormAdsDialog';

export default function BankLenders() {
    const [seeMore, setSeeMore] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedBank, setSelectedBank] = useState<{ name: string; image: string } | null>(null);

    const handleFormClose = () => {
        setIsDialogOpen(false);
        setSelectedBank(null); // Reset selected bank when dialog closes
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
    ];

    const handleBankClick = (bank: { name: string; image: string }) => {
        setSelectedBank(bank);
        setIsDialogOpen(true);
    };

    return (
        <div className='lg:py-16 py-10 lg:px-20 px-4 flex flex-col gap-16'>
            <div className='md:text-4xl text-xl font-bold text-center'>
                Get an Education Loan for Your <span className='text-gradient'>Preferred Country</span>
            </div>
            <div className='grid grid-cols-3 xl:gap-2 xl:grid-cols-5 items-center justify-between'>
                {banks.map((bank, index) => (
                    <div
                        key={index}
                        className='text-center md:mx-auto flex flex-col justify-center items-center md:py-6 py-3 md:w-[300px] md:px-12 px-4 gap-1 cursor-pointer'
                        onClick={() => handleBankClick(bank)}
                    >
                        <Image src={bank.image} alt={`${bank.name}-flag`} width={280} height={200} />
                    </div>
                ))}
            </div>
            {seeMore && (
                <div className='grid grid-cols-3 xl:gap-2 xl:grid-cols-5 items-center justify-between -mt-10'>
                    {moreBanks.map((bank, index) => (
                        <div
                            key={index}
                            className='text-center md:mx-auto flex flex-col justify-center items-center md:py-6 py-3 md:w-[300px] md:px-12 px-4 gap-1 cursor-pointer'
                            onClick={() => handleBankClick(bank)}
                        >
                            <Image src={bank.image} alt={`${bank.name}`} width={280} height={200} />
                        </div>
                    ))}
                </div>
            )}
            <p
                className='text-end text-sm md:text-base -mt-10 md:mr-4 lg:mr-10 mr-0 xl:mr-0 hover:text-blue-600 cursor-pointer hover:underline'
                onClick={() => setSeeMore(!seeMore)}
            >
                {seeMore ? 'See Less' : 'and more....'}
            </p>
            {isDialogOpen && (
                <ClaimFormAdsDialog
                    isShow={isDialogOpen}
                    onClose={handleFormClose}
                    prize={"Banks Lenders"}
                    leadBySource={typeof window !== "undefined" ? window.location.href : "fallback-url"}
                    onClickName="Education loan Ads"
                    selectedBank={selectedBank} // Pass the selected bank to the dialog
                />
            )}
        </div>
    );
}