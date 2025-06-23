import React from 'react'
import TaxBenefits from '@/components/loan-terms/tax-benefits/page'
import { Metadata } from 'next';


export const metadata: Metadata = {
    title: "What are Education Loan Tax Benefits Under Section 80E",
    description:
        "Discover how to claim Education Loan Tax Benefits under Section 80E. Understand deduction limits, eligibility, and the claim process easily.",
    openGraph: {
        title: "What are Education Loan Tax Benefits Under Section 80E",
        description:
            "Discover how to claim Education Loan Tax Benefits under Section 80E. Understand deduction limits, eligibility, and the claim process easily.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/education-loan-tax-benefits.svg",
                alt: "What are Education Loan Tax Benefits Under Section 80E",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/education-loan-tax-benefits",
    },
};

const page = () => {
    return (
        <div>
            <TaxBenefits />
        </div>
    )
}

export default page
