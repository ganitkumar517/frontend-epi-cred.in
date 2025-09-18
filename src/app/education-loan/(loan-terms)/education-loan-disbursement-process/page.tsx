import React from 'react'
import Disbursement from '@/components/loan-terms/disbursement-process/page'
import { Metadata } from 'next';


export const metadata: Metadata = {
    title: "How The Education Loan Disbursement Process Works",
    description:
        "Get a complete guide on the education loan disbursement process. Understand steps, timelines, types of disbursement and tips for an easy approval of loan.",
    openGraph: {
        title: "How The Education Loan Disbursement Process Works",
        description:
            "Get a complete guide on the education loan disbursement process. Understand steps, timelines, types of disbursement and tips for an easy approval of loan.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/logoplease/education-loan-disbursement-process.svg",
                alt: "How The Education Loan Disbursement Process Works",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/education-loan/education-loan-disbursement-process",
    },
};

const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "What is a Loan Disbursement Letter and Why is it Important?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "A loan disbursement letter is an official letter that the lender drafts to confirm the loan disbursement terms. It states the disbursement value, the beneficiary most often being the institution of education, the payment method, and specifies the time of disbursement. It is a formal document and crucial for the borrower as well as the institution because it is a point of clarity and transparency in financial disbursement."
            }
        },
        {
            "@type": "Question",
            "name": "How Government Banks Disburse Education Loans?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `Indian public sector banks have a well-planned process of disbursement of education loans, which consists of a series of steps, from application to ultimate transfer of funds. The following is the step-by-step narrative of the process: Step Details Sanction Letter	Issued after approval, includes all loan details and disbursement conditions Disbursement Letter	Student submits a formal request for each disbursement, specifying the amount and the recipient Document Verification	Ongoing, especially before each installment Payment Method	Direct to the university for tuition or to student/forex card for living expenses Disbursement Schedule	Disbursement Schedule Processing Time	Typically, 7-10 days after receiving the disbursement request letter, may be longer due to documentation`
            }
        },
        {
            "@type": "Question",
            "name": "How to Make Loan Disbursement Easy ?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `Early Planning: You should initiate the disbursement process well before the fee payment deadlines 
Accurate Documentation: Do not forget to make sure all submitted documents are complete and accurate because mistakes can lead to rejection 
Regular Follow-ups: Maintain regular communication with your bank to track the status of your disbursement 
Understand Terms: It is very important to familiarize yourself with the bank's disbursement policies and procedures because this helps ensure a smoother process and avoid delays.`
            }
        },
        {
            "@type": "Question",
            "name": "Can You Cancel Your Education Loan After Disbursement?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `While it is possible to cancel your education loan after disbursement, the process is quite complex. The bank won't accept the cancellation request easily. There are some specific circumstances in which a bank or NBFC may accept your cancellation request. These conditions are: 
If you make up your mind to drop your course 
If the institute you were going to study at closes its operations due to any unforeseen circumstances 
Please keep the following things in mind: 
If you decide to cancel your education loan after disbursement, you must repay the full interest amount with any additional charges and interest accrued (if any) 
Some fees, such as processing fees, are generally non-refundable. This means that you won't get a refund for these types of expenses even if you cancel your education loan post-disbursement 
Many lenders offer a short lock-in period during which you can cancel your education loan, and you won't be charged any interest or cancellation fees. This period is usually between 3 and 14 days. 
Since most lenders send the funds directly to the university, cancellation may require coordination between the lender and the institution.`
            }
        },
        {
            "@type": "Question",
            "name": "Can I get my disbursement done whenever I want?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "The disbursement generally depends on the lender, as every lender has different policies. So, make sure that you make it clear with the lender so that you don’t miss your deadline."
            }
        },
        {
            "@type": "Question",
            "name": "When you can expect to see your funds in your account after disbursement of your loan amount?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "Once your application is approved, it will take around 10 – 15 days, and you will be able to see the disbursed amount in your bank account."
            }
        },
        {
            "@type": "Question",
            "name": "What should I do if there's a delay in disbursement?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "In case of a delay, you should contact your bank immediately to find out the cause of the delay and provide any additional information or documents they may require. If you are taking your education loan with the help of EpiCred, we will take care of everything."
            }
        },
        {
            "@type": "Question",
            "name": "Can the loan amount be disbursed directly to my account?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "In most cases, the tuition fee is directly transferred to the university account. It is possible that you can get other amounts for your living expenses directly into your account."
            }
        },
        {
            "@type": "Question",
            "name": "What documents will I need in the process of an education loan disbursement?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `The main documents that you will require in the process of education loan disbursement are your admission letter, passport and visa, and a formal disbursement letter.`
            }
        },
        {
            "@type": "Question",
            "name": "Is there any fee charged during the disbursement process?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `Some banks or NBFCs may charge processing fees or administrative charges during disbursement. This varies by lender. Here are some: 
Lenders and Banks	Details 
Avanse	Up to 2% 
InCred	1% - 1.5% of your loan amount  
Credila	1% to 1.25% of the loan amount  
Auxilo	2% of the sanction loan amount or as per Sanction Letter  
ICICI 	0.5% to 2%  
Prodigy	USD 500`
            }
        },
        {
            "@type": "Question",
            "name": "Can the disbursed amount be used for visa application as proof of funds?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `Indeed, you can use your education loan sanction letter as proof of funds during the visa application process.`
            }
        },
        {
            "@type": "Question",
            "name": "Can I change the disbursement schedule later?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": `It depends on the lender. You may be allowed to modify the disbursement plan by submitting a formal request with valid reasons and supporting documents.`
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
            "name": "Education Loan Disbursement Process"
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
            <Disbursement />
        </div>
    )
}

export default page
