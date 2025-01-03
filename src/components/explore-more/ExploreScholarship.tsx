import React from 'react'
import Content from './Content'
import Image from 'next/image';
const ScholarshipIcon = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731404769/services/fnc5s5zlozf1dpsnz1mx.svg"

export default function ExploreScholarship() {
    const contentData = {
        headings: {
            heading1: "Scholarships that",
            heading2: "Pave the Way to Success"
        },
        items: [
            "Merit-based and need-based scholarships.",
            "Country-specific scholarships for study abroad.",
            "Full/partial tuition coverage and living stipends.",
            "Guidance on eligibility and applications"
        ],
        buttons: [
            "Explore Scholarships",
            "Download All Scholarships List"
        ]
    };
    return (
        <div
            className="bg-white flex lg:flex-row flex-col justify-between items-center sm:gap-20 gap-6 sm:px-20 px-7 py-16"
        >
            <Image className='sm:w-[300px] sm:h-[300px] w-[200px] h-[200px]' width={300} height={300} alt='scholarship-icon' src={ScholarshipIcon} />
            <Content contentData={contentData} />
        </div>
    )
}
