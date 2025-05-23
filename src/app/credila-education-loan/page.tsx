import React from 'react'
import Credila from '@/components/bank-page/credila/page'
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Credila Education Loan - Financing Your Higher Education",
    description:
        "credila education",
    openGraph: {
        title: "Credila Education Loan - Financing Your Higher Education",
        description:
            "credila education",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/bank-logo/xm4xnrsa8hwtmbz46q7d.svg",
                alt: "Credila Education Loan",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/credila-education-loan",
    },
};

export default function page() {
    return <Credila />;
}

