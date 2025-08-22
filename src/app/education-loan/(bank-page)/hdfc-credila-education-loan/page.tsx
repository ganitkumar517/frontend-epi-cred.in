import React from 'react'
import Credila from '@/components/bank-page/credila/page'
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Credila Education Loan - Financing Your Higher Education",
    description:
        "credila education",
    openGraph: {
        title: "Credila Education Loan - Financing Your Higher Education",
        description:
            "credila education",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/bank-logo/xm4xnrsa8hwtmbz46q7d.svg",
                alt: "Credila Education Loan",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/credila-education-loan",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "What Expenses are Covered by Credila Education Loans?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Credila education loan covers most of the expenses incurred for higher studies, whether in India or overseas. Following are the major expenses covered:  \n\nUp to 100% of the tuition fees  \n\nYour living expenses  \n\nLibrary and Laboratory Costs  \n\nMiscellaneous Costs"
            }
        },
        {
            "@type": "Question",
            "name": "How to Calculate EMI for Your Credila Education Loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "When you make arrangements for financing your studies, EpiCred's EMI Calculator is one tool you can't afford to miss. The easy-to-use calculator allows you to compute how much you pay monthly based on the amount borrowed, interest rate, and loan term. By changing these parameters, you can determine a repayment plan that suits you, giving you transparent information and peace of mind as you pursue your tertiary studies."
            }
        },
        {
            "@type": "Question",
            "name": "How to Apply for an Credila Education Loan Via EpiCred?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Now we know that it is a quite complicated process to obtain an education loan. In order to make it smooth and hassle-free, you can contact EpiCred. Our education loan experts will assist you in this regard and will deal with everything right from documentation to disbursal of the loan.  \n\nFree Loan Consultation  \n\nConnect with our experienced loan advisors who will guide you in selecting the right type of education loan tailored to your needs.  \n\nHassle-Free Documentation  \n\nWe will help sort out your documentation and make sure that you submit the right documents so that your application does not get rejected.  \n\nBest Loan Offer  \n\nWe have partenered with Credila and we help you access loans with lower interest rates and student-friendly repayment terms.  \n\n100% Free Support  \n\nOur entire service, from consultation to loan approval, is absolutely free. You focus on your future, we'll handle the rest."
            }
        },
        {
            "@type": "Question",
            "name": "What is the interest rate for Credila education loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The interest rate for Credila education loan starts from 10.25% and it can go upwards. The exact interest rate will depend on multiple factors like the type of loan you are choosing, how much loan you want, what your academic performance is, etc."
            }
        },
        {
            "@type": "Question",
            "name": "Can I get 20 lakhs education loan without collateral from Credila?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, you can get 20 lakhs as an education loan from Credila and that too without collateral. Credila gives collateral free loans up to 45 lakhs. However, you will need to have someone as your co-applicant."
            }
        },
        {
            "@type": "Question",
            "name": "What are the hidden charges of Credila education loan?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Credila does not have any hidden charges and keeps the process transparent. They only charge a processing fee that can be between 1 to 1.25%."
            }
        },
        {
            "@type": "Question",
            "name": "What is Credila Loan Eligibility Criteria?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "To be eligible for Credila education loan, you just need to meet some basic requirements like you should be a citizen of India and your age should be between 18 to 35 years."
            }
        },
        {
            "@type": "Question",
            "name": "Can I pay an Credila loan early?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Credila does not apply any prepayment and/or foreclosure charges on an education loan availed."
            }
        },
        {
            "@type": "Question",
            "name": "How long does Credila take to approve?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Credila loan processing time is 7-14 working days. Through EpiCred, you can get your Credila education loan process done within 5 to 7 working days."
            }
        },
        {
            "@type": "Question",
            "name": "Is Credila approved by RBI?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, Credila is approved by the Reserve Bank of India (RBI) to operate as a Non-Banking Financial Company (NBFC)."
            }
        },
        {
            "@type": "Question",
            "name": "Are Credila and HDFC Credila the same?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "No, \"Credila\" and \"HDFC Credila\" are different but are used because Credila Financial Services Limited was earlier HDFC Credila Financial Services Limited. HDFC Bank has divested its interest in Credila, and now Credila is an independent company, but it still provides education loans."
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
            <Credila />
        </div>
    )
}

