import React from 'react'
import Ireland from '@/components/(country)/ireland/cost-of-living/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Cost of Living in Ireland for International Students",
    description:
        "Planning to study in Ireland? Discover the cost of living for Indian students—from rent to travel and health insurance. Get practical tips, budget insights, etc.",
    openGraph: {
        title: "Cost of Living in Ireland for International Students",
        description:
            "Planning to study in Ireland? Discover the cost of living for Indian students—from rent to travel and health insurance. Get practical tips, budget insights, etc.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-living-Ireland",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-living-in-ireland",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Why Understanding the cost of living in Ireland is Important?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `The cost of living in Ireland can help you figure out how to manage your money better. Like students prefer public transport in Ireland, because it is reliable and well-connected, so you don’t necessarily need to buy your own vehicle. But if you still prefer having one, you can go for an eco-friendly option like a bicycle, which is cheaper and easier to maintain.

The same goes for accommodation. Choosing off-campus or on-campus makes a slight difference to your budget, even if the location plays an important role in deciding the cost of living. Planning your finances with all this in mind helps you avoid stress later. Understanding these things early so, you can plan better and choose what fits your budget and lifestyle.

Key reasons why it matters:

Helps you plan a realistic budget
Avoids surprise expenses and financial stress
Guides you in choosing affordable accommodation and lifestyle
Assists in finding the right scholarships or financial aid
Makes settling in Ireland easier and more comfortable`
            }
        },
        {
            "@type": "Question",
            "name": "Can Education Loans Cover Living Expenses too?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `Most education loans abroad can cover the living expenses of the students till the moratorium period. The expenses include accommodation, food, travel, health insurance, books, and personal expenses. Banks (Public / Private) and NBFCs offer comprehensive coverage with competitive interest rates. Here is the list of expenses generally covered by the education loan,    

Here is the list of expenses covered by education loans:  

Tuition fees

Living expenses

Travel expenses

Books, gadgets, and other academic costs`
            }
        },
        {
            "@type": "Question",
            "name": "How EpiCred Helps You Fund Your Living Expenses in Ireland",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `Are you still feeling overwhelmed? Don't worry, EpiCred helps you connect with our financial experts today to understand everything about an education loan and what expenses are covered under the education.

Compare lenders side by side.
Assist with paperwork and approvals.
Help you calculate how much loan you need.
Support from start to finish — till you land in Ireland`
            }
        },
        {
            "@type": "Question",
            "name": "Is Ireland more expensive than other EU countries?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "It can be slightly higher, especially in Dublin, but the quality of education and safety make it worthwhile."
            }
        },
        {
            "@type": "Question",
            "name": "What are the tips to manage the cost of living in Ireland?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `Here are some tips to manage the cost of living in Ireland, you can follow:
Plan monthly budget and spend according to the budget.
Buy second-hand furniture and winter clothes
Use student ID for local discounts
Share housing to split rent and utility bills.
Track expenses using free budgeting apps.`
            }
        },
        {
            "@type": "Question",
            "name": "What if I don’t have funds for the entire cost of living?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "You can apply for an education loan that includes both tuition and living expenses."
            }
        },
        {
            "@type": "Question",
            "name": "Do I need to pay the full year’s rent upfront?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Not usually. Most landlords ask for 1-2 months’ security deposit."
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
            "name": "Can education loans cover the visa and travel costs too?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, most lenders include visa fees, flights, and insurance in the overall loan amount."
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
            <Ireland />
        </div>
    )
}



