import React from 'react'
import NewZealandScholarships from '@/components/services/scholarship/(country-scholarships)/new-zealand/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Best New Zealand Scholarships for UG and PG Study",
    description:
        "Find the perfect New Zealand scholarship for your undergraduate or postgraduate studies. Fully funded scholarship options are available for Indian students",
    openGraph: {
        title: "Best New Zealand Scholarships for UG and PG Study",
        description:
            "Find the perfect New Zealand scholarship for your undergraduate or postgraduate studies. Fully funded scholarship options are available for Indian students",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "New Zealand Scholarship",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/scholarships/new-zealand",
    },
};


const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Who is eligible to apply for scholarships in New Zealand?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Eligibility depends on the scholarship, but common criteria are that you should have an excellent academic record, involvement in leadership work, financial need, and in some cases, nationality as well."
            }
        },
        {
            "@type": "Question",
            "name": "Do I need to secure admission before applying for a scholarship?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "No, you do not always need to have admission before applying. However, any scholarship offer will usually be conditional on your gaining admission to the relevant university."
            }
        },
        {
            "@type": "Question",
            "name": "Can I apply for more than one scholarship at the same time?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, you can apply for multiple scholarships at once. Some scholarships do have specific terms, like you can’t hold more than one scholarship at once. So, read the regulations before applying."
            }
        },
        {
            "@type": "Question",
            "name": "What documents are required for scholarship applications?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "In general, a candidate is required to provide academic transcripts, letters of recommendation, a statement of purpose, and, in some cases, evidence of extracurricular activities or volunteer service. Each scholarship may have its own documentation requirements."
            }
        },
        {
            "@type": "Question",
            "name": "How competitive are scholarships in New Zealand?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Usually, government-funded scholarships are more competitive than university-specific ones. So, if you want to get a fully funded scholarship, you will need to work really hard on your profile, like community service involvement, academics, and leadership."
            }
        },
        {
            "@type": "Question",
            "name": "What are some well-known scholarships for international students in New Zealand?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Some notable scholarships include the New Zealand Commonwealth Scholarships, and various university-specific awards such as the University of Auckland International Student Scholarships."
            }
        },
        {
            "@type": "Question",
            "name": "How do I apply for the Manaaki New Zealand Scholarship?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "You will first be required to complete an online eligibility test on the scholarship official website. If found eligible, you register for an account, submit your online application before the deadline, and might be asked to sit for a psychometric test and interview if shortlisted."
            }
        },
        {
            "@type": "Question",
            "name": "Can I apply for scholarships if I am already enrolled in a New Zealand institution?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "There are indeed some scholarships that are available to current students, but others are only for new applicants. Always check the eligibility requirements for each scholarship."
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
            <NewZealandScholarships />
        </div>
    )
}




