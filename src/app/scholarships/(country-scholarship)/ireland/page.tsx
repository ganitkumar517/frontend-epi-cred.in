import React from 'react'
import IrelandScholarships from '@/components/services/scholarship/(country-scholarships)/ireland/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Know About Scholarships Available to Study in Ireland",
    description:
        "Ireland scholarships 2025 guide: Learn everything about Government of Ireland scholarships, university grants, and NGO-funded opportunities for global students",
    openGraph: {
        title: "Know About Scholarships Available to Study in Ireland",
        description:
            "Ireland scholarships 2025 guide: Learn everything about Government of Ireland scholarships, university grants, and NGO-funded opportunities for global students",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Ireland Scholarship",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/scholarships/ireland",
    },
};

export default function page() {
    return <IrelandScholarships />
}



