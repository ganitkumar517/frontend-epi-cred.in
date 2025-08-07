import React from 'react'
import Germany from '@/components/(country)/germany/cost-of-living/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Cost of Living in Germany for Indian Students in 2025",
    description:
        "Finding the cost of living in Germany, and let's simplify the process. Here is the cost of living in Germany for international students. Know everything before moving.",
    openGraph: {
        title: "Cost of Living in Germany for Indian Students in 2025",
        description:
            "Finding the cost of living in Germany, and let's simplify the process. Here is the cost of living in Germany for international students. Know everything before moving.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-living-Germany",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-living-in-germany",
    },
};

export default function page() {
    return <Germany />
}


