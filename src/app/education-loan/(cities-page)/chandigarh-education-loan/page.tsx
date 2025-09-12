import React from 'react'
import Chandigarh from '@/components/cities-page/chandigarh/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Education Loan Options in Chandigarh for India and Abroad",
    description:
        "Get complete details on education loans in Chandigarh. Be it a public bank, a private one, or an NBFC, see your options and choose the loan that fits you best",
    openGraph: {
        title: "Education Loan Options in Chandigarh for India and Abroad",
        description:
            "Get complete details on education loans in Chandigarh. Be it a public bank, a private one, or an NBFC, see your options and choose the loan that fits you best",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Education Loan Options in Chandigarh for India and Abroad",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/chandigarh-education-loan",
    },
};


const locationSchema = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "name": "EpiCred",
    "image": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757666800/chandigarh_uvzw93.png",
    "@id": "",
    "url": "https://epicred.in/education-loan/chandigarh-education-loan",
    "telephone": "+91 8968839609",
    "priceRange": "$",
    "address": {
        "@type": "PostalAddress",
        "streetAddress": "SCO 436, Jubilee Walk, Sector 70",
        "addressLocality": "Mohali, Punjab",
        "postalCode": "160071",
        "addressCountry": "IN"
    },
    "geo": {
        "@type": "GeoCoordinates",
        "latitude": 30.6917912,
        "longitude": 76.7094456
    },
    "sameAs": [
        "https://www.facebook.com/profile.php?id=61565279232660&mibextid=ZbWKwL",
        "https://x.com/EpiCredofficial",
        "https://www.instagram.com/epicred.in?igsh=MTBqNmptejBoeGY4cA==",
        "https://youtube.com/@epicred.official?si=cIZKbPW9n8dJFRil",
        "https://www.linkedin.com/company/epicred/"
    ]
};

export default function page() {
    return (
        <div>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(locationSchema)
                }}
            />
            <Chandigarh />
        </div>
    )
}





