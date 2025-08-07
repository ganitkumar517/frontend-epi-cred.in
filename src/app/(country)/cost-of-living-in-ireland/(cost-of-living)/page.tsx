import React from 'react'
import Ireland from '@/components/(country)/ireland/cost-of-living/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Cost of Living in Ireland for International Students",
    description:
        "Planning to study in Ireland? Discover the cost of living for Indian students—from rent to travel and health insurance. Get practical tips, budget insights, etc.",
    openGraph: {
        title: "Cost of Living in Ireland for International Students",
        description:
            "Planning to study in Ireland? Discover the cost of living for Indian students—from rent to travel and health insurance. Get practical tips, budget insights, etc.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-living-Ireland",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-living-in-ireland",
    },
};

export default function page() {
    return <Ireland />
}



