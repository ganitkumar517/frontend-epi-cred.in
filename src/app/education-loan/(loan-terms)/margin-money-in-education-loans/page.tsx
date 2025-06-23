import React from 'react'
import MarginMoney from '@/components/loan-terms/margin-money/page'
import { Metadata } from 'next';


export const metadata: Metadata = {
    title: "What Is Margin Money in Student Loans? Know Before You Apply",
    description:
        "All About Margin Money in Education Loans. Understand how margin money is handled by public banks, private banks, and NBFCs and learn about government subsidies.",
    openGraph: {
        title: "What Is Margin Money in Student Loans? Know Before You Apply",
        description:
            "All About Margin Money in Education Loans. Understand how margin money is handled by public banks, private banks, and NBFCs and learn about government subsidies.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/margin-money-in-student-loans.svg",
                alt: "What Is Margin Money in Student Loans? Know Before You Apply",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/margin-money-in-education-loans",
    },
};

const page = () => {
    return (
        <div>
            <MarginMoney />
        </div>
    )
}

export default page
