import React from 'react'
import Uk from '@/components/destination-page/uk/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "UK Education Loan: Everything You Should Know ",
    description:
        "Find the best education loans to study in the UK. Learn about eligibility, interest rates, and how to apply easily.",
    openGraph: {
        title: "UK Education Loan: Everything You Should Know",
        description:
            "Find the best education loans to study in the UK. Learn about eligibility, interest rates, and how to apply easily.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "UK Education Loan",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/abroad-education-loan/uk-education-loan",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Why Choose UK for Higher Education?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Are you feeling confused about whether to move abroad to the UK? The United Kingdom offers international students a chance at world-class education. Student migration to the UK reached an all-time high in 2022, as more than 484,000 visas were issued. Do you want a chance to explore prestigious universities in the UK filled with diverse students?  \n\nIndia sends one of the highest numbers of international students to the UK for higher studies. India sent the most students to the UK in 2021/22, around 126,600 entrants. Moving to the UK might just be the golden opportunity you need to unlock a successful career. However, the cost of moving abroad can be a significant concern for you. With the right financial support from EpiCred you can make your dreams a reality!"
            }
        },
        {
            "@type": "Question",
            "name": "What factors determine student loan eligibility UK?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "While different lenders have unique eligibility criteria, some common ones are age, citizenship, admission letter, and income stability. It is always advised to go through the lender’s website to figure out the eligibility criteria."
            }
        },
        {
            "@type": "Question",
            "name": "Can I get an education loan for the UK from India?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes! You can get a secured or an unsecured education loan for the UK with competitive interest rates and flexible terms from India from various public or private banks, NFBCs and international institutions."
            }
        },
        {
            "@type": "Question",
            "name": "Is it worth moving to the UK from India?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes! The UK offers diverse academic and job opportunities to international students.You can benefit greatly from the esteemed colleges and networking opportunities."
            }
        },
        {
            "@type": "Question",
            "name": "How much education loan can I get for the UK?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "You can get funding of up to 1.5 CR with a secured education loan from public or private banks at a low interest rate."
            }
        },
        {
            "@type": "Question",
            "name": "What is the maximum amount that I can get from a loan with collateral for UK?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The maximum amount you can get for an education loan to the UK is 1.5 cr from public sector banks like SBI and UBI. The loan amount may vary depending on your collateral."
            }
        },
        {
            "@type": "Question",
            "name": "What are the repayment criteria for education loans to study in UK?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "According to the type of loan you have opted for, repayment policies can differ. With a secured loan you do not need to pay anything during the moratorium period."
            }
        },
        {
            "@type": "Question",
            "name": "Can I get a 100% education loan to the UK?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, you can! It is possible to get a 100% education loan to the UK which covers all your required expenses."
            }
        },
        {
            "@type": "Question",
            "name": "Can I get an education loan without collateral for UK?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes Applicants can get an unsecured education loan that does not require them to provide any security or collateral to the lenders."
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
            <Uk />
        </div>
    )
}