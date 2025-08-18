import React from 'react'
import AustraliaScholarships from '@/components/services/scholarship/(country-scholarships)/australia/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Top Scholarships in Australia for International Students",
    description:
        "Explore top scholarships to study in Australia in 2025: Government, private & university specific. Fully funded options covering tuition, travel & living cost.",
    openGraph: {
        title: "Top Scholarships in Australia for International Students  ",
        description:
            "Explore top scholarships to study in Australia in 2025: Government, private & university specific. Fully funded options covering tuition, travel & living cost.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Australia Scholarship",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/scholarships/australia",
    },
};


const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "What are the benefits and eligibility criteria of Australia award scholarship?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `Here are the eligibility criteria and benefits of the Australia Award scholarship by the Australian government.

Eligibility:

→ Must be from an eligible country(India included)
→ Strong academic and leadership background
→ Commitment to return and contribute to the home country after graduation

Benefits:

→ Full tuition fees for the course.
→ Flight airfare and return airfare.
→ Accommodation allowance includes accommodation expenses, textbooks, study material, etc.
→ Living expenses include Overseas Student Health Cover(OSHC) / health insurance and other supplementary academic support.`
            }
        },
        {
            "@type": "Question",
            "name": "Can I get a scholarship without work experience?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, especially at the undergraduate level. But for master’s and PhD, some scholarships (like AAS) prefer applicants with 2+ years of experience."
            }
        },
        {
            "@type": "Question",
            "name": "Can I work while studying in Australia?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, you can. Students are allowed to work up to 48 hours per fortnight during their academic sessions, and full-time during holidays."
            }
        },
        {
            "@type": "Question",
            "name": "Are scholarships available for undergraduate students, too?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, the Destination Australia Scholarship, Macquarie University Early Acceptance, and UNSW scholarships are also for undergraduate international students."
            }
        },
        {
            "@type": "Question",
            "name": "How competitive are these scholarships?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Scholarships, especially fully funded ones, can be quite competitive. But don’t let that discourage you. If you have good grades, a clear sense of purpose, and put effort into your application, like your statement of purpose or essay, you stand a solid chance."
            }
        },
        {
            "@type": "Question",
            "name": "Which top 3 scholarships in Australia is best for international study?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `Here is the list of the top 3 scholarships in Australia for international students.

→ Australia Award Scholarship
→ Destination Australia Scholarship
→ Rotary Peace Fellowship:`
            }
        },
        {
            "@type": "Question",
            "name": "What if I apply for more than one scholarship simultaneously?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Definitely. You can apply for multiple scholarships as long as you meet the eligibility criteria for each. Just make sure to stay on top of deadlines and tailor each application properly. Being organized here really helps."
            }
        },
        {
            "@type": "Question",
            "name": "Can I work and study if I get the scholarship?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, International students on scholarships are generally allowed to work part-time. However, always double-check your specific scholarship and visa rules, as they might have certain conditions or limits."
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
            <AustraliaScholarships />
        </div>
    )
}
