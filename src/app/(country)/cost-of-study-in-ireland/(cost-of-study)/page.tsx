import React from 'react'
import CostOfStudy from '@/components/(country)/ireland/cost-of-study/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Cost of Study in Ireland: Complete Breakdown of All Costs",
    description:
        "Find the cost of studying in Ireland and how to budget your studies with a full guide to tuition fees, accommodation prices, and financial aid opportunities",
    openGraph: {
        title: "Cost of Study in Ireland: Complete Breakdown of All Costs",
        description:
            "Find the cost of studying in Ireland and how to budget your studies with a full guide to tuition fees, accommodation prices, and financial aid opportunities",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-study-Ireland",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-study-in-ireland",
    },
};

export default function page() {
    return (
        <CostOfStudy />
    )
}
