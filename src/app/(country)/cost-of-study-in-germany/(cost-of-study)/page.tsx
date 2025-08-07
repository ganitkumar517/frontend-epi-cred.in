import React from 'react'
import CostOfStudy from '@/components/(country)/germany/cost-of-study/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Tuition Fees and Living Costs for Studying in Germany",
    description:
        "Understand the full breakdown of the cost of study in Germany, including tuition fees, semester charges, and living expenses, to plan your budget effectively",
    openGraph: {
        title: "Tuition Fees and Living Costs for Studying in Germany",
        description:
            "Understand the full breakdown of the cost of study in Germany, including tuition fees, semester charges, and living expenses, to plan your budget effectively",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-study-Germany",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-study-in-germany",
    },
};

export default function page() {
    return (
        <CostOfStudy />
    )
}
