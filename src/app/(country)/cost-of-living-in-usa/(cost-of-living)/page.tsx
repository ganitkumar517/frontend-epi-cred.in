import React from 'react'
import USA from '@/components/(country)/usa/cost-of-living/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Study in US- Get fees & cost of living detailed Now.",
    description:
        "Studying abroad with high academic opportunities, but worrying about the cost of studying, here you will get to know about everything related to top US university courses and fees.",
    openGraph: {
        title: "Study in US- Get fees & cost of living detailed Now.",
        description:
            "Studying abroad with high academic opportunities, but worrying about the cost of studying, here you will get to know about everything related to top US university courses and fees.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-living-USA",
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
            "name": "Why Understanding the cost of living in USA is Important?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The USA is one of the developed countries in the world, renowned for its strong economy and diverse culture. It is also known for its quality education and top preferences among international students. When we are planning to study in the USA, it's important to understand the cost of living for international students. Let's understand the factors affecting the cost of living like Location, lifestyle, type of accommodation, transportation, personal expense etc. In this article we will find out the cost of living in the USA and get to know about the factors, pro & cons of living in USA, and tips you should do and avoid these mistakes to make your cost-of-living budget friendly."
            }
        },
        {
            "@type": "Question",
            "name": "What is F-1 Visa?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "F-1 visa is a non-immigrant visa for students issued by USA government. The visa is for students who wish to pursue academic studies in the USA."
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
            "name": "How EpiCred Helps You Fund Your Living Expenses in USA",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Are you still feeling overwhelmed? Don't worry, EpiCred helps you connect with our financial experts today to understand everything about an education loan and what expenses are covered under the education.  \n\nCompare lenders side by side. \n\nAssist with paperwork and approvals. \n\nHelp you calculate how much loan you need. \n\nSupport from start to finish — till you land in Australia"
            }
        },
        {
            "@type": "Question",
            "name": "What are the top 5 Health insurance plans for international students in the USA?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Here are the top 5 Health insurance plans for international students in the USA: \nPatriot Exchange Program \nExchangeGuard \nStudent Health Advantages \nStudent Secure \nNavigator Student"
            }
        },
        {
            "@type": "Question",
            "name": "Which is the cheapest accommodation for international students in the USA?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "On-campus vs. off-campus housing: \n\nOn-campus accommodation is where the college offers a hostel or dormitory to students. Sometimes the on-campus is near the college, or sometimes it's far away from the college. \n\nOff-Campus Accommodation is generally a PG, home, or apartment, depending on the student's preference. In the USA, apartments and other home-stay leases are generally for 12 months plus security, so it's quite an expensive investment compared to on-campus."
            }
        },
        {
            "@type": "Question",
            "name": "Which U.S. cities are more affordable for students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Some student-friendly and relatively affordable cities \n\nHere is the comparison list of the cost of living \n\nCity\tAverage Monthly cost of Living (USD)\tIn Rupees \n\nBIG CITIES \n\nNew York\tUSD 3,300\t2,82,039 INR \nCalifornia\tUSD 4,000\t3,41,952 INR \nBoston\tUSD 3,316\t2,83,478 INR \nSan Francisco\tUSD 4,000\t3,41,952 INR \n\nTOWNS AND RURAL / SUBURBAN CITIES \n\nAtlanta\tUSD 2,200\t1,88,074 INR \nNew Orleans\tUSD 2,000\t1,70,976 INR \nTexas\tUSD 2,000\t1,70,976 INR \nSeattle\tUSD 2,500\t1,70,976 INR"
            }
        },
        {
            "@type": "Question",
            "name": "What factors affect a student's cost of living in the USA?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Key factors affecting a student's cost of living in the USA are: \n\nLocation (urban areas are more expensive) \nTypes of accommodation (shared, private, on-campus, etc.) \nPersonal lifestyle and spending habits \nMeal preferences (home-cooked vs. dining out) \nTransportation mode"
            }
        },
        {
            "@type": "Question",
            "name": "What is the average cost of accommodation in the USA for international students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "You can refer to the table below for a quick overview of average accommodation costs in the USA: \n\nAccommodation Type\tAverage Cost\tIn Rupees \n\nOn-Campus Stay \nPublic Colleges\tUSD 1,100 per year\t94,000 INR \nPrivate College\tUSD 9,800 per year\t8,37,784 INR \n\nOff-Campus Stay \nShared Apartment\tUSD 450 per month\t38,000 INR \n1 BHK In Rural Areas\tUSD 500 per month\t42,000 INR \n1 BHK In Urban Areas\tUSD 3,500 per month\t2,99,208 INR"
            }
        },
        {
            "@type": "Question",
            "name": "What are some practical ways to manage living costs in the USA?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Here are a few tips to manage living costs in the USA: \n\nLive with roommates to split rent and utilities \nUse public transport and student discount cards \nShop at local markets and cook meals \nBuy a used textbook \nParticipate on campus events that offer free resources"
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
            <USA />
        </div>
    )
}






