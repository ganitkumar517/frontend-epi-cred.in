'use client';

import React, { useState } from 'react';
import Content from './Content';
import ClaimFormDialog from './ClaimFormDialog'; // Adjust the path based on your structure
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Skeleton } from '@mui/material';

const ScholarshipIcon = "https://res.cloudinary.com/dydvnnl6r/image/upload/q_auto,f_auto/services/fnc5s5zlozf1dpsnz1mx.svg";

export default function ExploreScholarship() {
    const [isDialogOpen, setDialogOpen] = useState(false);
    const router = useRouter();
    const [imageLoaded, setImageLoaded] = useState(false);




    const handleButtonClick = (route: string) => {
        if (route === 'download') {
            setDialogOpen(true);
        } else {
            router.push(route);
        }
    };

    const handleFormClose = (formSubmitted: boolean) => {
        setDialogOpen(false);
        if (formSubmitted) {

            const link = document.createElement('a');
            link.href = 'https://res.cloudinary.com/dydvnnl6r/raw/upload/v1737719884/Scholarships_Data.xlsx';
            link.download = 'Scholarships_Data.xlsx';
            link.click();
        }
    };

    const contentData = {
        headings: {
            heading1: "Scholarships that",
            heading2: "Pave the Way to Success"
        },
        items: [
            "Merit-based and need-based scholarships",
            "Country-specific scholarships for study abroad",
            "Full/partial tuition coverage and living stipends",
            "Guidance on eligibility and applications"
        ],
        buttons: [
            {
                text: "Explore Scholarships",
                onClick: () => handleButtonClick('/services/scholarships'),
            },
            {
                text: "Download All Scholarships List",
                onClick: () => handleButtonClick('download'),
            },
        ]
    };

    return (
        <div
            className="bg-white flex lg:flex-row flex-col justify-between items-center sm:gap-20 gap-6 sm:px-20 px-7 py-16"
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
            <Image className='sm:w-[300px] sm:h-[300px] w-[200px] h-[200px]' width={300} height={300} alt='scholarship-icon' src={ScholarshipIcon} priority
                onLoadingComplete={() => setImageLoaded(true)}
                style={{ display: imageLoaded ? 'block' : 'none' }}
            />
            <Content contentData={contentData} />
            <ClaimFormDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize={undefined}
                leadBySource={typeof window !== "undefined" ? window.location.href : "fallback-url"}
                onClickName='Explore more Page Download Scholarship'

            />
        </div>
    );
}
