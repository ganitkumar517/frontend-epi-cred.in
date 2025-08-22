import React from 'react'
import Icici from '@/components/bank-page/icici/page'
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "ICICI Bank Study Loan - Finance Your Global Education",
    description:
        "Discover ICICI Bank's study loans for aspiring international students. Find out about loan amounts, interest rates, and the application procedure. ",
    openGraph: {
        title: "ICICI Bank Study Loan - Finance Your Global Education",
        description:
            "Discover ICICI Bank's study loans for aspiring international students. Find out about loan amounts, interest rates, and the application procedure.",
        type: "website",
        images: [
            {
                url: "/bank-logo/icici.png",
                alt: "ICICI Bank Study Loan - Finance Your Global Education",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/bank/icici-bank-study-abroad-loan",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "How to apply for an ICICI Education Loan Via EpiCred?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `Now we know that it is a quite complicated process to obtain an education loan. In order to make it smooth and hassle-free, you can contact EpiCred. Our education loan experts will assist you in this regard and will deal with everything right from documentation to disbursal of the loan.

You can start your application in these three easy steps today :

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
            "name": "What is ICICI Bank education loan processing fee?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The processing fee for an ICICI Bank education loan is 2% of the loan amount. This fee is a one-time, non-refundable charge."
            }
        },
        {
            "@type": "Question",
            "name": "How long does it take to get a loan from ICICI?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "You can expect loan approval within 7–10 working days. Ensure all documents are correctly submitted to avoid delays."
            }
        },
        {
            "@type": "Question",
            "name": "Is the loan disbursed in the borrower’s account or the institution’s account?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The education loan is usually disbursed directly to the university/institution. This ensures timely payment of your tuition and other academic fees. Any additional expenses like travel or living costs may be disbursed to your account."
            }
        },
        {
            "@type": "Question",
            "name": "Does ICICI offer education loans without collateral?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, ICICI provides collateral-free loans up to a certain limit. This depends on your academic profile, co-applicant income, and course/institute. Collateral is required for higher amounts or moderate-risk profiles."
            }
        },
        {
            "@type": "Question",
            "name": "Can I prepay my ICICI Education loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, prepayment is allowed anytime during the loan tenure. There are no prepayment charges if you're on a floating interest rate. This can help reduce your overall interest burden."
            }
        },
        {
            "@type": "Question",
            "name": "What do students benefit from choosing ICICI for their education loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "You get quick loan approvals, flexible repayment, and competitive interest rates. ICICI also offers loans for both domestic and international education. Online tracking and digital services make the process student-friendly."
            }
        },
        {
            "@type": "Question",
            "name": "What is the maximum amount of loan I can get from ICICI?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "You can get up to ₹3 crore for overseas education. The final amount depends on your profile, institute, and repayment capacity. Higher amounts usually require collateral."
            }
        },
        {
            "@type": "Question",
            "name": "Will I get any income tax benefit from taking a loan from ICICI Bank?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, you can claim a tax deduction under Section 80E on the interest paid. Only the interest—not the principal—is eligible for this deduction."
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
            <Icici />
        </div>
    )
}