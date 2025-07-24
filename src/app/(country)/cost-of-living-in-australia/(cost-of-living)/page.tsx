import React from 'react'
import Australia from '@/components/(country)/australia/cost-of-living/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Cost of Living in Australia for Indian Students",
    description:
        "Planning to study in Australia? Let's real-world breakdown of living expenses—covering rent, food, travel, and more, so you can budget smart and avoid surprises",
    openGraph: {
        title: "Cost of Living in Australia for Indian Students",
        description:
            "Planning to study in Australia? Let's real-world breakdown of living expenses—covering rent, food, travel, and more, so you can budget smart and avoid surprises",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-living-Australia",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/australia/cost-of-living",
    },
};

export default function page() {
    return <Australia />
}
