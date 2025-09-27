import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "Do I need to submit property papers for the loan?",
        "answer": "You only need to submit property papers for a secured education loan, where property is pledged as collateral. For an unsecured education loan, no collateral is required."
    },
    {
        "question": "Which bank gives the fastest education loan approval in Kolkata?",
        "answer": "Non-Banking Financial Companies (NBFCs) like Avanse, Incred Finance, Auxilo, or Leap Finance offer faster approvals compared to public banks, which have more formal procedures. For a really quick sanction, EpiCred is mentioned as a helpful option."
    },
    {
        "question": "Can I get a loan without a co-applicant?",
        "answer": "Most Indian lenders require a co-applicant. However, a few lenders, such as Prodigy, offer education loans without a co-applicant and even without collateral, relying on the applicant's future earning potential. These types of loans are limited to specific countries."
    },
    {
        "question": "Do banks in Kolkata fund 100% of the course fee?",
        "answer": "Some NBFCs do provide 100% financing, covering tuition, travel, insurance, and living expenses, meaning you won't need to arrange money yourself. Public banks, however, typically do not offer 100% financing and usually require a margin money contribution of 10% to 15%."
    },
    {
        "question": "I live in Kolkata but my college is in Bangalore. Can I still get a loan here?",
        "answer": "Yes, it is possible to obtain an education loan in Kolkata even if your college is located in Bangalore. The lender might request some additional documents, but these are generally easy to arrange, and you should not face any difficulties."
    },
    {
        "question": "Is it possible to get an education loan in Kolkata without even visiting a bank?",
        "answer": "Yes, with the support of EpiCred, you can get your education loan approved without needing to visit a bank branch. EpiCred handles the entire process, and you only need to wait for the disbursement."
    },
    {
        "question": "I have received a conditional offer letter. Can I still apply for an education loan?",
        "answer": "Yes, you can. Many banks and NBFCs initiate the education loan pre-admission procedure based on a conditional offer letter. You can apply and submit all necessary documents, and the loan sanction will be finalized once you receive your unconditional offer letter."
    },
    {
        "question": "My college is not on the premier list. Will it affect my chances of getting an education loan?",
        "answer": "While lenders often offer some rebates on interest rates for top-tier (premier list) colleges, your college not being on this list does not drastically affect your chances of getting an education loan. Lenders consider your overall profile."
    }
]





const FaqPage = () => {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Why Do Students in Kolkata Prefer Education Loans?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "If you are from areas like Salt Lake, Gariahat, Behala, or Rajarhat, you have probably seen your seniors or classmates apply for loans to fund their studies. It is a common thing now, and for good reason. Quality education is not cheap these days. Add in coaching fees, project expenses, exam forms, and living costs, and you will see how fast everything piles up. An education loan helps you cut through all that worry. It covers more than just your tuition. You get support for travel, books, and even a laptop. You are no longer dependent on your family for every single rupee. The best part is that you can pick the course and college you want, not just the one that fits your budget."
                }
            },
            {
                "@type": "Question",
                "name": "What Documents Are Needed for an Education Loan in Kolkata?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Let us move to the paperwork part now. If you want things to move fast, it helps to keep all your documents ready. Lenders need to verify both your academic performance and your co-applicant's ability to repay. Documents from You (Student) Aadhaar card, PAN card, or Passport Marksheets of Class 10, 12, and graduation Admission letter from the university or college Course fee structure or detailed estimate from college Two recent passport-sized photos Documents from Your Co-applicant Aadhaar card, PAN card, and address proof If salaried: Salary slips (last 3–6 months), last 2–3 years ITR, Form 16, bank statements If self-employed: ITR for past 2–3 years, business registration, balance sheets (if available) Proof of your relationship with the co-applicant (such as your birth certificate) Collateral Documents (Only if required) Property documents (title/sale deed) Property tax receipts (latest) Society NOC or builder certificate Completion or possession letter"
                }
            },
            {
                "@type": "Question",
                "name": "How to Apply for an Education Loan through EpiCred?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Submit your enquiry via form or contact Get a callback from our expert Upload/collect your documents We compare lenders and find the best deal We will submit your application Loan gets sanctioned and disbursed"
                }
            },
            {
                "@type": "Question",
                "name": "Do I need to submit property papers for the loan?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You only need to submit property papers for a secured education loan, where property is pledged as collateral. For an unsecured education loan, no collateral is required."
                }
            },
            {
                "@type": "Question",
                "name": "Which bank gives the fastest education loan approval in Kolkata?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Non-Banking Financial Companies (NBFCs) like Avanse, Incred Finance, Auxilo, or Leap Finance offer faster approvals compared to public banks, which have more formal procedures. For a really quick sanction, EpiCred is mentioned as a helpful option."
                }
            },
            {
                "@type": "Question",
                "name": "Can I get a loan without a co-applicant?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Most Indian lenders require a co-applicant. However, a few lenders, such as Prodigy, offer education loans without a co-applicant and even without collateral, relying on the applicant's future earning potential. These types of loans are limited to specific countries."
                }
            },
            {
                "@type": "Question",
                "name": "Do banks in Kolkata fund 100% of the course fee?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Some NBFCs do provide 100% financing, covering tuition, travel, insurance, and living expenses, meaning you won't need to arrange money yourself. Public banks, however, typically do not offer 100% financing and usually require a margin money contribution of 10% to 15%."
                }
            },
            {
                "@type": "Question",
                "name": "I live in Kolkata but my college is in Bangalore. Can I still get a loan here?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, it is possible to obtain an education loan in Kolkata even if your college is located in Bangalore. The lender might request some additional documents, but these are generally easy to arrange, and you should not face any difficulties."
                }
            },
            {
                "@type": "Question",
                "name": "Is it possible to get an education loan in Kolkata without even visiting a bank?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, with the support of EpiCred, you can get your education loan approved without needing to visit a bank branch. EpiCred handles the entire process, and you only need to wait for the disbursement."
                }
            },
            {
                "@type": "Question",
                "name": "I have received a conditional offer letter. Can I still apply for an education loan?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, you can. Many banks and NBFCs initiate the education loan pre-admission procedure based on a conditional offer letter. You can apply and submit all necessary documents, and the loan sanction will be finalized once you receive your unconditional offer letter."
                }
            },
            {
                "@type": "Question",
                "name": "My college is not on the premier list. Will it affect my chances of getting an education loan?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "While lenders often offer some rebates on interest rates for top-tier (premier list) colleges, your college not being on this list does not drastically affect your chances of getting an education loan. Lenders consider your overall profile."
                }
            }
        ]
    };

    return (
        <div className="">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <h2 className=" text-center py-10 font-bold lg:text-2xl md:text-xl text-base relative">
                Frequently Asked
                <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
            </h2>
            <FaqAccordion data={faqProdigy} />
        </div>
    );
};

export default FaqPage;
