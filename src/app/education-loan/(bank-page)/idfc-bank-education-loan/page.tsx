import React from 'react'
import Idfc from '@/components/bank-page/idfc/page'
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "IDFC First Bank Education Loan: Everything you Need to Know  ",
    description:
        "Explore IDFC FIRST Bank student loans—low interest rates, quick approval, and funding for tuition, travel, and more. ",
    openGraph: {
        title: "IDFC First Bank Education Loan: Everything you Need to Know  ",
        description:
            "Explore IDFC FIRST Bank student loans—low interest rates, quick approval, and funding for tuition, travel, and more.  ",
        type: "website",
        images: [
            {
                url: "/bank-logo/idfc.svg",
                alt: "IDFC First Bank Education Loan: Everything you Need to Know",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/bank/idfc-bank-education-loan",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "How to apply for an IDFC First Bank Education Via EpiCred?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `With EpiCred you can sit back and relax while our dedicated teams work to handle the loan application process for you. Structure the best possible loan for you with our financial experts today! We guarantee the best deal for you without any hassle. Make an educated choice and take charge of your finances today.

You can start your application in these three easy steps today:

Step 1: Free Loan Consultation
Connect with our experienced loan advisors who will guide you in selecting the right type of education loan tailored to your needs.

Step 2: Hassle-Free Documentation
We will help sort out your documentation and make sure that you submit the right documents so that your application does not get rejected.

Step 3: Better Loan Terms
We have partenered with Prodigy Finance and we help you access loans with lower interest rates and student-friendly repayment terms.

Step 4: 100% Free Support
Our entire service, from consultation to loan approval, is absolutely free. You focus on your future, we’ll handle the rest.`
            }
        },
        {
            "@type": "Question",
            "name": "What is the interest rate of an IDFC FIRST Bank education loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The interest rate starts from 9.5% per annum and varies based on your profile, course, and university classification. It's a floating rate linked to the repo rate."
            }
        },
        {
            "@type": "Question",
            "name": "How long does it take to get a loan from IDFC FIRST Bank?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Loan approval usually takes a few hours to a few working days, depending on documentation and profile. The process is quick and mostly online."
            }
        },
        {
            "@type": "Question",
            "name": "Is the loan disbursed in the borrower’s account or the institution’s account?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "IDFC FIRST Bank usually disburses the loan directly to the educational institution, but living expenses and other components can be sent to your account."
            }
        },
        {
            "@type": "Question",
            "name": "Does IDFC FIRST Bank offer education loans without collateral?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, you can get a collateral-free loan of up to ₹75 lakhs, based on your academic profile and the institution. This is ideal for students joining top-tier universities."
            }
        },
        {
            "@type": "Question",
            "name": "Can I prepay my IDFC FIRST Bank Education loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, you can prepay your education loan anytime without any extra charges. It’s a great way to save on interest in the long run."
            }
        },
        {
            "@type": "Question",
            "name": "What benefit do students get from choosing IDFC FIRST Bank for their education loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Students benefit from fast processing, 100% financing, customized repayment, and a focus on academic merit over co-applicant income. Plus, there's doorstep service and tax savings under Section 80E."
            }
        },
        {
            "@type": "Question",
            "name": "What is the maximum amount of loan I can get from IDFC FIRST Bank?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "You can get up to ₹1.5 crore, especially for secured loans covering tuition, living, travel, and other study-related expenses."
            }
        },
        {
            "@type": "Question",
            "name": "Do I require a co-applicant for my student loan at IDFC FIRST Bank?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, a co-applicant is mandatory, typically a parent or guardian. Their income and credit profile are part of the evaluation process."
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
            <Idfc />
        </div>
    )
}

