import React from 'react'
import FranceScholarships from '@/components/services/scholarship/(country-scholarships)/france/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Top France Scholarships for Indian Students in 2025",
    description:
        "Looking for scholarships to study in France? Discover fully and partially funded scholarships available for Indian students planning to study in France in 2025",
    openGraph: {
        title: "Top France Scholarships for Indian Students in 2025",
        description:
            "Looking for scholarships to study in France? Discover fully and partially funded scholarships available for Indian students planning to study in France in 2025",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "France Scholarship",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/scholarships/france",
    },
};

export default function page() {
    return <FranceScholarships />
}


