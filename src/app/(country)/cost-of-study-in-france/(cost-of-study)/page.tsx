import React from 'react'
import CostOfStudy from '@/components/(country)/france/cost-of-study/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "What is the Real Cost of Study in France",
    description:
        "Explore the cost of study in France. Learn about tuition fees at public universities, monthly living expenses, and how Indian students can manage it affordably",
    openGraph: {
        title: "What is the Real Cost of Study in France",
        description:
            "Explore the cost of study in France. Learn about tuition fees at public universities, monthly living expenses, and how Indian students can manage it affordably",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-study-France",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-study-in-france",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Why Study in France?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `First of all, let's understand why France can be a good option for studies abroad. 

France is famous for its prestige in higher education and research. This is the major reason that French universities have been highly ranked in various prestigious international rankings such as QS, Financial Times rankings and Times Higher Education. 


France is also a much more affordable option as the tuition fees here are lower than in some of the Western countries like the US and the UK. You can find many public universities as well where you will have to pay minimal fees. 


One more thing worth mentioning is that the country has a great vibe with multiculturism. When you study here, you will meet people of different nationalities, which will give you global exposure. 


If you want to work after your studies, France is a great choice. Big companies like L’Oréal, Airbus, and LVMH are based there. The best part is that you can stay for up to 2 years after your course to find a job and get work experience. This makes it easier to start your career and grow professionally in an international environment.`
            }
        },
        {
            "@type": "Question",
            "name": "Can I live in France after completing my studies to search for a job?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, after completing their degree in France, a student of non-European Association can apply for a 2-year post-study work visa, which allows them to live and find a job."
            }
        },
        {
            "@type": "Question",
            "name": "How much can I earn by working part -time in France as a student?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "If you work on the minimum wage (around €11.65/hour (gross), approx. €9.22/hour (net)), you can earn about € 300- € 400/month by working 10-12 hours per week."
            }
        },
        {
            "@type": "Question",
            "name": "Is it possible to get accommodation near the university through the college itself?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, many public universities help international students apply for CROUS housing, which is affordable and close to campus."
            }
        },
        {
            "@type": "Question",
            "name": "Can I convert my student visa into a work visa after graduation?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, once you get a full-time job offer that meets some salary and role requirements, you can apply for a temporary residence permit or work visa."
            }
        },
        {
            "@type": "Question",
            "name": "Can Indian students apply for scholarship to study in France?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. Indian students can apply for scholarships such as Eiffel Excellence Scholarship, Charpak Scholarship, and specific French universities or French Embassy in India."
            }
        },
        {
            "@type": "Question",
            "name": "Do Indian degrees qualify me to apply for Master’s programs in France?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, most Indian Bachelor’s degrees are recognized. However, you may need to submit transcripts, recommendation letters, and proof of English/French proficiency depending on the program."
            }
        },
        {
            "@type": "Question",
            "name": "Can I bring my spouse or family on a student visa to France?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Not on a student visa alone. If you’re staying long-term or switch to a work visa later, you can apply for family reunification, but the process may take time and depends on your visa type and income level."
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
            <CostOfStudy />
        </div>
    )
}
