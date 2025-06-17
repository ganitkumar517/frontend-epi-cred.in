import React from 'react'
import Avanse from '@/components/bank-page/avanse/page'
import { Metadata } from "next";


  export const metadata: Metadata = {
    title: "Avanse Education Loan - Financing Your Higher Education",
    description:
        "Discover Avanse education loans tailored for students pursuing higher education in India and abroad. Check eligibility, interest rates, and application steps.",
    openGraph: {
        title: "Avanse Education Loan - Financing Your Higher Education",
        description:
            "Discover Avanse education loans tailored for students pursuing higher education in India and abroad. Check eligibility, interest rates, and application steps.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/bank-logo/xm4xnrsa8hwtmbz46q7d.svg",
                alt: "Avanse Education Loan",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/avanse-education-loan",
    },
};

export default function page() {
  return <Avanse />;
}

