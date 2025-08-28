import React from 'react'
import CostOfStudy from '@/components/(country)/ireland/cost-of-study/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Cost of Study in Ireland: Complete Breakdown of All Costs",
    description:
        "Find the cost of studying in Ireland and how to budget your studies with a full guide to tuition fees, accommodation prices, and financial aid opportunities",
    openGraph: {
        title: "Cost of Study in Ireland: Complete Breakdown of All Costs",
        description:
            "Find the cost of studying in Ireland and how to budget your studies with a full guide to tuition fees, accommodation prices, and financial aid opportunities",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-study-Ireland",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-study-in-ireland",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Why Study in Ireland?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `To begin with, let’s quickly understand why you should study in Ireland. 

Ireland has some of the best universities in the world. Many of these universities are ranked in the top 3%. The Irish education system focuses on research and development that will give you more practical exposure.
  
Another appealing thing is that you can seek permanent residency after just two years if you begin working there after your degree ends and your role is listed on the Irish government's Critical Skills Occupations List.
  
Ireland is home to prestigious universities like Trinity College Dublin and University College Dublin, which are known globally for academic excellence and research. The education system emphasizes critical thinking, innovation, and practical learning.
  
Ireland is one of the safest places to be. The people are friendly and helpful, making it a great spot for international students to live and study without any worries.`
            }
        },
        {
            "@type": "Question",
            "name": "What is the average tuition fee for international students in Ireland?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Tuition fees for international students typically range from €9,000 to €25,000 per year, depending on the course and university. Programs like medicine and business tend to be on the higher end."
            }
        },
        {
            "@type": "Question",
            "name": "Is Dublin more expensive than other Irish cities for students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, Dublin is generally the most expensive city in Ireland in terms of rent and overall living costs. Cities like Limerick, Cork, and Galway tend to be more affordable."
            }
        },
        {
            "@type": "Question",
            "name": "Are there any free or low-cost universities in Ireland for international students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "While public universities offer relatively affordable fees compared to countries like the US or UK, there are no tuition-free universities for non-EU students. However, scholarships can significantly reduce costs."
            }
        },
        {
            "@type": "Question",
            "name": "What is the Stamp 2 visa and how does it help with managing expenses?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The Stamp 2 visa allows international students to work up to 20 hours per week during term and 40 hours during holidays, helping them earn extra money to support their living costs."
            }
        },
        {
            "@type": "Question",
            "name": "Do international students in Ireland have to pay income tax on part-time jobs?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, students must pay income tax through the PAYE (Pay As You Earn) system. However, since most student earnings are low, they often stay within the lower tax bracket of 20%."
            }
        },
        {
            "@type": "Question",
            "name": "Are there scholarships available for Indian students studying in Ireland?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, Indian students can apply for scholarships like the Government of Ireland International Education Scholarship, the Irish Research Council Scholarship, and specific university-funded awards."
            }
        },
        {
            "@type": "Question",
            "name": "Is health insurance mandatory for international students in Ireland?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, international students are required to have private health insurance while studying in Ireland. Annual plans generally cost between €150 and €600, depending on the coverage."
            }
        },
        {
            "@type": "Question",
            "name": "What are some ways students can reduce daily living expenses in Ireland?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "If you're a student in Ireland looking to cut down on daily living costs, there are plenty of smart strategies you can try. Cooking your own meals is a great way to save, and don’t forget to take advantage of student discounts when using public transport. Sharing a place with friends can also help lower rent, while shopping at budget-friendly supermarkets can keep your grocery bills in check. Plus, make the most of your university's free facilities, like libraries and gyms, to save even more."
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
            <CostOfStudy />
        </div>
    )
}
