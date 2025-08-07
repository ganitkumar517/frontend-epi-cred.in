import React from 'react'
import UK from '@/components/(country)/uk/cost-of-living/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Cost of Living in the UK: Comprehensive Guide for 2025",
    description:
        "The real cost of living in the UK for international students. Breakdown of monthly expenses like rent, food, transport, health insurance, and hidden costs.",
    openGraph: {
        title: "Cost of Living in the UK: Comprehensive Guide for 2025",
        description:
            "The real cost of living in the UK for international students. Breakdown of monthly expenses like rent, food, transport, health insurance, and hidden costs.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-living-UK",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-living-in-uk",
    },
};

export default function page() {
    return <UK />
}





