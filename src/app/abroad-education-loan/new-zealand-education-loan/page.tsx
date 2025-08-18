import React from 'react'
import NewZealand from '@/components/destination-page/new-zealand/page'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "New Zealand Education Loan for Indian Students: Everything You Should Know  ",
    description:
        "New Zealand Education Loan. Learn everything about education loans for Indian students. ",
    openGraph: {
        title: "New Zealand Education Loan for Indian Students: Everything You Should Know ",
        description:
            "New Zealand Education Loan. Learn everything about education loans for Indian students. ",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/what-documents-are-required-for-an-education-loan.svg",
                alt: "newzealand Education Loan",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/abroad-education-loan/new-zealand-education-loan",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "Why Should You Study in New Zealand?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "New Zealand is a good destination for higher studies because its strong education system will make sure that you get not only theoretical knowledge but also practical experience. There are eight state-funded universities that are ranked in the top 3% worldwide. Learning in these universities means that you will get more than enough research facilities.  \n\nYou will also have the chance to work post your graduation, which will give you some experience in a global market, and the skills you will gain here will help you throughout your career."
            }
        },
        {
            "@type": "Question",
            "name": "Who is eligible for a study loan to study in New Zealand?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "An individual who is at least 18 years old and has got an offer letter from a recognized university in New Zealand will be eligible to apply for an education loan to study in New Zealand."
            }
        },
        {
            "@type": "Question",
            "name": "Can I get a 100% loan to study in New Zealand?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes! It is possible to get a 100% loan to study in New Zealand. But for this, you should have a strong academic background, and if you have good work experience, that will add more value. Apart from these factors, what assets you are providing as collateral also matters."
            }
        },
        {
            "@type": "Question",
            "name": "How much Indian money is required to study in New Zealand?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The money you need to study in New Zealand depends on the level of program you are going for. For a 3-year PhD, it will cost at least 45 lakh Indian rupees, and for postgraduate, it will be a minimum of 30 lakh. For an undergraduate and an MBA, it will be a minimum of 30 lakh and 25 lakh, respectively."
            }
        },
        {
            "@type": "Question",
            "name": "Should I take an international student loan in New Zealand or from my home country?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "It is good if you take the loan from your home country only. There is an option to take an education loan in the country you want to study, but the interest rates will be very high for international students."
            }
        },
        {
            "@type": "Question",
            "name": "How much loan can I get to study in New Zealand?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The amount you get depends on the lender and your profile. Generally, there are high chances of getting a big amount from NBFCs and public sector banks, but your profile should be really good."
            }
        },
        {
            "@type": "Question",
            "name": "What should I provide as collateral for my loan to study in New Zealand?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "It could be FD, property, or any other big asset that has good value in monetary terms."
            }
        },
        {
            "@type": "Question",
            "name": "What is the repayment period for an education loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The usual repayment period to repay your education loan remains between 10 and 15 years."
            }
        },
        {
            "@type": "Question",
            "name": "Are there tax benefits on education loans for New Zealand?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, under Section 80E of the Income Tax Act, the interest paid on your education loan is eligible for tax deduction for up to 8 years."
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
            <NewZealand />
        </div>
    )
}