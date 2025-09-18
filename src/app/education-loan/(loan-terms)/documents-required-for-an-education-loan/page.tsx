import React from 'react'
import Documents from '@/components/loan-terms/documents-required/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "What Documents Are Required for an Education Loan",
    description:
        "Planning to apply for an education loan? Here’s a list of documents required for an education loan from academic records and ID proof to fees and income details.",
    openGraph: {
        title: "What Documents Are Required for an Education Loan",
        description:
            "Planning to apply for an education loan? Here’s a list of documents required for an education loan from academic records and ID proof to fees and income details.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "What Documents Are Required for an Education Loan",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/documents-required-for-an-education-loan",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Can I apply for an education loan before getting my admission confirmed?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, some banks offer pre-admission approval if you've cleared your entrance exams or have a provisional offer. But the money won't be disbursed until your admission is officially confirmed."
            }
        },
        {
            "@type": "Question",
            "name": "Is collateral always needed?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "No, not always. For loans under ₹7.5 lakhs, many banks won't ask for any collateral. But once you go beyond that amount, they usually expect some kind of security, like property documents or a third-party guarantor."
            }
        },
        {
            "@type": "Question",
            "name": "I don't have a PAN card. Can I still apply?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "A PAN card is one of the key documents lenders ask for. If you don't have a PAN card, you can easily apply online."
            }
        },
        {
            "@type": "Question",
            "name": "How long does it take to get the loan approved?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "It depends on the bank and how complete your paperwork is. Some get it done in 3–5 working days, others might take a week or two. Just make sure your documents are in order that speeds things up a lot."
            }
        },
        {
            "@type": "Question",
            "name": "What are the financial documents required for the educational loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Financial documents for the education loan are given below: For Salaried Individuals: Latest salary slips (typically last 2-3 months), Form 16 for the past 2 years, Bank statements for the last 6 months, For Self-Employed Individuals: Income Tax Returns (ITR) for the past 2-3 years, Audited balance sheets and profit & loss accounts, Business proof (e.g., registration certificates), Co-Applicant/Guarantor Documents: KYC documents are similar to the applicant, Financial documents as per their employment status, Consent letter to act as co-applicant or guarantor"
            }
        },
    ]
}

const breadcrumbSchemaData = {
    "@context": "https://schema.org/",
    "@type": "BreadcrumbList",
    "itemListElement": [
        {
            "@type": "ListItem",
            "position": 1,
            "name": "Epicred - Fund your Education Dream",
            "item": "https://epicred.in/"
        },
        {
            "@type": "ListItem",
            "position": 2,
            "name": "Education Loans – Secure the Best Study Loan for India and Abroad",
            "item": "https://epicred.in/education-loan"
        },
        {
            "@type": "ListItem",
            "position": 3,
            "name": "Documents Required for an Education Loan"
        }
    ]
};

export default function page() {
    return (
        <div>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(breadcrumbSchemaData),
                }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(faqSchemaData),
                }}
            />
            <Documents />
        </div>
    )
}
