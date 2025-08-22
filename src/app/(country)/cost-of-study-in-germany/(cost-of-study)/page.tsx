import React from 'react'
import CostOfStudy from '@/components/(country)/germany/cost-of-study/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Tuition Fees and Living Costs for Studying in Germany",
    description:
        "Understand the full breakdown of the cost of study in Germany, including tuition fees, semester charges, and living expenses, to plan your budget effectively",
    openGraph: {
        title: "Tuition Fees and Living Costs for Studying in Germany",
        description:
            "Understand the full breakdown of the cost of study in Germany, including tuition fees, semester charges, and living expenses, to plan your budget effectively",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-study-Germany",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-study-in-germany",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Why Study in Germany?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `Why is Germany considered a good destination for higher studies? Let’s understand quickly. 

One of the biggest reasons for studying in Germany is that most public universities do not ask for any tuition fees, even for international students. It makes Germany much cheaper than countries such as the United States, Britain, or Australia, where tuition alone can be very expensive. You mainly pay a small semester fee, which often involves public transport and student services.


German universities are known for their strong academic standards and focus on research. Whether you are studying engineering, science, business, or humanities, you will get access to well-structured programs, experienced professors and modern features. Many universities also have strong relations with industry, which helps students achieve real-world experience.


A degree from a German university is respected. This gives you an edge when applying for jobs or further studies, whether in Germany, back in India, or in other countries. Many programs also follow international standards, and a good number are taught in English, which helps non-German speakers.


One of the strongest job markets in Europe is in Germany, especially in areas such as engineering, IT, data science, and management. Many German companies actively hire international graduates. It is a clear way from student visas to work visas and even permanent residence. If you secure the job after graduation, you can apply for a blue card, which can lead to permanent residence in a few years.`
            }
        },
        {
            "@type": "Question",
            "name": "Do I have to pay for public transport as a student in Germany?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Most universities offer a “Semesterticket” included in the semester fee or available separately, which allows unlimited public transport for six months."
            }
        },
        {
            "@type": "Question",
            "name": "Are there tuition fees for master’s programs in Germany?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Consecutive master’s programs following a related bachelor’s degree from Germany are mostly tuition-free. However, non-consecutive master’s programs may charge tuition fees."
            }
        },
        {
            "@type": "Question",
            "name": "Are private universities in Germany expensive?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, private universities generally charge tuition fees that can be as high as €20,000 or more per year."
            }
        },
        {
            "@type": "Question",
            "name": "Can international students work while studying in Germany to cover their costs?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, international students can work up to 140 full days 280 half days per year, or 20 hours per week during the semester."
            }
        },
        {
            "@type": "Question",
            "name": "Should any hidden or unexpected fee be known about students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "In addition to tuition and semester fees, students may require a budget for things like visa application fees, residence permit costs, and administrative fees."
            }
        },
        {
            "@type": "Question",
            "name": "Is it cheaper to study in smaller cities compared to big cities like Berlin or Munich?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, living costs such as rent and food are generally lower in smaller cities than in major metropolitan areas."
            }
        },
        {
            "@type": "Question",
            "name": "How can I reduce the cost of my living while studying in Germany?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Options include sharing housing, buying groceries and cooking at home, using student discounts, and using free university facilities such as libraries and gyms."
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
