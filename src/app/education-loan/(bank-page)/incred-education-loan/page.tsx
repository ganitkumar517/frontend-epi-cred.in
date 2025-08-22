import React from 'react'
import Incred from '@/components/bank-page/incred/page'
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "InCred Education Loan - Empowering Student Dreams",
  description:
    "Learn about InCred education loans designed to support students aiming for quality education. Find details on loan amounts, repayment terms, and how to apply.",
  openGraph: {
    title: "InCred Education Loan - Empowering Student Dreams",
    description:
      "Learn about InCred education loans designed to support students aiming for quality education. Find details on loan amounts, repayment terms, and how to apply.",
    type: "website",
    images: [
      {
        url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/bank-logo/yoi8mxxirehskpdt32y7.svg",
        alt: "InCred Education Loan - Empowering Student Dreams",
      },
    ],
  },
  alternates: {
    canonical: "https://epicred.in/bank/incred-education-loan",
  },
};

const faqSchemaData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What Expenses Are Covered by InCred Education Loans?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It is always very important to understand what the expenses are covered in your education loan for studies abroad. Before applying, you should calculate how much amount you can invest yourself and how much you will need as a loan. Here is the list of expenses that are covered in an education loan provided by InCred Finance:   \n\nYour living expenses  \n\nYour health insurance  \n\nYour tuition fees  \n\nVisa-related expenses  \n\nTravel expenses  \n\nBooks and study material expenses"
      }
    },
    {
      "@type": "Question",
      "name": "How to Calculate EMI for Your InCred Education Loan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "There are two ways to calculate your EMI on your education loan. Either you calculate it through online loan EMI tool or use manual formula. We do have an EMI calculator to calculate your education loan so you can check it out. Here is the manual formula: \n\nWhat the letters mean: \nP= Loan amount(how much you borrow) \nR= Monthly interest rate (Yearly interest rate ÷ 12 ÷ 100) \nN= Number of months (Loan tenure in months) \n\nNow, follow these steps:  \nLet's say: \nYou borrow ₹10,00,000 \nInterest rate is 12% per year \nYou want to repay in 10 years (120 months) \n\nStep 1: Convert interest rate to monthly \n12% per year → \n12 ÷ 12 = 1% per month \nThen, convert to decimal: 1 ÷ 100 = 0.01 \nSo, R = 0.01 \n\nStep 2: Convert loan term to months \n10 years × 12 = 120 months \nSo, N = 120 \n\nStep 3: Plug values into formula \nEMI = [10,00,000 × 0.01 × (1 + 0.01)120] / [(1 + 0.01)120 − 1] \n\nEMI: ₹14,347 per month \n\nNotes: \n\nThis is just an estimate. \n\nFinal EMI depends on your actual loan terms (like moratorium period, fees, etc.) \n\nYou can also use our EMI calculator to save time."
      }
    },
    {
      "@type": "Question",
      "name": "How to Apply for an InCred Education Loan Via EpiCred?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Now, we understand that getting an education loan is quite a complex process. In order to make this process smooth and hustle free, you can contact EpiCred. Our education loan experts will help you in this process and will take care of everything from documentation to loan disbursal. You just need to wait for the money to be transferred to your bank account."
      }
    },
    {
      "@type": "Question",
      "name": "What is the interest rate of an InCred education loan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The interest rates can change depending on your profile. But normally these rates start from 10.75%."
      }
    },
    {
      "@type": "Question",
      "name": "How long does it take to get a loan from InCred Finance?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It will normally take around one week and if you apply through EpiCred, you can get your loan approved in minimum time as we are partnered with InCred."
      }
    },
    {
      "@type": "Question",
      "name": "Is the loan disbursed in the borrower’s account or the institution’s account?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Loan will be disbursed directly to the borrower’s account. But it is possible that you will get the amount in installments as when needed."
      }
    },
    {
      "@type": "Question",
      "name": "Does InCred offer education loans without collateral?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, InCred does provide a collateral-free loan as they are very flexible and understand the needs of the students."
      }
    },
    {
      "@type": "Question",
      "name": "Can I prepay my InCred Education loan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, it is possible to prepay your InCred education loan and the good thing is that you won’t be charged anything for it."
      }
    },
    {
      "@type": "Question",
      "name": "What do students benefit from choosing InCred for their education loan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "InCred gives you tailored education loan options even if you do not meet some set criteria, they will provide you with a custom loan option to suit your needs."
      }
    },
    {
      "@type": "Question",
      "name": "What is the maximum amount of loan I can get from InCred?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If you are going to a high ranked university, you can get up to 2cr for your education loan form InCred."
      }
    },
    {
      "@type": "Question",
      "name": "Is InCred recognised by the RBI?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, InCred Financial Services Limited is registered with the Reserve Bank of India (RBI) as a Non-Banking Financial Company (NBFC). They hold a valid Certificate of Registration issued by the RBI."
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
      <Incred />
    </div>
  )
}

