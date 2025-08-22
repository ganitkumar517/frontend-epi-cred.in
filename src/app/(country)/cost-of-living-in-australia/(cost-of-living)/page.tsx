import React from 'react'
import Australia from '@/components/(country)/australia/cost-of-living/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Cost of Living in Australia for Indian Students",
    description:
        "Planning to study in Australia? Let's real-world breakdown of living expenses—covering rent, food, travel, and more, so you can budget smart and avoid surprises",
    openGraph: {
        title: "Cost of Living in Australia for Indian Students",
        description:
            "Planning to study in Australia? Let's real-world breakdown of living expenses—covering rent, food, travel, and more, so you can budget smart and avoid surprises",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-living-Australia",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-living-in-usa",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Why Understanding the cost of living in Australia is Important?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "To know the cost of living in Australia, first understand the basic essential need and then estimate the cost. \n\nUnderstanding living costs helps you:\n\nPlan instead of scrambling every month\nAvoid calling home for emergency assistance.\nFocus more on your studies, less on your wallet.\nFeel secure, knowing what's coming."
            }
        },
        {
            "@type": "Question",
            "name": "What factors affect the Cost of living in Australia?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The Cost of living in Australia varies from one location from big cities to small suburban cities. Here is the list to check the cost of living from place to place. \n\nAustralian City\tCost of Living/Month (AUD)\tCost of Living/Month (INR)\nCanberra\tAUD 4,310\t₹2,44,593\nSydney\tAUD 3,982\t₹2,25,979\nMelbourne\tAUD 3,778\t₹2,14,402\nPerth\tAUD 3,774\t₹2,14,175\nBrisbane\tAUD 3,726\t₹2,11,451\nHobart\tAUD 3,614\t₹2,05,095\nAdelaide\tAUD 3,502\t₹1,98,739\nDarwin\tAUD 3,486\t₹1,97,831"
            }
        },
        {
            "@type": "Question",
            "name": "Can Education Loans Help with Living Costs?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, absolutely. Many Indian banks and financial companies allow you to include living expenses in your education loan, along with tuition fees. \n\nThis means you can cover:\n\nRent\nGroceries\nHealth Insurance\nTravel\nEven emergencies"
            }
        },
        {
            "@type": "Question",
            "name": "How EpiCred Helps You Fund Your Living Expenses in Australia?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Are you still feeling overwhelmed? Don't worry, EpiCred helps you connect with our financial experts today to understand everything about an education loan and what expenses are covered under the education. \n\nCompare lenders side by side.\nAssist with paperwork and approvals.\nHelp you calculate how much loan you need.\nSupport from start to finish — till you land in Australia"
            }
        },
        {
            "@type": "Question",
            "name": "What are the tips to manage the cost of living in Australia?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Here are some tips to manage the cost of living in Australia:\nMake your own budget plan every month.\nCook at home to minimize your spending in restaurants and cafes.\nUse student discount offers to buy stationery and other utility items.\nSave money for overspending activities like entertainment, using your vehicle, etc."
            }
        },
        {
            "@type": "Question",
            "name": "Can I get an education loan for higher education in Australia?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, education loans are easily available for higher education. Here is the list of lenders and check out EpiCred to ease the Education loan process and get expert guidance."
            }
        },
        {
            "@type": "Question",
            "name": "Is health insurance mandatory for international students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, OSHC is mandatory for all international students."
            }
        },
        {
            "@type": "Question",
            "name": "Can I use my education loan for non-tuition costs?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, if structured correctly, loans can include living expenses."
            }
        },
        {
            "@type": "Question",
            "name": "Which location is good for students in terms of less rent, etc?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Adelaide, Brisbane, and Perth are generally more affordable than Sydney and Melbourne. \nExpense Category\tApprox. Monthly Cost (AUD)\tApprox. Monthly Cost (INR)\nHousing & Utilities\tAUD 1,200 – 2,000\t₹67,200 – ₹1,12,000\nPublic Transport\tAUD 150 – 200\t₹8,400 – ₹11,200\nPrivate Transport\tAUD 2,600/month (annual avg.)\t₹1,45,600\nFood & Groceries\tAUD 300 – 600\t₹16,800 – ₹33,600\nClothing & Shoes\tAUD 150 – 250\t₹8,400 – ₹14,000\nEntertainment\tAUD 100 – 200\t₹5,600 – ₹11,200\nPersonal Care & Hygiene\tAUD 60 – 100\t₹3,360 – ₹5,600\nHealth Insurance (OSHC)\tAUD 45 – 60\t₹2,520 – ₹3,360\nMiscellaneous\tAUD 100 – 200\t₹5,600 – ₹11,200"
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
            <Australia />
        </div>
    )
}
