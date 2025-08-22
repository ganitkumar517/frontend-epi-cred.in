import React from 'react'
import France from '@/components/destination-page/france/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Education Loan for France: Everything You Should Know  ",
    description:
        "Education loan for France made easy! Learn about eligibility, required documents, lender options, and step-by-step application process for Indian students ",
    openGraph: {
        title: "Education Loan for France: Everything You Should Know ",
        description:
            "Education loan for France made easy! Learn about eligibility, required documents, lender options, and step-by-step application process for Indian students  ",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "France Education Loan",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/abroad-education-loan/france-education-loan",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Why Choose France for Higher Education?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The popularity of France is growing as an education destination among international students from all around the world. As of last year, a total number of 10,000 Indian students had enrolled in France. French authorities are welcoming more and are targeting 30,000 Indian students by 2027.\n\nInternational students have access to world-class universities and institutions and get global recognition once they graduate. A comparatively lower tuition and living expenses attract students from all around the world. The innumerable opportunities in France might just change your life!"
            }
        },
        {
            "@type": "Question",
            "name": "Is education cheap in France?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Comparatively yes! Public Universities in France has subsidized schemes for students pursuing higher education."
            }
        },
        {
            "@type": "Question",
            "name": "What bank would give an education loan to France?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "There are many public sector banks like SBI, UBI and Private sector Banks like ICICI and Axis bank which give out education loan to France to international students. Research well before choosing a lender."
            }
        },
        {
            "@type": "Question",
            "name": "Do I have to repay my loan while studying?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Most lenders do not require any payment during the moratorium period (the duration of the course plus grace period of 6 months to a year after you graduate). Make sure to check your lenders repayment policies as they may differ."
            }
        },
        {
            "@type": "Question",
            "name": "What is the maximum amount of education loan to France?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The maximum amount of education loan students can get is 1.5cr from public sector banks like SBI or UBI. For loans of such high amounts banks usually require a collateral."
            }
        },
        {
            "@type": "Question",
            "name": "Who is the guarantee of student loan to France?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Applicants need to provide a co-signer or guarantee for an education loan to France. Usually, parents or guardians are co-signers of the loan."
            }
        },
        {
            "@type": "Question",
            "name": "Which bank is best for students to get an education loan to France?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Students have the option to choose from numerous options in the market. Some famous choices for international students to get an education loan to France is SBI, UBI, Axis Bank, ICICI and Bank of Baroda. Research well before choosing one."
            }
        },
        {
            "@type": "Question",
            "name": "Can I get a 100% education loan to France?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes! Both public and private sector banks offer 100% education loan coverage depending on your financial status and collateral provided."
            }
        },
        {
            "@type": "Question",
            "name": "What is the interest rate of education loan to France?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Depending on the type of loan -secured or unsecured you can choose from various banks for study loan to Australia. Some famous banks are SBI, Axis Bank and ICICI Bank which provide education loan for students."
            }
        },
        {
            "@type": "Question",
            "name": "What is the interest rate of education loan to France?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Interest rate for education loan may vary greatly between a secured vs unsecured loan depending on the lender. It can range anywhere between 8.55% to 14% per annum."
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
            <France />
        </div>
    )
}