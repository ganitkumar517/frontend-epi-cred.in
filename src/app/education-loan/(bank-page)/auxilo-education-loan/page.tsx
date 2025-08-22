import React from 'react'
import Auxilo from '@/components/bank-page/auxilo/page'
import type { Metadata } from "next";


export const metadata: Metadata = {
    title: "Auxilo Education Loan - Flexible Funding Solutions",
    description:
        "Explore Auxilo's education loan offerings with flexible repayment options. Learn about eligibility criteria, loan features, and steps to apply for financial assistance.",
    openGraph: {
        title: "Auxilo Education Loan - Flexible Funding Solutions",
        description:
            "Explore Auxilo's education loan offerings with flexible repayment options. Learn about eligibility criteria, loan features, and steps to apply for financial assistance",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/bank-logo/yoi8mxxirehskpdt32y7.svg",
                alt: "Auxilo Education Loan - Flexible Funding Solutions",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/bank/auxilo-education-loan",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "How to apply for an Auxilo education loan via EpiCred?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Apply to Auxilo for a costomised education loan at a competitive interest rate today with EpiCred. Our financial experts guarantee a hassle-free experience. We strive to provide you the best deal available and provide you speedy service.\n\nYou can start your application in these three easy steps today :\n\nStep 1: Fill out your personal details\n\nStep 2: Request a free one-on-one consultation with our experts\n\nStep 3: Get a callback in no time."
            }
        },
        {
            "@type": "Question",
            "name": "What is the maximum amount for Auxilo education loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "With an education loan of Auxilo there is no upper ceiling to the loan amount. They offer 100% education cost coverage including pre-admission cost, tuition fees, accommodation costs and many more."
            }
        },
        {
            "@type": "Question",
            "name": "Can I prepay my Auxilo education loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, you can prepay your Auxilo education loan after a duration of 6 months. Students can prepay their loan either partial amount or full and there are no penalties for early loan closure."
            }
        },
        {
            "@type": "Question",
            "name": "Can my legal guardian be my co-applicant?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, your parents or your legal guardian can sign your Auxilo education loan as a co-applicant."
            }
        },
        {
            "@type": "Question",
            "name": "Does Auxilo offer loan before admission?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes offers pre admission loans and students can show proof of funds"
            }
        },
        {
            "@type": "Question",
            "name": "Does Auxilo offer education loans without a loan margin?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, Auxilo finances up to 100% of education costs meaning that you do not need to put up any margin amount to secure a loan. Everything will be covered by Auxilo Finserv."
            }
        },
        {
            "@type": "Question",
            "name": "Is Auxilo recognized by the RBI?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, Auxilo was founded in 2017 and is recognised by the Reserve Bank of India (RBI). It is registered as a non-deposit taking NBFC."
            }
        },
        {
            "@type": "Question",
            "name": "What is Auxilo education loan interest rates?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Auxilo Finserv offers floating interest rate for their student education loan which is dependent on the market conditions. It typically ranges from 10.5% and can go up to 14%, depending on factors like loan amount, repayment tenure, and the applicant's profile."
            }
        },
        {
            "@type": "Question",
            "name": "What is the processing fee for Auxilo Education loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The processing fee of Auxilo Education Loan is 2% of the sanctioned loan amount. Auxilo offers students fast loan approval and disbursement making it the preferred choice of students looking for an education loan."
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
            <Auxilo />
        </div>
    )
}
