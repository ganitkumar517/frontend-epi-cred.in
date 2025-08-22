import React from 'react'
import GermanyScholarships from '@/components/services/scholarship/(country-scholarships)/germany/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Germany Scholarships for Indian Students",
    description:
        "Get to know about top scholarships for Indian students to study in Germany. Learn about eligibility, deadlines, and funding options for UG, PG, and PhD programs",
    openGraph: {
        title: "Germany Scholarships for Indian Students",
        description:
            "Get to know about top scholarships for Indian students to study in Canada. Learn about eligibility, deadlines, and funding options for UG, PG, and PhD programs",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Germany Scholarship",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/scholarships/germany",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "What are the Top 3 Government scholarship in Germany for international students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Here is the list of top 3 government scholarship in Germany for international students: \n1. DAAD \n2. Deutschland stipendium \n3. Erasmus+"
            }
        },
        {
            "@type": "Question",
            "name": "Do I have to know German to get a scholarship?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Not always. A lot of programs are in English, especially Master’s ones. But some scholarships (like DAAD) or courses might expect you to know German, usually B2 level. It depends on the program requirements. Knowing a bit of German is never a bad idea, though."
            }
        },
        {
            "@type": "Question",
            "name": "Are there any scholarships for undergrad students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, there are not as many postgrads as postgrads, but you still have options. Things like Erasmus+, Deutschland stipendium, and some private ones do cover bachelor's students too."
            }
        },
        {
            "@type": "Question",
            "name": "What are some tips for selecting in German Scholarships?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Here are some useful tips to keep in mind before applying the scholarships in Germany: \n→ Early apply before the deadlines. \n→ Highlight leadership, volunteering, and work experience. \n→ Make your SOPs/ LORs letter personal and goal oriented. \n→ Practice interviews if required."
            }
        },
        {
            "@type": "Question",
            "name": "Are these scholarships hard to get?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Some of them are hard to get, the fully funded ones especially. But if your grades are good, your application is solid, and you’ve got a strong motivation letter, you stand a fair chance. Just don’t leave it to the last minute and try to showcase your skills and potential."
            }
        },
        {
            "@type": "Question",
            "name": "Can I get a scholarship without work experience?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, especially at the undergraduate level. But for master’s and PhD, some scholarships prefer applicants with 2+ years of experience."
            }
        },
        {
            "@type": "Question",
            "name": "Can I work while studying in Germany?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, you can, international students in Germany are allowed to work while studying. You can work 120 full days or 240 half days per year without needing a work permit."
            }
        },
        {
            "@type": "Question",
            "name": "Are scholarships in Germany fully funded or do they only cover tuition?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Some scholarships, like DAAD and Erasmus+, are fully funded, while others may not be fully funded but offer a monthly stipend. For more information, you can visit the official scholarship website."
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
            <GermanyScholarships />
        </div>
    )
}


