import React from 'react'
import Hyderabad from '@/components/cities-page/hyderabad/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Study in India or Abroad: Education Loans in Hyderabad",
    description:
        "Get information on education loans in Hyderabad, including documents required, interest rates, and how to choose the best lender for your study plans",
    openGraph: {
        title: "Study in India or Abroad: Education Loans in Hyderabad",
        description:
            "Get information on education loans in Hyderabad, including documents required, interest rates, and how to choose the best lender for your study plans",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Study in India or Abroad: Education Loans in Hyderabad",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/hyderabad-education-loan",
    },
};


export default function page() {
    return (
        <div>
            <Hyderabad />
        </div>
    )
}










