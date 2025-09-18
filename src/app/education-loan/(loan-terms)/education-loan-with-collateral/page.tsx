import React from 'react'
import WithCollateral from '@/components/loan-terms/with-collateral/page'
import { Metadata } from 'next';


export const metadata: Metadata = {
    title: "Education Loans with Collateral to Higher Studies in 2025",
    description:
        "Discover everything you need to know about education loans with collateral for higher studying in 2025. Learn about eligibility, documents required, benefits.",
    openGraph: {
        title: "Education Loans with Collateral to Higher Studies in 2025",
        description:
            "Discover everything you need to know about education loans with collateral for higher studying in 2025. Learn about eligibility, documents required, benefits.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/education-loans-with-collateral.svg",
                alt: "Education Loans with Collateral to Higher Studies in 2025",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/education-loans-with-collateral",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "What is Collateral in an Education Loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Collateral refers to an asset, such as fixed deposits, property, or insurance, that a borrower pledges to a lender as security for an education loan. This helps reduce the lender’s risk, especially for large amounts required for studying abroad. In case of loan default, the lender has the legal right to seize and sell the asset to recover their dues."
            }
        },
        {
            "@type": "Question",
            "name": "How Much Collateral is Required?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `Loan-to-collateral ratios differ by lender:
Bank 	Collateral Value Considered  	Loan Amount  
SBI 	~70% 	 
₹70L for ₹1Cr property  
Bank of Baroda 	~100% 	 
₹1Cr for ₹1Cr property  
Axis Bank 	65%-70% 	 
₹65-70L for ₹1Cr property`
            }
        },
        {
            "@type": "Question",
            "name": "Why Apply Early for education loan with collateral?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Property evaluations and legal checks take time. You'll need time to gather and verify multiple documents. Early approval reduces admission-related stress and funding uncertainty."
            }
        },
        {
            "@type": "Question",
            "name": "What types of assets can be used as collateral?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Residential/commercial property, FDs, insurance policies, and government bonds."
            }
        },
        {
            "@type": "Question",
            "name": "What happens if I default on the loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The lender can sell your collateral to recover the pending dues."
            }
        },
        {
            "@type": "Question",
            "name": "Can NRIs apply for education loans with collateral?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, if they hold an Indian passport. OCIs cannot apply for foreign study loans."
            }
        },
        {
            "@type": "Question",
            "name": "Can I use my relative’s property as collateral?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, third-party collateral is accepted by many lenders."
            }
        },
        {
            "@type": "Question",
            "name": "Are tax benefits available on secured loans?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, under Section 80E for the interest paid on education loans."
            }
        },
        {
            "@type": "Question",
            "name": "What are the pros and cons of education loans with collateral?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `The pros and cons of the education loan with collateral are listed here: 
Pros:  
→ Higher loan amount    
→ Lower interest  
→ Better chances of approval    
Cons:   
→ Risk of asset seizure on non-repayment  
→ Longer processing time  
→ Heavy documentation`
            }
        },
        {
            "@type": "Question",
            "name": "What are the documents required for the education loan with collateral?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `Here is the list of General documents required for the education loan for collateral: General Documents:  
→ Registered sale deed    
→ Approved construction plan  
→ Chain of ownership documents (last 30 years)  
→ Latest property tax receipt    
→ Occupancy proof  
Apart from these, some additional documents may be required depending on the lender. Before applying for an education loan, make sure to read all the terms and conditions carefully and compare different banks or lenders to find the one that offers the best loan option for you.`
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
            "name": "Education Loans with Collateral"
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
            <WithCollateral />
        </div>
    )
}

export default page
