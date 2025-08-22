import React from 'react'
import Australia from '@/components/destination-page/australia/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Australia Education Loan: Eligibility and Documents Required  ",
    description:
        "Planning to study in Australia? Know about education loan eligibility, documents required, and the easy application process for Indian students.",
    openGraph: {
        title: "Australia Education Loan: Eligibility and Documents Required  ",
        description:
            "Planning to study in Australia? Know about education loan eligibility, documents required, and the easy application process for Indian students. ",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Australia Education Loan",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/abroad-education-loan/australia-education-loan",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Why Choose Australia for Higher Studies?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Australia has become a popular destination for international students due to its great economy, work benefits for recent graduates, and great culture. In the last year, there has been a 15% increment in the enrolment of international students in universities in Australia. The number of international students studying in Australia totalled 853,045 for the January-December 2024 period.  \n\nIndia has the second-largest population of international students in Australia, an approximate number of 1,22,391. Pursuing your dreams in Australia might unlock academic and career success for you. You can choose from 43 universities- 37 public universities, and 6 private universities in Australia for higher studies."
            }
        },
        {
            "@type": "Question",
            "name": "Can I get a 100% study loan to Australia?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes! You can get a 100% education loan to Australia depending your financial status. Connect with our financial experts at EpiCred to learn more."
            }
        },
        {
            "@type": "Question",
            "name": "When do I have to repay my education loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Most lenders do not require any payment during the moratorium period (duration of the course + grace period of 6 months up to 1 year). You should definitely check repayment policies of the bank before applying for an education loan."
            }
        },
        {
            "@type": "Question",
            "name": "What is the maximum amount for which I can get an education loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "You can get an education loan of up to 1.5cr with private and public sector banks like Axis bank and SBI depending on your collateral."
            }
        },
        {
            "@type": "Question",
            "name": "Can I get an education loan for Australia without any collateral?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes! Students can apply for an unsecured loan which does not require any collateral with private or public sector banks, NBFCs and international lenders. These loans are usually sanctioned at a higher interest rate."
            }
        },
        {
            "@type": "Question",
            "name": "Should I move to Australia for higher studies?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Australia offers great work benefits and diverse culture which has made it a hotspot among international students. You can benefit greatly by pursuing your higher education from Australia."
            }
        },
        {
            "@type": "Question",
            "name": "Is education in Australia cheap?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "It depends on your course and whether or not you are enrolled in a public university or private university. Tuition fees can range anywhere between"
            }
        },
        {
            "@type": "Question",
            "name": "What factors determine the eligibility of Student loans Australia?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Depending upon the lender the eligibility criteria of students applying for education loan to Australia vary. Some common ones are Indian citizenship and a minimum age of 18 years."
            }
        },
        {
            "@type": "Question",
            "name": "What are some famous banks offering educational loans for Australia?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Depending on the type of loan -secured or unsecured you can choose from various banks for study loan to Australia. Some famous banks are SBI, Axis Bank and ICICI Bank which provide education loan for students."
            }
        },
        {
            "@type": "Question",
            "name": "What is the interest rate of a study loan for Australia?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Interest rate depends on the type of loan you apply for and the total cost of your course fees in Australia. It can range anywhere between 9% to 12%."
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
            <Australia />
        </div>
    )
}