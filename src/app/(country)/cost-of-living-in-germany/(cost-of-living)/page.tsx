import React from 'react'
import Germany from '@/components/(country)/germany/cost-of-living/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Cost of Living in Germany for Indian Students in 2025",
    description:
        "Finding the cost of living in Germany, and let's simplify the process. Here is the cost of living in Germany for international students. Know everything before moving.",
    openGraph: {
        title: "Cost of Living in Germany for Indian Students in 2025",
        description:
            "Finding the cost of living in Germany, and let's simplify the process. Here is the cost of living in Germany for international students. Know everything before moving.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-living-Germany",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-living-in-germany",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Why Understanding the cost of living in Germany is Important ?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Every student's lifestyle is different, but understanding these costs early can help you make smart choices once you're there. Germany offers incredible value for education, but don't forget to look beyond tuition. Knowing your potential monthly expenses gives you a clear picture—and if needed, an education loan can also cover your living costs, not just tuition fees."
            }
        },
        {
            "@type": "Question",
            "name": "Can Education Loans Cover Living Expenses too?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Most education loans can cover the living expenses too, including accommodation, food, travel, health insurance, books, and personal costs. Banks (Public / Private) and NBFCs offer comprehensive coverage with competitive interest rates. Here is the list of expenses generally covered by the education loan,  \n\nTuition fees  \n\nLiving expenses  \n\nAccommodation fees  \n\nTravel expenses  \n\nStudy Materials"
            }
        },
        {
            "@type": "Question",
            "name": "How EpiCred Helps You Fund Your Living Expenses in Germany",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Are you still feeling overwhelmed? Don't worry, EpiCred helps you connect with our financial experts today to understand everything about an education loan and what expenses are covered under the education.  \n\nCompare lenders side by side. \nAssist with paperwork and approvals. \nHelp you calculate how much loan you need. \nSupport from start to finish — till you land in Germany"
            }
        },
        {
            "@type": "Question",
            "name": "What’s the minimum monthly expense for a student in Germany?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Around €850, if you stay in student housing and cook at home."
            }
        },
        {
            "@type": "Question",
            "name": "Do education loans cover rent and groceries?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes! most loans include living expenses under the total sanctioned amount."
            }
        },
        {
            "@type": "Question",
            "name": "Is Munich more expensive than Berlin?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes! Munich is among the most expensive German cities for students."
            }
        },
        {
            "@type": "Question",
            "name": "What is a blocked account, and can I fund it through a loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "It’s mandatory financial proof (~€11,208/year) and Yes, many lenders provide for this in the loan."
            }
        },
        {
            "@type": "Question",
            "name": "What is the best transportation option for students in Germany?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The university semester ticket is the best and most affordable option—it offers unlimited public transport and is often included in student fees."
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


