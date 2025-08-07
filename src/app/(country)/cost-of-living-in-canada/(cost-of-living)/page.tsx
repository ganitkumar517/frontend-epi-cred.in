import React from 'react'
import Canada from '@/components/(country)/canada/cost-of-living/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "All About the Cost of Living in Canada in 2025",
    description:
        "Know everything about the cost of living in Canada for foreign students, including food cost, accommodation, utilities, transportation, and more.",
    openGraph: {
        title: "All About the Cost of Living in Canada in 2025",
        description:
            "Know everything about the cost of living in Canada for foreign students, including food cost, accommodation, utilities, transportation, and more.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-living-Canada",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-living-in-canada",
    },
};

export default function page() {
    return <Canada />
}

