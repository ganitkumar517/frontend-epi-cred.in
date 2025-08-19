import React from 'react'
import CostOfStudy from '@/components/(country)/new-zealand/cost-of-study/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Cost of Study in New Zealand in 2025 for Indian Students",
    description:
        "Cost of Study in New Zealand. Learn everything about costs related to tuition, visa requirements, living, and scholarships available for Indian students",
    openGraph: {
        title: "Cost of Study in New Zealand in 2025 for Indian Students",
        description:
            "Cost of Study in New Zealand. Learn everything about costs related to tuition, visa requirements, living, and scholarships available for Indian students",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-study-New-Zealand",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-study-in-new-zealand",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Why Study in New Zealand?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `To begin with, let’s quickly understand why you should study in New Zealand. 

The first reason one should seek more education in New Zealand is that every major university there has been ranked among the top 2% worldwide. This implies that as a student you will have the opportunity to learn from the best and it will equip you for your future employment. 


The Global Peace Index ranks New Zealand as the fourth most peaceful nation in the world. That is only one of the numerous reasons why students from all over the world are picking it as their place of study. New Zealand will offer you a safe and welcoming environment conducive to academic focus and personal well-being. This will help you focus on your studies without constant worries about personal safety. 


New Zealand's students rank 5ᵗʰ globally for creative thinking. This shows how much the country cares about teaching students to think out of the box, solve problems, and come up with new ideas. 


Studying in New Zealand gives a chance to gain knowledge from various backgrounds and cultures and attain knowledge. New Zealand has attracted migrants from many parts of the world including Europe, Asia, Pacific Islands, Middle East and other regions.`
            }
        },
        {
            "@type": "Question",
            "name": "How much average annual tuition fee for Indian student earning a master's degree in New Zealand?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Should you consider a master's degree in New Zealand, the expenditure will run between $ 26,000 and 37,000. Nevertheless, there are also cheaper value options and most of them are public universities."
            }
        },
        {
            "@type": "Question",
            "name": "What about health insurance in New Zealand for students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, health insurance is mandatory. It usually costs NZD 300 to NZD 700 per year. The amount can change depending on the provider and coverage."
            }
        },
        {
            "@type": "Question",
            "name": "Before applying for a visa, do Indian students need to provide proof of funds?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Indeed. When applying for a student visa, you must demonstrate that you have at least NZD 20,000 annually (in addition to tuition fees) to cover living expenses."
            }
        },
        {
            "@type": "Question",
            "name": "Is there a hidden cost that is often ignored by Indian students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "In fact, some frequent disregard costs include course materials, internet setup fees, rental furniture and seasonal clothes for cold climate."
            }
        },
        {
            "@type": "Question",
            "name": "Is studying in New Zealand cheaper than in countries like the US, UK, or Australia?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, we can say that because countries like the US, UK and Australia are quite expensive and can cost way more. New Zealand is a good budget friendly option in terms of fees and living as well."
            }
        },
        {
            "@type": "Question",
            "name": "Is there a scholarship funded by the government that covers full tuition?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, Scholarships such as New Zealand Excellence Awards (NZEA) and Manaaki New Zealand scholarship can cover tuition and sometimes living costs."
            }
        },
        {
            "@type": "Question",
            "name": "How much budget should I make for textbooks and study materials?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Expect to spend from NZD 1,000 to NZD 1500 on books, stationery and other educational supply."
            }
        },
        {
            "@type": "Question",
            "name": "Is it cheap to live in cities like Wellington or small cities?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Living in major cities like Auckland and Wellington is costly. Small cities like Dunedin or Hamilton are suited for more affordability."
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
