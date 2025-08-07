import React from 'react'
import CostOfStudy from '@/components/(country)/france/cost-of-study/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "What is the Real Cost of Study in France",
    description:
        "Explore the cost of study in France. Learn about tuition fees at public universities, monthly living expenses, and how Indian students can manage it affordably",
    openGraph: {
        title: "What is the Real Cost of Study in France",
        description:
            "Explore the cost of study in France. Learn about tuition fees at public universities, monthly living expenses, and how Indian students can manage it affordably",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-study-France",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-study-in-france",
    },
};

export default function page() {
    return (
        <CostOfStudy />
    )
}
