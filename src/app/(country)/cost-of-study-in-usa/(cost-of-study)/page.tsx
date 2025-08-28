import React from 'react'
import CostOfStudy from '@/components/(country)/usa/cost-of-study/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Understand the Cost of Studying in the USA in 2025",
    description:
        "Discover the complete cost of studying in the USA, including tuition, living expenses, and more. Plan your finances smartly with this detailed guide",
    openGraph: {
        title: "Understand the Cost of Studying in the USA in 2025",
        description:
            "Discover the complete cost of studying in the USA, including tuition, living expenses, and more. Plan your finances smartly with this detailed guide",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "Cost-of-study-USA",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/cost-of-study-in-usa",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Why Study in USA?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `Here are the 5 main reason students study in USA: 

The USA is the hub of top ranked universities like Harvard, MIT, and Stanford. 


The USA degree is highly respected worldwide and students get global exposure after completing the course. 


Diverse range of programs and real world-based quality education. 


The U.S. is known for its advanced research and innovation in science and technology, giving international students the opportunity to work on cutting-edge projects and collaborate with leading experts in their fields. 


Safe and welcoming environment for Indian students to studying in USA.`
            }
        },
        {
            "@type": "Question",
            "name": "Can I get an education loan for the study of US?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `Yes, you can easily get loans. Here is the list of types of loans you will get for your studies. 

Government Loans: Government loans are a good option for students because of a longer repayment period, a lower interest rate, and a moratorium period means during studying, no worry about paying EMI. 

Private Bank Loan: The benefits of private loans are that the private bank company offers quick approval, but at a slightly higher interest rate. 

NBFC Education Loan: Non-banking financial companies help in faster processing with more flexibility in terms of eligibility and customized repayment plans. 

There are a lot of ways to get education loans, it's up to you which is more suitable for you and what benefits you the most for your education loan.`
            }
        },
        {
            "@type": "Question",
            "name": "Doing a Bachelor's worth of money in the USA?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, due to high-quality education, work opportunities, and long-term career benefits."
            }
        },
        {
            "@type": "Question",
            "name": "Can international students get full scholarships?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, many top universities offer full or partial scholarships to international students."
            }
        },
        {
            "@type": "Question",
            "name": "Is it cheaper to study in public universities?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, especially if you choose in-state tuition or community colleges."
            }
        },
        {
            "@type": "Question",
            "name": "What part-time jobs can students do?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "On-campus jobs, research assistant roles, internships (via CPT/OPT)."
            }
        },
        {
            "@type": "Question",
            "name": "How do I apply for financial aid?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Apply through the university’s financial aid form during the admission process."
            }
        },
        {
            "@type": "Question",
            "name": "Are student loans available for international students?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, from private lenders and some government programs (with or without a co-signer)."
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
