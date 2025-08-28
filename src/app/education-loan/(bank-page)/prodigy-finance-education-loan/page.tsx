import React from 'react'
import Prodigy from '@/components/bank-page/prodigy/page'
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prodigy Finance Education Loan - International Student Loans",
  description:
    "Learn about Prodigy Finance education loans tailored for international students. Understand the benefits, eligibility, and how to apply for funding without collateral.",
  openGraph: {
    title: "Prodigy Finance Education Loan - International Student Loans",
    description:
      "Learn about Prodigy Finance education loans tailored for international students. Understand the benefits, eligibility, and how to apply for funding without collateral.",
    type: "website",
    images: [
      {
        url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/bank-logo/epqu5pelmvivkuyz495h.svg",
        alt: "Prodigy Finance Education Loan - International Student Loans",
      },
    ],
  },
  alternates: {
    canonical: "https://epicred.in/bank/prodigy-finance-education-loan",
  },
};

const faqSchemaData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What Expenses Are Covered by Prodigy Finance Education Loans?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Prodigy Finance study loans cover most of the expense of studying abroad, like 100% of the cost of attendance as determined by your university. The loan can be used for specifically: \n\nCo-signer Loans (For Indian Residents) \n\nTuition Fees \n\nLiving Expenses \n\nStudy Materials"
      }
    },
    {
      "@type": "Question",
      "name": "How Do You Calculate EMI for Your Prodigy Education Loan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Do you want to know what you will have to pay every month for your Prodigy Finance education loan? Don't fret. We've got you covered! Just use our simple Loan EMI Calculator to get a good estimate of your monthly outgo. If you're sealing your budget or simply want to know the numbers, our calculator will provide you with the answer in seconds. Loan EMI Calculator"
      }
    },
    {
      "@type": "Question",
      "name": "How to apply for an Prodigy Education Loan Via EpiCred?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": `Now we know that it is a quite complicated process to obtain an education loan. In order to make it smooth and hassle-free, you can contact EpiCred. Our education loan experts will assist you in this regard and will deal with everything right from documentation to disbursal of the loan. 

You can start your application in these three easy steps today : 

Step 1: Free Loan Consultation 
Connect with our experienced loan advisors who will guide you in selecting the right type of education loan tailored to your needs. 

Step 2: Hassle-Free Documentation 
We will help sort out your documentation and make sure that you submit the right documents so that your application does not get rejected. 

Step 3: Better Loan Terms 
We have partenered with Prodigy Finance and we help you access loans with lower interest rates and student-friendly repayment terms. 

Step 4: 100% Free Support 
Our entire service, from consultation to loan approval, is absolutely free. You focus on your future, we’ll handle the rest.`
      }
    },
    {
      "@type": "Question",
      "name": "What is the interest rate for Prodigy Finance education loan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Prodigy Finance has two types of education loans. The first one is a no-co-signer loan, and the second one is a loan with a co-signer. For a no-cosigner loan, interest rates start from 9,.34%, and a co-signer one, interest rates start from 8.34%."
      }
    },
    {
      "@type": "Question",
      "name": "What are the eligibility criteria to get Prodigy Finance education loan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "To be eligible for a Prodigy Finance education loan, you should have an offer letter, and the university should be on their list of supported universities."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need a collateral or co-signer to apply for Prodigy Finance education loan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Prodigy Finance does not ask for any collateral for education loans. They offer loans in two categories, co-signer and no co-signer loans. So, you can choose any one of these."
      }
    },
    {
      "@type": "Question",
      "name": "Who can be my co-signer?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A resident family member in India who is willing to co-sign the loan and become jointly responsible for loan repayment with you. For Prodigy Finance co-signer loan loan, your co-signer must be your spouse, sibling, or parent."
      }
    },
    {
      "@type": "Question",
      "name": "Can I repay my Prodigy education loan early?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, you may repay your loan early or in full at any time without incurring additional fees or penalties."
      }
    },
    {
      "@type": "Question",
      "name": "What are the hidden charges of Prodigy Finance education loan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Prodigy Finance has no hidden fees. The only charge on their loan is a one-time 5% admin fee, paid in advance and financed throughout the duration of the loan. They have no other hidden fees such as processing fees, insurance, FX fees, or taxes except this admin fee."
      }
    },
    {
      "@type": "Question",
      "name": "How long does Prodigy Finance take to approve?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Prodigy Finance loan processing time is 7-14 working days. Through EpiCred, you can get your Prodigy Finance education loan process done within 5 to 7 working days."
      }
    },
    {
      "@type": "Question",
      "name": "Is Prodigy Finance India based?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No, Prodigy Finance is not an Indian company. Prodigy Finance is a London, United Kingdom-based company that was established in 2007."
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
      <Prodigy />
    </div>
  )
}


