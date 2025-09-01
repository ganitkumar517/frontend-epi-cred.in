'use client'

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import Grid from '@/components/common/Grid';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';

const CostOfStudyBanner = ({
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
        router.push('/cost-of-studying-abroad');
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
        <div className="xl:h-[400px] md:h-[300px] md:mt-10 xl:mt-0 mt-0 relative">
            {/* <div className="w-full h-full absolute left-0 right-0 top-0 z-10">
                <Grid />
            </div> */}
            <div className="flex flex-col md:flex-row items-center  gap-3 md:gap-0">
                <div
                    className="md:w-2/5 w-full flex justify-center items-center  lg:p-14  md:h-[280px] xl:h-[400px] z-20"
                >
                    <div className="px-4">
                        <div className='flex items-center gap-1.5 py-3 text-sm md:text-xs ' >
                            <HomeOutlinedIcon className="text-[#DA00FF] cursor-pointer" onClick={() => router.push('/')} />
                            <span className="text-[#02347D]">{'>'}</span>
                            <>
                                <span className="text-black lg:text-base md:text-sm xs:text-xs text-[10px] " >
                                    {title.trim().split(' ').slice(-1)[0]}
                                </span>
                                <span className="text-[#02347D]">{'>'}</span>
                            </>
                            <span className="text-[#DA00FF] lg:text-base md:text-sm xs:text-xs text-[10px] cursor-pointer !hover:underline " >{title}</span>
                        </div>
                        <Image
                            src={logoSrc}
                            alt={logoAlt}
                            width={450}
                            height={300}
                            priority
                            decoding='async'
                            className="md:w-[450px] md:h-[300px] w-full  "
                        />
                    </div>
                </div>
                <div className="flex flex-col md:w-3/5 w-full items-start justify-center gap-5 xl:h-[400px] md:h-[280px] relative lg:pl-16 md:px-8 px-4  lg:pt-7">
                    <div className='flex flex-col gap-2'>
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
                    </div>
                    <div className="flex flex-col gap-3 z-20">
                        <div className="flex gap-2 items-center md:text-sm text-xs">
                            <Image src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756377331/check-box_g8u7zo.png" alt="check-circle" width={20} height={20} />
                            Covers Tuition, Living, Food, and Commute
                        </div>
                        <div className="flex gap-2 items-center md:text-sm text-xs">
                            <Image src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756377331/check-box_g8u7zo.png" alt="check-circle" width={20} height={20} />
                            Tailored to Your Course, Location, and Lifestyle
                        </div>
                        <div className="flex gap-2 items-center md:text-sm text-xs">
                            <Image src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756377331/check-box_g8u7zo.png" alt="check-circle" width={20} height={20} />
                            See Clear Year-by-Year Expense Estimates
                        </div>
                    </div>
                    <div className="flex justify-between lg:gap-16 w-full max-w-[600px] lg:mt-8 mt-6 gap-5 z-20">
                        <button
                            className="shin bg-white border-gradient  text-sm p-2 md:text-base  w-full rounded-lg font-bold hover:scale-105 transition-custom"
                            onClick={handleCheckEligibility}
                        >
                            <div className="text-gradient">Check the Cost of Study</div>
                        </button>
                        <a href='#form' className='w-full'>
                            <button
                                className="shin bg-custom-effect p-2  text-sm md:text-base w-full rounded-lg text-white font-bold hover:scale-105 transition-custom"
                            // onClick={handleApplyNow}
                            >
                                Apply for Study Loan
                            </button>
                        </a>
                    </div>
                </div>
            </div>
            <ClaimFormDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize={getPrizeFromUrl()}
                onClickName="cost-of-study"
            />
        </div>
    );
};

export default CostOfStudyBanner;