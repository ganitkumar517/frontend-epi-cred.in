import React from 'react'
import WithCollateral from '@/components/loan-terms/with-collateral/page'
import { Metadata } from 'next';


export const metadata: Metadata = {
    title: "Education Loans with Collateral to Higher Studies in 2025",
    description:
        "Discover everything you need to know about education loans with collateral for higher studying in 2025. Learn about eligibility, documents required, benefits.",
    openGraph: {
        title: "Education Loans with Collateral to Higher Studies in 2025",
        description:
            "Discover everything you need to know about education loans with collateral for higher studying in 2025. Learn about eligibility, documents required, benefits.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/education-loans-with-collateral.svg",
                alt: "Education Loans with Collateral to Higher Studies in 2025",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/education-loans-with-collateral",
    },
};

const page = () => {
    return (
        <div>
            <WithCollateral />
        </div>
    )
}

export default page
