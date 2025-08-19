import React from 'react'
import Avanse from '@/components/bank-page/avanse/page'
import { Metadata } from "next";


export const metadata: Metadata = {
    title: "Avanse Education Loan - Financing Your Higher Education",
    description:
        "Discover Avanse education loans tailored for students pursuing higher education in India and abroad. Check eligibility, interest rates, and application steps.",
    openGraph: {
        title: "Avanse Education Loan - Financing Your Higher Education",
        description:
            "Discover Avanse education loans tailored for students pursuing higher education in India and abroad. Check eligibility, interest rates, and application steps.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/bank-logo/xm4xnrsa8hwtmbz46q7d.svg",
                alt: "Avanse Education Loan",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/avanse-education-loan",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "How to apply for an Avanse education loan via EpiCred?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "If you are looking for an education loan via Avanse you can apply online through EpiCred for a hassle-free experience.   \n\nFollow these three easy steps today to secure your academic future with an abroad education loan with Avanse: \n\nSubmit Quick Application \n\nFill out your personal details \n\nOne To One Consultant \n\nRequest a free one-on-one consultation with our financial experts \n\nExpert Support \n\nOur experts will get back to you in time \n\nWith our partnered NBFC, Avanse you can make your academic dream a reality today and take the first step towards a financially secure future!"
            }
        },
        {
            "@type": "Question",
            "name": "What is the interest rate of an Avanse education loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Avanse offers students a competitive floating interest rate ranging anywhere from 10% to 14.55% per annum depending on their creditworthiness and academic record."
            }
        },
        {
            "@type": "Question",
            "name": "How long does it take to get a loan from Avanse?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "If your submitted documents are in order Avanse can approve and sanction your education loan within 72 hours."
            }
        },
        {
            "@type": "Question",
            "name": "Is the loan disbursed in the borrower’s account or the institution’s account?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Education loan by Avanse is disbursed in two methods. The tuition and hostel fees get sent directly to the institute or university as per the agreed-upon schedule of payments. The loan amount for other expenses will get transferred to the co-borrower's account in installments over the duration of the course."
            }
        },
        {
            "@type": "Question",
            "name": "Does Avanse offer education loans without collateral?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, Avanse offers unsecured loans to students without any security or collateral. The loan is given against the borrower’s creditworthiness and future employment opportunities."
            }
        },
        {
            "@type": "Question",
            "name": "Can I prepay my Avanse Education loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes! You can prepay your Avanse Education Loan after 6 months of loan disbursement. Students are advised to check the prepayment policies and charges of Avanse."
            }
        },
        {
            "@type": "Question",
            "name": "How do students benefit from choosing Avanse for their education loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Students can benefit from education loans by Avanse due to the feasible and flexible terms. The fast-tracked application process, easy approval, and disbursement of loan amounts have made Avanse a preferred choice among international students seeking loans."
            }
        },
        {
            "@type": "Question",
            "name": "What is the maximum amount of loan I can get from Avanse?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Avanse has no upper limit for education loans. It covers 100% of the education cost and living expenses of students abroad."
            }
        },
        {
            "@type": "Question",
            "name": "Is Avanse recognised by the RBI?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes! Avanse Finacial Services is a Non-Banking Finacial Company (NBFC) recognised by the Reserve Bank of India. It is registered as a non-deposit-taking NBFC and regulated by the RBI."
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
            <Avanse />
        </div>
    )
}

