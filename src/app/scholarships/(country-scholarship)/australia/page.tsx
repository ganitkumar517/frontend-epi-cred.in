import React from 'react'
import AustraliaScholarships from '@/components/services/scholarship/(country-scholarships)/australia/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Top Scholarships in Australia for International Students",
    description:
        "Explore top scholarships to study in Australia in 2025: Government, private & university specific. Fully funded options covering tuition, travel & living cost.",
    openGraph: {
        title: "Top Scholarships in Australia for International Students  ",
        description:
            "Explore top scholarships to study in Australia in 2025: Government, private & university specific. Fully funded options covering tuition, travel & living cost.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Australia Scholarship",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/scholarships/australia",
    },
};

export default function page() {
    return <AustraliaScholarships />
}
