import React from 'react'
import InterestRates from '@/components/loan-terms/interest-Rates/page'
import { Metadata } from 'next';


export const metadata: Metadata = {
    title: "Education Loan Interest Rates for India and Abroad",
    description:
        "Education loan interest rates for 2025 explained. Find information on secured and unsecured loans, and top lenders offering student loans in India and abroad.",
    openGraph: {
        title: "Education Loan Interest Rates for India and Abroad",
        description:
            "Education loan interest rates for 2025 explained. Find information on secured and unsecured loans, and top lenders offering student loans in India and abroad.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/education-loan-interest-rates.svg",
                alt: "Education Loan Interest Rates for India and Abroad",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/education-loan-interest-rates",
    },
};
const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "What Are Education Loan Interest Rates?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "An education loan interest rate is the cost you pay to borrow money for your studies. It is usually expressed as a percentage of the loan amount per annum. These rates vary based on whether you’re studying in India or abroad, the lender you choose, your profile, and more."
            }
        },
        {
            "@type": "Question",
            "name": "Are interest rates higher for loans to study abroad?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, education loans for studying abroad often come with slightly higher interest rates than domestic loans, especially if unsecured. However, rates also depend on your academic profile and co-applicant's financials."
            }
        },
        {
            "@type": "Question",
            "name": "Which bank is best for a student loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "There are many lenders, and all have different schemes and terms. The best one depends on your needs. SBI education loans, Bank of Baroda Education Loans and IDFC First Bank education loans are some of the popular options in India."
            }
        },
        {
            "@type": "Question",
            "name": "Do NBFCs charge higher interest rates than banks?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "NBFCs may offer quicker processing and flexible eligibility but generally charge slightly higher interest rates compared to public or private sector banks. However, they’re often a good option for non-traditional profiles."
            }
        },
        {
            "@type": "Question",
            "name": "What if I’m not eligible for a bank loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "If a bank rejects your education loan application due to reasons like income, credit history or university concerns, the best option is NBFCS. NBFCs will charge slightly higher interest rates but they are more flexible in terms of eligibility."
            }
        },
        {
            "@type": "Question",
            "name": "Are there any hidden charges apart from the interest rate?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Apart from the interest rate, you may be charged processing fees, insurance premiums, or forex markup (for abroad loans). We keep full transparency and help you avoid unnecessary hidden costs."
            }
        },
        {
            "@type": "Question",
            "name": "Can I get a 30 lakh education loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Actually, one can take an education loan of ₹30 lakh, particularly for abroad studies. While some institutions might have a lower limit for domestic education, generally between ₹10 to ₹15 lakh, the loans for further studies abroad can be as high as ₹30 lakh."
            }
        },
        {
            "@type": "Question",
            "name": "Is SBI good for education loans?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "In fact, the State Bank of India (SBI) is a very trusted and popular choice for education loans in India, especially for students studying abroad. The bank offers competitive interest rates, generous repayment terms, and up to ₹1.5 crore financing under its SBI Global Ed-Vantage Scheme."
            }
        },
        {
            "@type": "Question",
            "name": "When to repay an education loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The repayment of study loans typically begins after a moratorium period, typically the duration of the course and another 6 months to 1 year. In this moratorium period, the amount borrowed does not have to be repaid, although interest might be charged, subject to the lender's policies. Repayment thereafter is made through Equated Monthly Installments (EMIs)."
            }
        },
    ]
}


const breadcrumbSchemaData = {
    "@context": "https://schema.org/",
    "@type": "BreadcrumbList",
    "itemListElement": [
        {
            "@type": "ListItem",
            "position": 1,
            "name": "Epicred - Fund your Education Dream",
            "item": "https://epicred.in/"
        },
        {
            "@type": "ListItem",
            "position": 2,
            "name": "Education Loans – Secure the Best Study Loan for India and Abroad",
            "item": "https://epicred.in/education-loan"
        },
        {
            "@type": "ListItem",
            "position": 3,
            "name": "Education Loan Interest Rates"
        }
    ]
};


const page = () => {
    return (
        <div>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(breadcrumbSchemaData),
                }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(faqSchemaData),
                }}
            />
            <InterestRates />
        </div>
    )
}

export default page
