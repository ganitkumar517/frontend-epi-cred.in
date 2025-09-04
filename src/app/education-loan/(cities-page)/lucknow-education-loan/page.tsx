import React from 'react'
import Lucknow from '@/components/cities-page/lucknow/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "How to Get an Education Loan in Lucknow Easily",
    description:
        "Confused about how to get an education loan in Lucknow? We explain everything from eligibility to repayment so you can get your loan without stress",
    openGraph: {
        title: "How to Get an Education Loan in Lucknow Easily",
        description:
            "Confused about how to get an education loan in Lucknow? We explain everything from eligibility to repayment so you can get your loan without stress",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "How to Get an Education Loan in Lucknow Easily",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/lucknow-education-loan",
    },
};


export default function page() {
    return (
        <div>
            <Lucknow />
        </div>
    )
}












