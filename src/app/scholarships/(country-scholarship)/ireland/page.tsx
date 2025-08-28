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

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Is studying in Ireland worth it?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, it is. Ireland is becoming a popular destination to study among international students because of its high-quality education and growing work opportunities."
            }
        },
        {
            "@type": "Question",
            "name": "Which are the top 5 universities to study in Ireland?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The top 5 universities in Ireland are: → University College Dublin\n→ University of Galway\n→ Trinity College Dublin\n→ University of Limerick\n→ University College Cork"
            }
        },
        {
            "@type": "Question",
            "name": "Can I get a full scholarship in Ireland?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, you can get a full scholarship in Ireland. But these scholarships are very competitive, and you will need to have an excellent academic background."
            }
        },
        {
            "@type": "Question",
            "name": "Who qualifies for free college in Ireland?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "In Ireland, undergraduate degrees are free for citizens of Ireland, EU/EEA countries, and Switzerland. If you do not belong to these nations, you will have to pay fees."
            }
        },
        {
            "@type": "Question",
            "name": "Is it expensive to study in Ireland?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Attending as an international student in Ireland is a valuable experience that requires planning and budgeting. The tuition fees for bachelor's and master's degrees can be quite different, varying from €10,000 to €55,000 annually, depending on the program and academy."
            }
        },
        {
            "@type": "Question",
            "name": "Is IELTS required for Ireland?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "IELTS is generally required if you apply to study in Ireland, as it is an English-speaking country. You can also give other alternative exams to prove your fluency in the English language."
            }
        },
        {
            "@type": "Question",
            "name": "How much can a student earn while working part-time in Ireland?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "In Ireland, a student can work part-time for €10 to €30 per hour, depending on the nature of the job and the location. The national minimum wage for anyone above the age of 20 is €13.50 an hour. Students can typically work between 20 hours a week when the universities are open and 40 hours a week when the universities are closed."
            }
        },
        {
            "@type": "Question",
            "name": "Is Ireland tax-friendly for students and professionals?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Ireland has become known as a low-tax haven for multinationals. Although it's not as pro-business as some locations, the low 12.5% tax rate has attracted giants like Apple and Google. Internal Revenue Service."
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
            <IrelandScholarships />
        </div>
    )
}



