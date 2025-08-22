import React from 'react'
import CostOfStudy from '@/components/(country)/canada/cost-of-study/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "What is The Cost of Studying in Canada in 2025?",
    description:
        "Discover the complete cost of studying in Canada that includes tuition, living expenses, and more. Plan your finances smartly with this detailed guide.",
    openGraph: {
        title: "What is The Cost of Studying in Canada in 2025?",
        description:
            "Discover the complete cost of studying in Canada that includes tuition, living expenses, and more. Plan your finances smartly with this detailed guide.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-study-Canada",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-study-in-canada",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Why Study in Canada?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `Here are some compelling reasons that attract more students to Canada: 

Canadian universities are engaged in research at rates that are among the world's highest. Canada's research-intensive environment is above the G7 average for impact across all of the following disciplines: clinical medicine, biology, information and communication technologies, agriculture and more. 


Canada is ranked 11th in the global peace index, and this is also a big reason because students want to go to study in a country where they can feel safe and rely on someone in case they need any help. 


If we talk about its academic system, some Canadian universities also rank in the list of top universities in the world. 


Canada's Post-Graduation Work Permit Program (PGWPP) and clear pathways to Permanent Residency make it an attractive option for long-term settlement.`
            }
        },
        {
            "@type": "Question",
            "name": "Which is the cheapest province in Canada for students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Manitoba, Newfoundland & Labrador, and Nova Scotia offer relatively low tuition and living costs."
            }
        },
        {
            "@type": "Question",
            "name": "Do I need to show proof of funds?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. You must show you can cover tuition + CAD 10,000 (GIC) for one year of living expenses."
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
            "name": "What is the average internet cost for students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Around CAD 50–CAD 80 per month, depending on the provider and city."
            }
        },
        {
            "@type": "Question",
            "name": "Can I bring my family while studying in Canada?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, you can apply for spouse/dependent visas, but this increases the financial requirements."
            }
        },
        {
            "@type": "Question",
            "name": "Can I work more than 20 hours a week as a student?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "As of 2024, Canada temporarily allows over 20 hours/week during the academic session but check current regulations."
            }
        },
        {
            "@type": "Question",
            "name": "Are food costs high in Canada?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "It depends on your eating habits. Cooking at home is cheaper; eating out often can be expensive."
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
