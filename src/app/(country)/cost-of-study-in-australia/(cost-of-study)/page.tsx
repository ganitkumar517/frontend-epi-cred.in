import React from 'react'
import CostOfStudy from '@/components/(country)/australia/cost-of-study/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Cost of Study in Australia: Fees, Living Costs and More",
    description:
        "Cost of Studying in Australia in 2025. Real Costs You Should Know Here's a transparent breakdown of tuition, living expenses, and how to save as a student",
    openGraph: {
        title: "Cost of Study in Australia: Fees, Living Costs and More",
        description:
            "Cost of Studying in Australia in 2025. Real Costs You Should Know Here's a transparent breakdown of tuition, living expenses, and how to save as a student",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-living-Australia",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-study-in-australia",
    },
};

export default function page() {
    return (
        <CostOfStudy />
    )
}
