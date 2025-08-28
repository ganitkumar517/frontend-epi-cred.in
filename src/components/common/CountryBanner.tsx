'use client'

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import Grid from '@/components/common/Grid';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";

const CountryBanner = ({
    textColor = '#F37A1D',
    title = 'United States Education Loan',
    descriptionColor = '#0C4799',
    description = '',
    logoSrc = '/country-image/us.png',
    logoAlt = 'US',
    interestRate = 'Starting from 9.05%',
    serviceCharge = 'Free of Cost',
    marginMoney = 'Nill',
}) => {
    const router = useRouter();
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleCheckEligibility = () => {
        router.push('/loan-eligibility-checker');
    };

    const handleApplyNow = () => {
        setIsDialogOpen(true);
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };

    const getPrizeFromUrl = () => {
        if (typeof window !== 'undefined') {
            const path = window.location.pathname; // e.g., "/forex-card"
            const segments = path.split('/').filter(segment => segment); // Split and remove empty segments
            return segments[segments.length - 1] || 'fallback-prize'; // Return last segment or fallback
        }
        return 'fallback-prize'; // Fallback for server-side rendering
    };


    return (
        <div className="xl:h-[400px] md:h-[300px] relative">
            <div className="w-full h-full absolute left-0 right-0 top-0 z-10">
                <Grid />
            </div>
            <div className="flex flex-col md:flex-row items-center  gap-3 md:gap-0">
                <div
                    className="md:w-2/5 w-full flex justify-center items-center  lg:p-14  md:h-[280px] xl:h-[400px] z-20"
                >
                    <div className="px-4">
                        <Image
                            src={logoSrc}
                            alt={logoAlt}
                            width={450}
                            height={300}
                            priority
                            decoding="async"
                            className="md:w-[450px] md:h-[300px] w-full  "
                        />
                    </div>
                </div>
                <div className="flex flex-col md:w-3/5 w-full items-start justify-center gap-2 xl:h-[400px] md:h-[280px] relative lg:pl-16 md:pl-8 pl-4  lg:pt-7">

                    <h1
                        className="xl:text-4xl lg:text-3xl mxs:text-2xl text-xl font-bold text-nowrap z-20 "
                        style={{ color: textColor }}
                    >
                        {title}
                    </h1>
                    <p
                        className="xl:base md:text-sm text-xs z-20"
                        style={{ color: descriptionColor }}
                    >
                        {description}
                    </p>
                    <div className="flex md:flex-nowrap flex-wrap  gap-4 lg:gap-6 xl:gap-20  pt-4 z-20 ">
                        <div className="flex gap-2 items-center text-nowrap">
                            <Image src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756289158/percent_wwtbur.webp" alt="Interest rate icon" width={36} height={36} />
                            <div>
                                <p className="font-bold xl:text-base lg:text-sm text-xs">Interest Rates</p>
                                <p className="lg:text-xs text-[10px]">{interestRate}</p>
                            </div>
                        </div>
                        <div className="flex gap-2 items-center text-nowrap">
                            <Image src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756289158/percent_wwtbur.webp" alt="" width={36} height={36} />
                            <div>
                                <p className="font-bold xl:text-base lg:text-sm text-xs">Service Charge</p>
                                <p className="lg:text-xs text-[10px]">{serviceCharge}</p>
                            </div>
                        </div>
                        <div className="flex gap-2 items-center text-nowrap">
                            <Image src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756289139/money_dwh4gn.webp" alt="" width={36} height={36} />
                            <div>
                                <p className="font-bold xl:text-base lg:text-sm text-xs">Margin Money</p>
                                <p className="lg:text-xs text-[10px]">{marginMoney}</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex lg:gap-10  lg:mt-8 mt-6 gap-5 z-20">
                        <button
                            className="shin bg-white border-gradient  text-sm p-2 md:text-base  w-[140px] xs:w-[160px] lg:w-[180px] rounded-lg font-bold hover:scale-105 transition-custom"
                            onClick={handleCheckEligibility}
                        >
                            <div className="text-gradient">Check Eligibility</div>
                        </button>
                        <a href='#form'>
                            <button
                                className="shin bg-custom-effect p-2  text-sm md:text-base xs:w-[160px] w-[140px] lg:w-[180px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
                            // onClick={handleApplyNow}
                            >
                                Apply Now
                            </button>
                        </a>
                    </div>
                </div>
            </div>
            <ClaimFormDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize={getPrizeFromUrl()}
                onClickName="forex-card"
            />
        </div>
    );
};

export default CountryBanner;