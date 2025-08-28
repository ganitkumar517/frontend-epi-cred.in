import React from 'react'
import CostOfStudy from '@/components/(country)/uk/cost-of-study/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Understand the Cost of Studying in the UK in 2025",
    description:
        "Discover the complete cost of studying in the UK, including tuition, living expenses, and more. Plan your finances smartly with this detailed guide",
    openGraph: {
        title: "Understand the Cost of Studying in the UK in 2025",
        description:
            "Discover the complete cost of studying in the UK, including tuition, living expenses, and more. Plan your finances smartly with this detailed guide",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-study-UK",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-study-in-uk",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Why Study in UK?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `Here are the main reasons that attract more students to the UK: 

The UK is home to prestigious universities such as Oxford, Cambridge, Imperial College London, and University College London, all of which consistently rank among the world’s best. 


The UK is a major English-speaking country, which means you will get to polish your English-speaking skills. Plus, you will get to polish your English-speaking skills. 


Most undergraduate degrees take just 3 years and postgraduate courses 1 year. This can help save both time and money. 


The UK’s teaching style is practical and encourages independent thinking, helping students build real-world skills.`
            }
        },
        {
            "@type": "Question",
            "name": "Which is the cheapest province in the UK for students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "If you want to live in a place in the UK where prices are not very high, Durham could be a good option."
            }
        },
        {
            "@type": "Question",
            "name": "Is it cheaper to live on-campus or off-campus?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Off-campus shared accommodations are generally cheaper than on-campus residences."
            }
        },
        {
            "@type": "Question",
            "name": "Can part-time work fully cover my tuition and living expenses?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "No, part-time work can help with living costs, but not the full tuition, additional funding is usually needed."
            }
        },
        {
            "@type": "Question",
            "name": "Are food costs high in the UK?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "It depends on eating habits. Cooking at home is cheaper; eating out often can get expensive."
            }
        },
        {
            "@type": "Question",
            "name": "Can I study in the UK with 10 lakhs?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "It is possible, but you will need to be super cautious. There are some universities that have low fees, but other than that, you will need to take care of living expenses as well. So, wise planning can help you study in the UK with just 10 lakhs."
            }
        },
        {
            "@type": "Question",
            "name": "Is the UK costly for Indian students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Well, the UK is indeed an expensive country. It can cost you a lot if you don’t have a well-structured plan to manage your finances."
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
