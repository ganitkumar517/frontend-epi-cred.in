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

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "What are the eligibility criteria for the CWIT scholarship?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `The eligibility criteria for the CWIT scholarship are as follows: 
→ Indian citizenship and reside in India. 
→ Must hold an English proficiency certificate like IELTS, TOEFL, or equivalent. 
→ Age between 25 and 38. 
→ Must hold an undergraduate degree, diploma, or a professional qualification in a relevant specialization. 
→ Must not have received a CWIT grant within the last five years.`
            }
        },
        {
            "@type": "Question",
            "name": "Can Indian students apply for multiple UK scholarships simultaneously?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, students can apply for multiple scholarships. However, if the scholarships cover similar expenses, you will typically need to accept only one."
            }
        },
        {
            "@type": "Question",
            "name": "What are the eligibility criteria for the Great UK scholarship?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `Check out the eligibility criteria for the GREAT scholarship here: 
→ Indian citizenship. 
→ Must hold an Undergraduate degree. 
→ Meet English language proficiency tests like IELTS, TOEFL, or equivalent`
            }
        },
        {
            "@type": "Question",
            "name": "Are there any specialized criteria for scholarships for Indian students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, certain scholarships are designed for specific fields of study. For example, the British Council Scholarships for Women in STEM focus on science, technology, engineering, and mathematics."
            }
        },
        {
            "@type": "Question",
            "name": "What are the top 5 UK scholarships for Indian students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Scholarship Name \tTop Institutes Covered\tFunding/Amount\tEligibility\tApplication Timeline \tMore Info  \n\nChevening Scholarships\tMost UK universities\tFull tuition, living allowance, travel, and additional grants\tIndian citizenship, UG degree, 2+ years of work experience\tAugust to November (annually)\tchevening.org  \n\nCommonwealth Scholarships\tMany top UK universities\tTuition, airfare, and living expenses\tIndian citizenship, UG with 60%, financial need\tVaries (announced annually)\tcscuk.fcdo.gov.uk  \n\nGREAT Scholarships India\tUniversity of Edinburgh, Manchester, Bath, etc.\t£10,000 toward tuition fees\tIndian citizenship, UG degree, English proficiency\tOpen for 2025–26\tBritish Council  \n\nBritish Council Scholarships for Women in STEM\tLeading STEM universities in the UK\tFull tuition, stipend, visa, travel, and health coverage\tIndian women in STEM, financial need\tAnnual (Check updates)\tWomen in STEM  \n\nCharles Wallace India Trust Scholarships\tCultural and research institutions in the UK\tLiving expenses and accommodation\tIndian citizen, aged 25–38, professional experience in arts or heritage fields\tAnnounced annually\tCWIT Info  \n\nFelix Scholarships\tOxford, Reading, SOAS\tFull tuition, living expenses, and return airfare\tIndian citizen, 1st class UG degree, financially underprivileged\tDepends on university\tfelixscholarship.org"
            }
        },
        {
            "@type": "Question",
            "name": "Is the Chevening scholarship fully funded?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, it covers tuition, living expenses, travel, and other benefits."
            }
        },
        {
            "@type": "Question",
            "name": "What are the top 5 UK universities that come under commonwealth scholarship ?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Here is the list of top 5 UK universities that come under commonwealth Scholarship. \n→ University of Oxford \n→ University of Cambridge \n→ University of Edinburgh \n→ University of Manchester \n→ King’s College London"
            }
        },
        {
            "@type": "Question",
            "name": "These scholarships are only valid for UK universities?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, the Commonwealth scholarship is only valid to UK colleges/ universities with specific programs. You can check out the commonwealth website for more info."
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
            <UKScholarships />
        </div>
    )
}





