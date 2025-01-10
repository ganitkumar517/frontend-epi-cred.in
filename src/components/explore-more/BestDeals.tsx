'use client'

import React, { useState } from 'react';
import Content from './Content';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Skeleton } from '@mui/material';

const AbroadEducationLoanIcon = "https://res.cloudinary.com/dydvnnl6r/image/upload/q_auto,f_auto/services/trjkosdr9rsndcqhfxy2.svg";

export default function BestDeals() {
    const router = useRouter();
    const [imageLoaded, setImageLoaded] = useState(false);

    const handleButtonClick = (route: string) => {
        router.push(route);
    };

    const contentData = {
        headings: {
            heading1: "Unlock the",
            heading2: "Best Education Loan Deals",
        },
        items: [
            "Merit-based and need-based scholarships.",
            "Country-specific scholarships for study abroad.",
            "Full/partial tuition coverage and living stipends.",
            "Guidance on eligibility and applications",
        ],
        buttons: [
            {
                text: "Check Loan Eligibility",
                onClick: () => handleButtonClick('/check-loan-eligibility'),
            },
            {
                text: "Compare loan Offers",
                onClick: () => handleButtonClick('/compare-loan-offers'),
            },
        ],
    };

    return (
        <div
            className="bg-white flex flex-col lg:flex-row justify-between items-center sm:gap-20 gap-6 sm:px-20 px-7 py-16"
            style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}
        >
            {!imageLoaded && (
                <Skeleton
                    sx={{ bgcolor: 'grey.300' }}
                    variant="rounded"
                    width={300}
                    height={300}
                    animation="wave"
                />
            )}
            <Image
                className="sm:w-[300px] sm:h-[300px] w-[200px] h-[200px] order-1 lg:order-2"
                width={300}
                height={300}
                alt="abroadEducationLoan-icon"
                src={AbroadEducationLoanIcon}
                onLoadingComplete={() => setImageLoaded(true)}
                style={{ display: imageLoaded ? 'block' : 'none' }}
                priority
            />
            <div className="order-2 lg:order-1">
                <Content contentData={contentData} />
            </div>
        </div>
    );
}
