import React from 'react'
import GermanyScholarships from '@/components/services/scholarship/(country-scholarships)/germany/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Germany Scholarships for Indian Students",
    description:
        "Get to know about top scholarships for Indian students to study in Germany. Learn about eligibility, deadlines, and funding options for UG, PG, and PhD programs",
    openGraph: {
        title: "Germany Scholarships for Indian Students",
        description:
            "Get to know about top scholarships for Indian students to study in Canada. Learn about eligibility, deadlines, and funding options for UG, PG, and PhD programs",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Germany Scholarship",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/scholarships/germany",
    },
};

export default function page() {
    return <GermanyScholarships />
}


