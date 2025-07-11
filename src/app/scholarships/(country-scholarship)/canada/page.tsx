import React from 'react'
import CANADAScholarships from '@/components/services/scholarship/(country-scholarships)/canada/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Canada Scholarships for Indian Students",
    description:
        "Get to know about top scholarships for Indian students to study in Canada. Learn about eligibility, deadlines, and funding options for UG, PG, and PhD programs",
    openGraph: {
        title: "Canada Scholarships for Indian Students",
        description:
            "Get to know about top scholarships for Indian students to study in Canada. Learn about eligibility, deadlines, and funding options for UG, PG, and PhD programs",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Canada Scholarship",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/scholarships/canada",
    },
};

export default function page() {
    return <CANADAScholarships />
}

