import React from 'react'
import Germany from '@/components/destination-page/germany/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Education Loan for Germany: Everything You Should Know  ",
    description:
        "Education loan for Germany made easy! Learn about eligibility, required documents, lender options, and step-by-step application process for Indian students ",
    openGraph: {
        title: "Education Loan for Germany: Everything You Should Know ",
        description:
            "Education loan for Germany made easy! Learn about eligibility, required documents, lender options, and step-by-step application process for Indian students  ",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Germany Education Loan",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/abroad-education-loan/germany-education-loan",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Why Choose Germany for Higher Education?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Feeling confused about whether to move to Germany? Germany has the highest number of Indian students among their international students. There has been a drastic increase of 262% over a span of eight years in the number of Indian students who have moved to Germany. Germany offers numerous benefits, including high-quality education at affordable or even free public universities, and excellent career opportunities in a strong job market."
            }
        },
        {
            "@type": "Question",
            "name": "How much do you need to loan to study in Germany?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The loan amount depends on the course you will pursue in Germany. You can get an education loan of up to 1.5cr from public and private banks for an education loan to Germany."
            }
        },
        {
            "@type": "Question",
            "name": "Are Blocked Accounts required to study in Germany?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes! Blocked Accounts are one of the ways by which you can prove to German authorities that you have enough financial resources to bear your living expenses in Germany."
            }
        },
        {
            "@type": "Question",
            "name": "Can I get an education loan to Germany without collateral?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes! You can get an education loan to Germany without any collateral with an unsecured loan. Some private banks and NBFCs offer unsecured loans to students who can not put up any security or collateral."
            }
        },
        {
            "@type": "Question",
            "name": "Is Germany costly for Indians?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Depends on a variety of factors. Germany has many scholarships, especially for international students and they also offer free courses."
            }
        },
        {
            "@type": "Question",
            "name": "How much proof of funds is required for studying in Germany?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "You need to prove your financial standing to German authorities by depositing a minimum amount of €11,904 in your Blocked Account before you apply for a visa. Even to secure an education loan, you need to disclose your financial resources to lenders."
            }
        },
        {
            "@type": "Question",
            "name": "Can I get a 100% education loan to Germany?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes! It is possible to get a 100% education loan for Germany. You need to check with your lender to see the listed expenses they cover with an education loan."
            }
        },
        {
            "@type": "Question",
            "name": "Is it worth to study in Germany?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Germany is one of the top favorite destinations of Indian international students. Comparatively less tuition fees and vast employment options attract a large number of Indian students every year."
            }
        },
        {
            "@type": "Question",
            "name": "When do I need start repaying my education loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Lenders do not usually require any repayments during the moratorium period (duration of studies + 6 months to 1 Year after graduation). Though you might be required to pay a simple interest rate amount with some lenders. Make sure to check repayment policies before applying for an education loan."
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
            <Germany />
        </div>
    )
}