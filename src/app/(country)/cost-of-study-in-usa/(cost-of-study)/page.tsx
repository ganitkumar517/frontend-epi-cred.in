import React from 'react'
import CostOfStudy from '@/components/(country)/usa/cost-of-study/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Understand the Cost of Studying in the USA in 2025",
    description:
        "Discover the complete cost of studying in the USA, including tuition, living expenses, and more. Plan your finances smartly with this detailed guide",
    openGraph: {
        title: "Understand the Cost of Studying in the USA in 2025",
        description:
            "Discover the complete cost of studying in the USA, including tuition, living expenses, and more. Plan your finances smartly with this detailed guide",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-study-USA",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-study-in-usa",
    },
};

export default function page() {
    return (
        <CostOfStudy />
    )
}
