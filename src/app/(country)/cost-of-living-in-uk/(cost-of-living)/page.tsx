import React from 'react'
import UK from '@/components/(country)/uk/cost-of-living/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Cost of Living in the UK: Comprehensive Guide for 2025",
    description:
        "The real cost of living in the UK for international students. Breakdown of monthly expenses like rent, food, transport, health insurance, and hidden costs.",
    openGraph: {
        title: "Cost of Living in the UK: Comprehensive Guide for 2025",
        description:
            "The real cost of living in the UK for international students. Breakdown of monthly expenses like rent, food, transport, health insurance, and hidden costs.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-living-UK",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-living-in-uk",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Why Understanding the cost of living in UK is Important?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Let's understand why planning the cost of living is important. Before shifting to the UK, the importance of budget planning and key points related to the cost-of-living Understanding the cost of living helps in budget planning and financial management.\n\nPrepare a realistic budget plan.\nFinding the right place to live and which thing suits your budget.\nUnderstanding the essential costs helps to avoid running out of money.\nPlanning and savings goals for better budget management.\nReduce unwanted mental stress, and you can confidently and easily manage your cost of living in UK."
            }
        },
        {
            "@type": "Question",
            "name": "Can Education Loans Cover Living Expenses in the UK?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Most students think student loan covers only the tuition fees of the university/college, but most education loans cover the tuition fees, accommodation, food, travel fare, etc.\n\nHere is the list of expenses included in the education loan:\n\nAccommodation\n\nFood\n\nTravel\n\nHealth insurance\n\nStudy Materials and Stationery"
            }
        },
        {
            "@type": "Question",
            "name": "How EpiCred Helps You Fund Your Living Expenses in Australia",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Are you still feeling overwhelmed? Don't worry, EpiCred helps you connect with our financial experts today to understand everything about an education loan and what expenses are covered under the education.\n\nCompare lenders side by side.\nAssist with paperwork and approvals.\nHelp you calculate how much loan you need.\nSupport from start to finish — till you land in Australia"
            }
        },
        {
            "@type": "Question",
            "name": "What are some practical ways to manage living costs in the UK?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Here are tips to manage the cost of living in UK effectively:\nYou must choose budget-friendly cities for the affordable cost of living in the UK. Metro cities are more expensive compared to other cities.\nUse used books, stationery, and second-hand furniture if needed, and always check for special student deals and discounts, and save for a surprise financial burden.\nUse public transport and student discount cards.\nShop at local markets and cook meals."
            }
        },
        {
            "@type": "Question",
            "name": "Is health insurance mandatory for international students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, through the NHS Surcharge (£470/year) during your visa application."
            }
        },
        {
            "@type": "Question",
            "name": "Can education loans cover accommodation and food?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, many Indian lenders cover living expenses in addition to tuition fees."
            }
        },
        {
            "@type": "Question",
            "name": "What is the transport option available for international students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The Transportation options for international students in UK are:\nPublic transport is generally cheaper and more affordable.\nOwn vehicle, either car or bike, is an option but may increase the cost of living due to fuel, maintenance, insurance, etc."
            }
        },
        {
            "@type": "Question",
            "name": "What are the hidden costs students often forget?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Flight tickets, winter clothing, NHS surcharge, and initial setup (utensils, bedding)."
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
            <UK />
        </div>
    )
}





