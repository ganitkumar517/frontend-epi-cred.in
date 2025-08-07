import React from 'react'
import CostOfStudy from '@/components/(country)/canada/cost-of-study/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "What is The Cost of Studying in Canada in 2025?",
    description:
        "Discover the complete cost of studying in Canada that includes tuition, living expenses, and more. Plan your finances smartly with this detailed guide.",
    openGraph: {
        title: "What is The Cost of Studying in Canada in 2025?",
        description:
            "Discover the complete cost of studying in Canada that includes tuition, living expenses, and more. Plan your finances smartly with this detailed guide.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-study-Canada",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-study-in-canada",
    },
};

export default function page() {
    return (
        <CostOfStudy />
    )
}
