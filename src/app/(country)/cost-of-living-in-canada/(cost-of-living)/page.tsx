import React from 'react'
import Canada from '@/components/(country)/canada/cost-of-living/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "All About the Cost of Living in Canada in 2025",
    description:
        "Know everything about the cost of living in Canada for foreign students, including food cost, accommodation, utilities, transportation, and more.",
    openGraph: {
        title: "All About the Cost of Living in Canada in 2025",
        description:
            "Know everything about the cost of living in Canada for foreign students, including food cost, accommodation, utilities, transportation, and more.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-living-Canada",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-living-in-canada",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Why Understanding the cost of living in Canada is Important?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Understanding the cost of living is not only important to understand the expense, but also helps in multiple ways, including: \n\nPrepare a realistic budget plan.\nFind the right place to live and what suits your budget.\nUnderstanding the essential costs helps to avoid running out of money.\nPlan and set savings goals for better budget management.\nReduce unwanted mental stress, so you can confidently and easily manage your cost of living in Canada."
            }
        },
        {
            "@type": "Question",
            "name": "Can Education Loans Cover Living Expenses too?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Generally, the education loan can cover the tuition and cost of living expenses, including flight, medical, and visa expenses. Before applying for the education loan must check the benefits and the comprehensive coverage of the education loan to get a better idea. \n\nHere is the list of expenses generally covered by the education loan, \n\nTuition fees\n\nLiving expenses\n\nAccommodation fees\n\nTravel expenses\n\nStudy Materials"
            }
        },
        {
            "@type": "Question",
            "name": "How EpiCred Helps You Fund Your Living Expenses in Canada?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Are you still feeling overwhelmed? Don't worry, EpiCred helps you connect with our financial experts today to understand everything about an education loan and what expenses are covered under the education. \n\nCompare lenders side by side.\nAssist with paperwork and approvals.\nHelp you calculate how much loan you need.\nSupport from start to finish — till you land in Canada"
            }
        },
        {
            "@type": "Question",
            "name": "What is the cost of transportation per month in Canada?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Transportation: The cost of transportation depends on the student's preference and the location of the university, far from the accommodation. \n\nPublic: Most cities of Canada offer smooth service of public transportation of buses, trains, and subways, so if you choose the public transport, which costs around a monthly pass, CAD 90 – 150. Many Canadian provinces also offer a discount to students while using public transportation. \n\nOwn Vehicle: Students choosing the vehicle, e.g., car, bike, which requires fuel, insurance, parking, and maintenance. Having your vehicle costs you around CAD 300 -600+ per month. If you want to keep your budget expenses low, it is advisable to use public transport."
            }
        },
        {
            "@type": "Question",
            "name": "What are some practical ways to manage living costs in the Canada?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Here are tips to manage the cost of living in Canada effectively:\nYou must choose the budget-friendly cities like Winnipeg, Moncton, Regina, etc, for the affordable cost of living in Canada. The metro cities like Toronto, Vancouver, etc, are more expensive as compared to other places.\nUse used books, stationery, and second-hand furniture if needed, and always check for special student deals and discounts, and save for a surprise financial burden.\nUse public transport and student discount cards.\nShop at local markets and cook meals."
            }
        },
        {
            "@type": "Question",
            "name": "What factors affect the monthly expenses of living in Canada?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The Key factors that affect the monthly expenses of living in Canada are :\nLocation (urban areas are more expensive)\nTypes of accommodation (shared, private, on-campus, etc.)\nPersonal lifestyle and spending habits\nMeal preferences (home-cooked vs. dining out)\nTransportation mode"
            }
        },
        {
            "@type": "Question",
            "name": "How much does food cost per month in Canada?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Food cost\n\nFood is one of the essential factors of the monthly cost of living expenses, the food cost is based on the eating habits of students and their cooking choices. The food cost includes eating out habits, groceries, and essentials of food, and meal plans. \n\nMeal plan: Meal plans in many universities in Canada offer on-campus meal plans included in accommodation.\n\nCook at home: Making your food is not only a good habit, but it also saves you money. It generally requires groceries and preparing meals, and that can be budget-friendly. The cost is around CAD 300-500/month.\n\nEating Out: Regular dining at restaurants can significantly raise your food budget. Eating out is also an unhealthy option for students; it's better to eat from the mess or cook at home."
            }
        },
        {
            "@type": "Question",
            "name": "What is the average monthly rent for students in different cities?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Here is the list of average monthly rent for students in different cities in Canada\n\nCity\tAverage Student Rent (Monthly)(CAD)\nToronto\t800–2500 (₹49,000—₹1,50,000)\nVancouver\t900–1,400 (₹55,000—₹86,000)\nMontreal\t500–900 (₹31,000—₹55,000)\nOttawa\t600–1,000 (₹37,000—₹61,000)\nQuebec City\t500–1200 (₹31,000—₹76,000)"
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
            <Canada />
        </div>
    )
}

