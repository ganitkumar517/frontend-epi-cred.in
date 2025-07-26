'use client'

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";
interface Cost0fLivingBannerProps {
    title: string;
    listItems: string[];
    textColor: string;
    descriptionColor: string;
    description: string;
    logoSrc: string;
    logoAlt: string;
}

const Cost0fLivingBanner: React.FC<Cost0fLivingBannerProps> = ({
    title,
    listItems,
    textColor,
    descriptionColor,
    description,
    logoSrc,
    logoAlt,
}) => {
    const router = useRouter();
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleCheckEligibility = () => {
        router.push('/living-calculator');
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


            <div className="flex flex-col md:flex-row items-center  gap-3 md:gap-0">
                <div
                    className="md:w-2/5 w-full flex justify-center items-center  lg:p-14  md:h-[280px] xl:h-[400px] z-20"
                >
                    <div className="px-4">
                        <div className='flex items-center gap-1.5 py-3 text-sm md:text-xs ' >
                            <HomeOutlinedIcon className="text-[#DA00FF] cursor-pointer" onClick={() => router.push('/')} />
                            <span className="text-[#02347D]">{'>'}</span>
                            <>
                                <span className="text-black lg:text-base md:text-sm xs:text-xs text-[10px] " > {title}</span>
                                <span className="text-[#02347D]">{'>'}</span>
                            </>
                            <span className="text-[#DA00FF] lg:text-base md:text-sm xs:text-xs text-[10px] cursor-pointer !hover:underline " >Cost of Living in {title}</span>
                        </div>
                        <Image
                            src={logoSrc}
                            alt={logoAlt}
                            width={450}
                            height={300}
                            className="md:w-[450px] md:h-[300px] w-full  "
                        />
                    </div>
                </div>
                <div className="flex flex-col md:w-3/5 w-full items-start justify-center gap-2 xl:h-[400px] md:h-[280px] relative lg:pl-16 md:pl-8 px-4 md:px-0  lg:pt-7">

                    <h1
                        className="xl:text-4xl lg:text-3xl mxs:text-2xl text-xl font-bold text-nowrap z-20 "
                        style={{ color: textColor }}
                    >
                        Cost of Living in {title}
                    </h1>
                    <p
                        className="xl:text-base md:text-sm text-xs z-20"
                        style={{ color: descriptionColor }}
                    >
                        {description}
                    </p>
                    <ul className="grid grid-cols-1 xl:gap-6  gap-4 md:text-sm text-xs mt-4">
                        {listItems.map((item, index) => (
                            <li key={index} className="flex items-center gap-2">
                                <Image
                                    src="/refer-earn/check-box.png"
                                    alt="check-box"
                                    width={18}
                                    height={18}
                                />
                                {item}
                            </li>
                        ))}
                    </ul>
                    <div className="flex flex-col md:flex-row justify-between lg:gap-16 w-full max-w-[600px] lg:mt-8 mt-6 gap-5 ">
                        <button
                            className="shin bg-white border-gradient  text-sm p-2 md:text-base  w-full  rounded-lg font-bold hover:scale-105 transition-custom"
                            onClick={handleCheckEligibility}
                        >
                            <div className="text-gradient">Check Real Cost of Living</div>
                        </button>
                        <a href='#form' className='w-full'>
                            <button
                                className="shin bg-custom-effect p-2  text-sm md:text-base  w-full rounded-lg text-white font-bold hover:scale-105 transition-custom"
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
                onClickName="Cost 0f Living"
                leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
            />
        </div>
    );
};

export default Cost0fLivingBanner;