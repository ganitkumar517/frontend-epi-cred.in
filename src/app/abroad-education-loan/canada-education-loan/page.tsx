import React from 'react'
import Canada from '@/components/destination-page/canada/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Canada Education Loan: Eligibility and Documents Required  ",
    description:
        "Planning to study in Canada? Know about education loan eligibility, documents required, and the easy application process for Indian students.",
    openGraph: {
        title: "Canada Education Loan: Eligibility and Documents Required  ",
        description:
            "Planning to study in Canada? Know about education loan eligibility, documents required, and the easy application process for Indian students. ",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Canada Education Loan",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/abroad-education-loan/canada-education-loan",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Why Study In Canada?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Canada is a popular destination for international students, and even Indian students keep this country as one of their top choices. This is because Canada has high academic standards, and you get more research opportunities there. Even in 2025, 11 Canadian universities ranked among the top 200 universities globally in the QS World University Rankings.  \n\nThe second most popular reason to study in Canada is that the Canadian economy is growing rapidly. Particularly, sectors like technology, healthcare, and engineering have seen phenomenal growth. As of August 2024, India continues to be the leading source of international students in Canada, with 427,000 Indian students enrolled in Canadian educational institutions."
            }
        },
        {
            "@type": "Question",
            "name": "How much money will I need to study in Canada?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "To study in Canada, you will have to consider many expenses. If you include tuition fees, living expenses, and other expenses, you will have to spend around 4200000 lakh in a year."
            }
        },
        {
            "@type": "Question",
            "name": "Who can be eligible for an education loan in Canada?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Some common eligibility criteria to get a loan for studying in Canada are that you need to be an Indian citizen and your age should be at least 18 years. In addition to that, you should have an offer letter from a recognized university or college."
            }
        },
        {
            "@type": "Question",
            "name": "Can I apply for an education loan without collateral?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, of course, you can apply for education loan, even if you have no collateral to provide. Many NBFCs and banks provide it, and if you are facing any difficulty in finding collateral free loan at a reasonable interest rate, ask EpiCred for help."
            }
        },
        {
            "@type": "Question",
            "name": "Which bank is best for education loans for Canada from India?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "See, there are a lot of banks that will fund your studies. The most popular are SBI, HDFC and Axis bank. They all offer education loans according to your needs."
            }
        },
        {
            "@type": "Question",
            "name": "How much loan amount can I get to study in Canada?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "This completely depends on your profile and the university you are going to. If you have a good academic background with exceptional work experience, you can get a loan of around 2 Cr."
            }
        },
        {
            "@type": "Question",
            "name": "How long does it take to get an education loan approved?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "If you are applying for a collateral loan from banks, it will take time to get approved because they do extensive documentation checks. On the other hand, if we talk about NBFCs, they take lesser time, around 6 to 7 days. They are more flexible as well."
            }
        },
        {
            "@type": "Question",
            "name": "What is the repayment period for an education loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "This depends upon the form where you have taken your loan. If you take it from a bank, they usually will give you around 15 years to repay it. On the other hand, NBFCS usually gives 12 to 13 years. So, before taking a loan make sure that you read all the terms carefully."
            }
        },
        {
            "@type": "Question",
            "name": "Can I get a loan if I have a low CIBIL score?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, but it will be difficult to get. If you have enough assets to give as collateral, in that case, it will be easy. Even some NBFCs will give you a loan without a CIBIL score, but you will need to have a strong academic background."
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
            <Canada />
        </div>
    )
}