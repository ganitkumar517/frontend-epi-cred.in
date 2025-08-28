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

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Is it possible to get 100% scholarship to study in Canada?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "It is possible to get a 100% scholarship in to study in Canada. But, for that, you need to maintain your academic records high. Alongside, you should engage in community service activities, and your work experience should also be exceptional."
            }
        },
        {
            "@type": "Question",
            "name": "How many marks are required for a scholarship in Canada?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "To get a scholarship to study in Canada, you should have a strong academic performance. Especially the most recent academic qualifications should be great. You can say that at least 90% marks will make your case strong."
            }
        },
        {
            "@type": "Question",
            "name": "When should I start applying for scholarships for Canadian universities?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "It is good if you apply for scholarships at least 4 months before your intended program starts. The reason is that most scholarships have a deadline before the start of your program."
            }
        },
        {
            "@type": "Question",
            "name": "Is it hard to get a scholarship to Canada?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "There are multiple types of scholarships. Scholarships that have more benefits are often very competitive. But there are more scholarships that may not cover very huge expenses but at least will give you some sort of ease."
            }
        },
        {
            "@type": "Question",
            "name": "What are the eligibility criteria for scholarships in Canada?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Eligibility criteria vary by scholarship, but some common factors are your academic performance, community service experience, work experience, and financial needs."
            }
        },
        {
            "@type": "Question",
            "name": "How can I apply for scholarships to study in Canada?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "To apply, just research about the scholarship and make sure you meet the eligibility criteria it will save your effort. After that, prepare the required documents and submit them."
            }
        },
        {
            "@type": "Question",
            "name": "Can Indian students get a scholarship in Canada?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, there are several different types of scholarships offered to foreign students in Canada, such as merit scholarships, need scholarships, country scholarships, program scholarships, research scholarships, and government scholarships."
            }
        },
        {
            "@type": "Question",
            "name": "Are there scholarships that cover living expenses in Canada?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, many fully-funded scholarships include living expenses."
            }
        }
    ]
}

export default function page() {
    return (
        <div>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(faqSchemaData),
                }}
            />
            <CANADAScholarships />
        </div>
    )
}

