import React from 'react'
import CostOfStudy from '@/components/(country)/new-zealand/cost-of-study/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Cost of Study in New Zealand in 2025 for Indian Students",
    description:
        "Cost of Study in New Zealand. Learn everything about costs related to tuition, visa requirements, living, and scholarships available for Indian students",
    openGraph: {
        title: "Cost of Study in New Zealand in 2025 for Indian Students",
        description:
            "Cost of Study in New Zealand. Learn everything about costs related to tuition, visa requirements, living, and scholarships available for Indian students",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-study-New-Zealand",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-study-in-new-zealand",
    },
};

export default function page() {
    return (
        <CostOfStudy />
    )
}
