import React from 'react'
import USA from '@/components/(country)/usa/cost-of-living/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Study in US- Get fees & cost of living detailed Now.",
    description:
        "Studying abroad with high academic opportunities, but worrying about the cost of studying, here you will get to know about everything related to top US university courses and fees.",
    openGraph: {
        title: "Study in US- Get fees & cost of living detailed Now.",
        description:
            "Studying abroad with high academic opportunities, but worrying about the cost of studying, here you will get to know about everything related to top US university courses and fees.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-living-USA",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-living-in-usa",
    },
};

export default function page() {
    return <USA />
}






