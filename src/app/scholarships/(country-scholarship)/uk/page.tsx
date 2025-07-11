import React from 'react'
import UKScholarships from '@/components/services/scholarship/(country-scholarships)/uk/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Best UK Scholarships for UG and PG Study",
    description:
        "Find the perfect UK scholarship for your undergraduate or postgraduate studies. Fully funded scholarship options are available for Indian students",
    openGraph: {
        title: "Best UK Scholarships for UG and PG Study",
        description:
            "Find the perfect UK scholarship for your undergraduate or postgraduate studies. Fully funded scholarship options are available for Indian students",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "UK Scholarship",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/scholarships/uk",
    },
};

export default function page() {
    return <UKScholarships />
}





