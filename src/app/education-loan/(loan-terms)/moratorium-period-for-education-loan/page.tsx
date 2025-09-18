import React from 'react'
import Moratorium from '@/components/loan-terms/moratarium-periods/page'
import { Metadata } from 'next';


export const metadata: Metadata = {
    title: "Moratorium Period for Education Loans: Complete Guide",
    description:
        "A moratorium period in education loans offers a payment holiday period during studies, allowing students to focus on learning before starting repayments.",
    openGraph: {
        title: "Moratorium Period for Education Loans: Complete Guide",
        description:
            "A moratorium period in education loans offers a payment holiday period during studies, allowing students to focus on learning before starting repayments.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/moratorium-period-for-education-loans.svg",
                alt: "Moratorium Period for Education Loans: Complete Guide",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/moratorium-period-for-education-loan",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "What is the Moratorium Period?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The Moratorium Period is a temporary pause, or called a payment holiday by the lender, while you are pursuing the course in an education loan. In simple words, during the study, students do not have to pay the loan EMIs, but interest keeps accumulating. This is the reason a moratorium period is good for students to focus on their studies, and once the studies are completed, they start repaying the loan."
            }
        },
        {
            "@type": "Question",
            "name": "What is the Central Sector Interest Subsidy Scheme (CSIS) & how is it beneficial during the Moratorium period?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "This is quite interesting, if you know this, under the CSIS, students from economically weaker sections are eligible for interest subsidy during the moratorium period for loans taken under the Indian Banks Association (IBA) Model Education Loan Scheme. Students from the EWS category can benefit from this scheme."
            }
        },
        {
            "@type": "Question",
            "name": "What exactly is the moratorium period?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "It's a \"payment holiday\" during which you don't have to pay your monthly EMIs—typically covering your study duration plus 6–12 months afterward. Interest still accrues, but you can focus on finishing your course and finding a job first."
            }
        },
        {
            "@type": "Question",
            "name": "Do I have to pay anything during the moratorium?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "That depends on your lender. There are two types of moratorium periods:\n\nFull moratorium: No payments at all (interest still builds up)\n\nPartial moratorium: You pay only the simple interest each month, keeping the principal untouched"
            }
        },
        {
            "@type": "Question",
            "name": "How long will my moratorium last?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Public sector banks usually offer your course length + 6 months.\n\nPrivate sector banks & NBFCs often extend it to course length + 12 months."
            }
        },
        {
            "@type": "Question",
            "name": "Will skipping EMIs hurt my credit score?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "No, because EMIs aren't due during the moratorium, it doesn't count as a missed payment and won't affect your credit history."
            }
        },
        {
            "@type": "Question",
            "name": "What happens to all that interest I didn't pay?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Unpaid interest is added to your principal once the moratorium ends, which can make future EMIs a bit higher—unless you choose to pay interest-only installments during the break."
            }
        },
        {
            "@type": "Question",
            "name": "Can I extend my moratorium if I'm still not placed?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Some lenders may grant an extra grace period or let you continue interest-only payments if you genuinely need more time. It's best to check your bank's policy."
            }
        },
        {
            "@type": "Question",
            "name": "Are there any subsidies available?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes—under the Government's Central Sector Interest Subsidy (CSIS), eligible students pay zero interest during the moratorium."
            }
        }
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
            "name": "Moratorium Period for Education Loans"
        }
    ]
};

const page = () => {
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
            <Moratorium />
        </div>
    )
}

export default page
