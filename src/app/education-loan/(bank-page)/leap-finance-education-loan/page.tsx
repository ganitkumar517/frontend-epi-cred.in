import React from 'react'
import Leap from '@/components/bank-page/leap/page'
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leap Finance Education Loan - International Student Loans",
  description:
    "Learn how to apply for a Leap Finance Education Loan with ease. Explore step-by-step guidance on eligibility, required documents, interest rates, and more ",
  openGraph: {
    title: "Leap Finance Education Loan - International Student Loans",
    description:
      "Learn how to apply for a Leap Finance Education Loan with ease. Explore step-by-step guidance on eligibility, required documents, interest rates, and more .",
    type: "website",
    images: [
      {
        url: "/bank-logo/leap.png",
        alt: "Leap Finance Education Loan - International Student Loans",
      },
    ],
  },
  alternates: {
    canonical: "https://epicred.in/bank/leap-finance-education-loan",
  },
};

const faqSchemaData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What Expenses Are Covered by Leap Finance Education Loans?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Leap Finance education loans cover a comprehensive range of expenses related to studying abroad, including: \n\nTuition fees for the course. \n\nLiving expenses during the course duration. \n\nTravel and transportation costs related to the journey to study abroad. \n\nCosts of uniforms, books, and other miscellaneous academic expenses. \n\nAccommodation or hostel expenses.  \n\nAny deposits required by the institute, such as caution deposits or refundable building funds. \n\nThese loans are meant to fund nearly all your education and living costs, and they give you full coverage without requiring you to use collateral in most situations. The money is usually sent to the school or university to cater to these costs."
      }
    },
    {
      "@type": "Question",
      "name": "How Do You Calculate EMI for Your Leap Education Loan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Hi! Do you want to know what you will have to pay every month for your Leap Finance education loan? Don't fret. We've got you covered! Just use our simple Loan EMI Calculator to get a good estimate of your monthly outgo. If you're sealing your budget or simply want to know the numbers, our calculator will provide you with the answer in seconds. Click the link below and plan smart today!"
      }
    },
    {
      "@type": "Question",
      "name": "How to apply for an Leap Education Loan Via EpiCred?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Now we know that it is a quite complicated process to obtain an education loan. In order to make it smooth and hassle-free, you can contact EpiCred. Our education loan experts will assist you in this regard and will deal with everything right from documentation to disbursal of the loan. \n\nYou can start your application in these three easy steps today: \n\nStep 1: Free Loan Consultation \nConnect with our experienced loan advisors who will guide you in selecting the right type of education loan tailored to your needs. \n\n\nStep 2: Hassle-Free Documentation \nWe will help sort out your documentation and make sure that you submit the right documents so that your application does not get rejected. \n\n\nStep 3: Better Loan Terms \nWe have partenered with Leap Finance and we help you access loans with lower interest rates and student-friendly repayment terms. \n\n\nStep 4: 100% Free Support \nOur entire service, from consultation to loan approval, is absolutely free. You focus on your future, we’ll handle the rest."
      }
    },
    {
      "@type": "Question",
      "name": "What are the hidden charges of Leap Finance education loan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Leap Finance keeps its education loan process very transparent. They only charge a processing fee of 4% and no other charges."
      }
    },
    {
      "@type": "Question",
      "name": "Can I pay a Leap Finance loan early?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, you can prepay a Leap Finance loan. Leap Finance does not levy or charge any prepayment costs or fees. This implies that the borrowers can prepay their study loans without paying any additional amount. This implies that you can perform part-prepayments or make a complete prepayment of your loan in an attempt to save on the overall cost of interest and reduce the tenure of the loan."
      }
    },
    {
      "@type": "Question",
      "name": "How long does Leap Finance take to approve?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Leap Finance loan processing time is 7-14 working days. Through EpiCred, you can get your Leap Finance education loan process done within 5 to 7 working days."
      }
    },
    {
      "@type": "Question",
      "name": "Is Leap Finance US based?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No, Leap Finance is India's direct lender that provides education loans for USA at low-interest rates, designed to personally suit every applicant."
      }
    },
    {
      "@type": "Question",
      "name": "What is the interest rate for Leap Finance education loan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The interest on your education loan from Leap Finance is not fixed. However, it starts form 8.45% but can fluctuate or increase depending on your profile."
      }
    },
    {
      "@type": "Question",
      "name": "What are the eligibility criteria to get Leap Finance education loan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Leap Finance has not kept the eligibility complex for students. To be eligible, you need to be a citizen of India, and the age should not be less than 18 years."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need collateral or co-signer to apply for Leap Finance education loan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Leap Finance focuses on providing non-collateral education loans. So, they won’t ask for collateral, but a co-signer is required."
      }
    },
    {
      "@type": "Question",
      "name": "Can I apply for Leap Finance education loan if I haven't received my final admission letter yet?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, you can apply for leap finance education loan even if you have not received an admission letter yet. But remember, the money will be disbursed after you receive the offer letter."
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
      <Leap />
    </div>
  )
}
