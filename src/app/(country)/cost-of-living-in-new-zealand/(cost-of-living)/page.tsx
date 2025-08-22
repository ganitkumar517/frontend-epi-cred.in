import React from 'react'
import NewZealand from '@/components/(country)/new-zealand/cost-of-living/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Cost of Living in New Zealand for Indian Students in 2025 – Monthly Budget, Expenses & Tips",
    description:
        "Moving to New Zealand for Higher studies? Explore the real cost of living —including housing, food, transport, and hidden expenses. Learn how to budget smartly.",
    openGraph: {
        title: "Cost of Living in New Zealand for Indian Students in 2025 – Monthly Budget, Expenses & Tips",
        description:
            "Moving to New Zealand for Higher studies? Explore the real cost of living —including housing, food, transport, and hidden expenses. Learn how to budget smartly.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-living-New-Zealand",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-living-in-new-zealand",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Why Understanding the cost of living in New Zealand is Important?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "To get a better idea about the budget and address all the factors of the cost of living in New Zealand is important. Planning always helps, and if you are moving to New Zealand for higher studies, then it is recommended to plan all the expenditure and budget analysis the real-time cost and avoid overspending.\n\nUnderstanding the cost of living helps in:\n\nFocus more on studies, not on expenses.\nBetter budget and finance management.\nFeel secure and know the real value of money.\nBetter understanding of financial budget preparation and management.\nFeel confident and prepare for what to do next after the completion of higher education."
            }
        },
        {
            "@type": "Question",
            "name": "Can Education Loans Help with Living Costs?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, absolutely. Many Indian banks and financial companies allow you to include living expenses in your education loan, along with tuition fees.\n\nThis means you can cover:\n\nRent\nGroceries\nTravel\nHealth insurance\nEven emergencies"
            }
        },
        {
            "@type": "Question",
            "name": "How EpiCred Helps You Fund Your Living Expenses in New Zealand",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Are you still feeling overwhelmed? Don't worry, EpiCred helps you connect with our financial experts today to understand everything about an education loan and what expenses are covered under the education.\n\nCompare lenders side by side.\nAssist with paperwork and approvals.\nHelp you calculate how much loan you need.\nSupport from start to finish — till you land in New Zealand\nWe are partnered with multiple lenders."
            }
        },
        {
            "@type": "Question",
            "name": "How much should I budget every month in New Zealand?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Most students spend between NZD 1,300–2,400/month, depending on their city, lifestyle, and housing."
            }
        },
        {
            "@type": "Question",
            "name": "Can I work while studying in New Zealand?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, students can work up to 20 hours/week during the time the semester is in session and full-time during breaks."
            }
        },
        {
            "@type": "Question",
            "name": "Can education loans cover the visa and travel costs too?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, most lenders include visa fees, flights, and insurance in the overall loan amount.."
            }
        },
        {
            "@type": "Question",
            "name": "Which is the best option to minimize expenses, cooking at home or eating out?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Cooking at home is a cheaper option compared to eating out. To minimize the expense, you can make your own food."
            }
        },
        {
            "@type": "Question",
            "name": "How to manage the cost of living in New Zealand?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Plan your budget wisely, don't spend too much, apply for part-time jobs to get more funds for studies, and the cost of living."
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
            <NewZealand />
        </div>
    )
}




