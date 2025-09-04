import React from 'react'
import Pune from '@/components/cities-page/pune/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Study in India or Abroad with Education Loans in Pune",
    description:
        "Get details on education loans in Pune. Compare banks and NBFCs, check required documents, and loan features, for studying in India or abroad",
    openGraph: {
        title: "Study in India or Abroad with Education Loans in Pune",
        description:
            "Get details on education loans in Pune. Compare banks and NBFCs, check required documents, and loan features, for studying in India or abroad",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Study in India or Abroad with Education Loans in Pune",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/pune-education-loan",
    },
};


export default function page() {
    return (
        <div>
            <Pune />
        </div>
    )
}
















