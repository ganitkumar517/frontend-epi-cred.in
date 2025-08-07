import React from 'react'
import NewZealand from '@/components/(country)/new-zealand/cost-of-living/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Cost of Living in New Zealand for Indian Students in 2025 – Monthly Budget, Expenses & Tips",
    description:
        "Moving to New Zealand for Higher studies? Explore the real cost of living —including housing, food, transport, and hidden expenses. Learn how to budget smartly.",
    openGraph: {
        title: "Cost of Living in New Zealand for Indian Students in 2025 – Monthly Budget, Expenses & Tips",
        description:
            "Moving to New Zealand for Higher studies? Explore the real cost of living —including housing, food, transport, and hidden expenses. Learn how to budget smartly.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-living-New-Zealand",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-living-in-new-zealand",
    },
};

export default function page() {
    return <NewZealand />
}




