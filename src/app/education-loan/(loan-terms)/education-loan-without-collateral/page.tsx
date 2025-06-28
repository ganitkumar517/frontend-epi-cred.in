import React from 'react'
import WithoutCollateral from '@/components/loan-terms/without-collateral/page'
import { Metadata } from 'next';


export const metadata: Metadata = {
    title: "Study Loan Without Collateral: A Complete Guide to Unsecured Education Loans",
    description:
        "Get an education loan without collateral in India. Learn how to apply for unsecured student loans for abroad studies with top banks, NBFCs, and EpiCred support.",
    openGraph: {
        title: "Study Loan Without Collateral: A Complete Guide to Unsecured Education Loans",
        description:
            "Get an education loan without collateral in India. Learn how to apply for unsecured student loans for abroad studies with top banks, NBFCs, and EpiCred support.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/study-loan-without-collateral.svg",
                alt: "Study Loan Without Collateral: A Complete Guide to Unsecured Education Loans",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/study-loan-without-collateral",
    },
};

const page = () => {
    return (
        <div>
            <WithoutCollateral />
        </div>
    )
}

export default page
