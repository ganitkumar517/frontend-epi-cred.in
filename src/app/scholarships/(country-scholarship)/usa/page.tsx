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

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "How can I get a 100% scholarship in the US?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "It is possible to get a 100% scholarship in the US. But the thing is, for that, you need to maintain your academic records high. With that, you should engage in community service activities, and your work experience should also be exceptional."
            }
        },
        {
            "@type": "Question",
            "name": "Is it hard to get a scholarship to USA?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "See, there are multiple types of scholarships. Scholarships that have more benefits are often very competitive. But there are more scholarships that may not cover very huge expenses but at least will give you some sort of ease."
            }
        },
        {
            "@type": "Question",
            "name": "How many marks are required for a scholarship in the USA?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "To get a scholarship to study in the USA, you should have a strong academic performance. Especially the most recent academic qualifications should be exceptional. You can say that at least 90% marks will make your case strong."
            }
        },
        {
            "@type": "Question",
            "name": "What are the eligibility criteria for scholarships in the USA?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Eligibility criteria vary by scholarship, but some common factors are your academic performance, community service experience, work experience, and financial needs."
            }
        },
        {
            "@type": "Question",
            "name": "What types of scholarships are available for Indian students in the USA?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Scholarships for the US essentially fall under three types: merit-based, need-based, and a couple of special ones offered by external agencies or universities. Some are offered solely to international students, e.g., Indians."
            }
        },
        {
            "@type": "Question",
            "name": "How can I apply for scholarships to study in the USA?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Just research the scholarship and make sure you meet the eligibility criteria. It will save you effort. After that, prepare the required documents and submit them."
            }
        },
        {
            "@type": "Question",
            "name": "Which is the best scholarship for Indian students to study in the USA?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Fulbright-Nehru Master’s Fellowships and Hubert H. Humphrey Fellowship Program are one of the best as they cover plenty of expenses. But they are very competitive and can be granted to students who have performed really well in all the fields like academics, work and community service."
            }
        },
        {
            "@type": "Question",
            "name": "When should I start applying for scholarships for US universities?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "It is good if you apply for scholarships at least 3 months before your intended program starts. The reason is that most scholarships have a deadline before the start of your program."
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
            <USAScholarships />
        </div>
    )
}






