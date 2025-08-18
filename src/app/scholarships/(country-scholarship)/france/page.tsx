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

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Is it worth it to study in France?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, studying in France is indeed worth it. Some of the world’s top universities are there, such as HEC Paris, Sciences Po, INSEAD, Sorbonne University, etc., and education is also quite affordable as compared to other countries."
            }
        },
        {
            "@type": "Question",
            "name": "Can I get a full scholarship in France?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, you can get a full scholarship in France. However, these scholarships are very competitive, and you will need to have an excellent academic background."
            }
        },
        {
            "@type": "Question",
            "name": "Is IELTS required for France?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "If you're applying to an English-taught program, many French universities require proof of English proficiency. IELTS, TOEFL, or other tests like PTE may be accepted."
            }
        },
        {
            "@type": "Question",
            "name": "How much can a student earn in France as part-time?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "In France, foreign students are permitted to work part-time up to a maximum of 20 hours a week throughout the academic term. In France, the minimum pay is around €11.65 an hour, and students are likely to earn around €900–1,000 per month."
            }
        },
        {
            "@type": "Question",
            "name": "When should I start applying for scholarships for French universities?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "It is good if you apply for scholarships at least 3 months before your intended program starts. The reason is that most scholarships have a deadline before the start of your program."
            }
        },
        {
            "@type": "Question",
            "name": "Is it hard to get a scholarship to France?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "So, there are multiple types of scholarships. Scholarships that have more benefits are often very competitive. There are more scholarships that may not cover huge expenses, but at least they will give you some sort of ease."
            }
        },
        {
            "@type": "Question",
            "name": "What are the eligibility criteria for scholarships in France?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Eligibility criteria vary by scholarship, but some common factors are your academic performance, community service experience, work experience, and financial needs."
            }
        },
        {
            "@type": "Question",
            "name": "What documents are required for scholarship applications?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Some commonly required documents are academic transcripts, admission letters, SOP, recommendation letters, language test scores, proof of financial need (for need-based scholarships), and a valid passport."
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
            <FranceScholarships />
        </div>
    )
}


