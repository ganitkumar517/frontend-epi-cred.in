import React from 'react'
import Mumbai from '@/components/cities-page/mumbai/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Education Loan in Mumbai: Best Banks, Rates and Guide 2025",
    description:
        "Looking for an education loan in Mumbai? Explore top lenders, interest rates, documents required, and expert tips to secure your student loan easily in 2025",
    openGraph: {
        title: "Education Loan in Mumbai: Best Banks, Rates and Guide 2025",
        description:
            "Looking for an education loan in Mumbai? Explore top lenders, interest rates, documents required, and expert tips to secure your student loan easily in 2025",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Education Loan in Mumbai: Best Banks, Rates and Guide 2025",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/mumbai-education-loan",
    },
};


export default function page() {
    return (
        <div>
            <Mumbai />
        </div>
    )
}













