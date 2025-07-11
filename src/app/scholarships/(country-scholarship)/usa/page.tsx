import React from 'react'
import USAScholarships from '@/components/services/scholarship/(country-scholarships)/usa/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Top Scholarships for Indian Students to Study in USA",
    description:
        "Scholarship for Indian Students in the USA: Explore top funding options, eligibility, and tips to study abroad without financial stress",
    openGraph: {
        title: "Top Scholarships for Indian Students to Study in USA",
        description:
            "Scholarship for Indian Students in the USA: Explore top funding options, eligibility, and tips to study abroad without financial stress",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "USA Scholarship",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/scholarships/usa",
    },
};

export default function page() {
    return <USAScholarships />
}






