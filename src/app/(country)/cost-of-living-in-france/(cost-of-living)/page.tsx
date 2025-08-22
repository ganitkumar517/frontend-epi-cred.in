import React from 'react'
import France from '@/components/(country)/france/cost-of-living/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Cost of Living in France for Indian Students in 2025",
    description:
        "Finding the cost of living in France, and let's simplify the process. Here is the cost of living in France for international students. Know everything before moving.",
    openGraph: {
        title: "Cost of Living in France for Indian Students in 2025",
        description:
            "Finding the cost of living in France, and let's simplify the process. Here is the cost of living in France for international students. Know everything before moving.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-living-France",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-living-in-france",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Why Understanding the cost of living in France is Important?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `France is one of the costly nations compared to India. Certain cities are more costly than other cities. The cost of living in France is essential to understand and create your budget to stay away from financial stress.

Let's understand why the cost of living in France is important.

Budget wisely before departure
Avoid unexpected financial stress
Plan if you need a loan or a scholarship
Focus on your studies, not your bank balance`
            }
        },
        {
            "@type": "Question",
            "name": "How EpiCred Helps You Fund Your Living Expenses in France?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `Are you still feeling overwhelmed? Don't worry, EpiCred helps you connect with our financial experts today to understand everything about an education loan and what expenses are covered under the education.

Compare lenders side by side.
Assist with paperwork and approvals.
Help you calculate how much loan you need.
Support from start to finish — till you land in France`
            }
        },
        {
            "@type": "Question",
            "name": "How much does it cost to live in France as an international student?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "On average, you'll need around €800 to €1,200 per month, depending on the city. Paris is more expensive, while smaller towns are generally more affordable."
            }
        },
        {
            "@type": "Question",
            "name": "Is student housing in France affordable?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, student housing provided by CROUS (government-funded residences) is quite budget-friendly, starting from €150 to €400 per month. Private rentals are more expensive."
            }
        },
        {
            "@type": "Question",
            "name": "What is the cheapest city in France for students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Grenoble, Nantes, Lille, and Poitiers are some of the student-friendly and relatively cheaper options compared to Paris or Lyon."
            }
        },
        {
            "@type": "Question",
            "name": "Is health insurance covered in the living costs?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, but it varies. Foreign students have to sign up for French social security, which is free normally, but you might still be required to top this up with a health insurance (mutuelle) that will cost approximately €20–€50/month."
            }
        },
        {
            "@type": "Question",
            "name": "How do I cut back on expenses while studying in France?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `Cook your food, apply for student discounts, share apartments or student dorms, and purchase a transport card. Utilizing free or low-priced cultural activities is of great help.

Particulars\tAverage Monthly Cost (EUR)\tAverage Monthly Cost (INR)
Rental for 1 1-bedroom apartment\t€605 – €768\t₹56,150.66 – ₹71,278.85
Basic Utilities (Electricity, Water, etc.)\t€188.45\t₹17,490.23
Monthly Pass (Transport)\t€62\t₹5,754.28
Telephone, Internet, etc.\t€52.95\t₹4,914.34
Recreation\t€50\t₹4,640.55
Food and Drink\t€145\t₹13,457.60
Monthly Average Spend\t€1,184.9\t₹1,09,971.75`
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
            <France />
        </div>
    )
}

