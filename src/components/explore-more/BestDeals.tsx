import React from 'react'
import Content from './Content'
import Image from 'next/image';
const AbroadEducationLoanIcon = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731404872/services/trjkosdr9rsndcqhfxy2.svg"

export default function BestDeals() {
    const contentData = {
        headings: {
            heading1: "Unlock the",
            heading2: "Best Education Loan Deals"
        },
        items: [
            "Merit-based and need-based scholarships.",
            "Country-specific scholarships for study abroad.",
            "Full/partial tuition coverage and living stipends.",
            "Guidance on eligibility and applications"
        ],
        buttons: [
            "Check Loan Eligibility",
            "Download Loan Benefits Brochure"
        ]
    };
    return (
        <div
            className="bg-white flex justify-between items-center gap-20 px-20 py-16"
            style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}
        >
            <Content contentData={contentData} />
            <Image className='!w-auto !h-auto' width={200} height={200} alt='abroadEducationLoan-icon' src={AbroadEducationLoanIcon} />
        </div>
    )
}
