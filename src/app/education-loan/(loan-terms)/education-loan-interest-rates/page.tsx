import React from 'react'
import InterestRates from '@/components/loan-terms/interest-Rates/page'
import { Metadata } from 'next';


export const metadata: Metadata = {
    title: "Education Loan Interest Rates for India and Abroad",
    description:
        "Education loan interest rates for 2025 explained. Find information on secured and unsecured loans, and top lenders offering student loans in India and abroad.",
    openGraph: {
        title: "Education Loan Interest Rates for India and Abroad",
        description:
            "Education loan interest rates for 2025 explained. Find information on secured and unsecured loans, and top lenders offering student loans in India and abroad.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/education-loan-interest-rates.svg",
                alt: "Education Loan Interest Rates for India and Abroad",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/education-loan-interest-rates",
    },
};

const page = () => {
    return (
        <div>
            <InterestRates />
        </div>
    )
}

export default page
