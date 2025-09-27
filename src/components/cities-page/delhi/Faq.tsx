import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "Is it possible to get an education loan in Delhi without even visiting a bank?",
        "answer": "With EpiCred's support, you can definitely get your education loan approved without stepping out of the house. We will do all the work for you, and you just need to wait for the disbursement."
    },
    {
        "question": "Is it easier to get an education loan in Delhi if I study at Delhi University or IIT-Delhi?",
        "answer": "Indeed, these are reputable institutions, and this will increase your education loan eligibility. Many NBFCs and banks keep these institutions in their low-risk list which means you can also get education loans at lower interest rates."
    },
    {
        "question": "What average amount can I get if I apply from Delhi for an education loan?",
        "answer": "It usually ranges from INR 15 lakhs to 75 lakhs, depending on the course, country, and university. With EpiCred, students from Delhi have secured loans even above INR1 crore for top global institutions with the right documentation and collateral."
    },
    {
        "question": "Can I get an education loan without any collateral in Delhi?",
        "answer": "It is possible to get an education loan without collateral in Delhi. These are unsecured loans, and someone needs to be your co-applicant here."
    },
    {
        "question": "What if my co-applicant is self-employed or retired? Will I still get a loan?",
        "answer": "Yes, but the chances depend on their income stability and financial documents like ITRs. If the income is insufficient, you may need to add another co-applicant or provide collateral. EpiCred helps evaluate such cases and suggest alternatives."
    },
    {
        "question": "What if my admission letter is conditional? Can I still apply for a loan?",
        "answer": "You can start the loan process with a conditional offer. Final sanction happens after you submit the unconditional offer or final admission letter. EpiCred helps track this and ensures timely document updates to the lender."
    },
    {
        "question": "Can EpiCred help if I already have a loan offer from a bank?",
        "answer": "Even if you already have an offer, EpiCred can help you compare it with other lenders. In some cases, you may get better interest rates or benefits you were not aware of."
    },
    {
        "question": "Do education loans in Delhi cover visa, travel, and living expenses for abroad studies?",
        "answer": "Yes, most education loans meant for studying abroad include not just tuition fees but also visa application fees, airfare, living expenses, insurance, and even exam charges. The exact coverage depends on the lender and your total cost of attendance, which must be documented with official estimates from the university or college."
    }
]





const FaqPage = () => {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Why Do Students in Delhi Prefer Education Loans?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "A huge number of students in Delhi, whether from central areas or outer regions like Mundka, Saket, or Malviya Nagar target top universities in India or abroad. Many of these universities have a high fee, and with that, other expenses also play a big role. All these expenses make a huge sum that most of the students are not able to afford. This is the reason that they are looking for education loans. These loans help them study at their desired university so that they can reach their long-term goals. When students have sufficient funds, they focus more on studies as they do not put pressure on the family's finances."
                }
            },
            {
                "@type": "Question",
                "name": "What Documents Are Needed for an Education Loan in Delhi?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You will need multiple documents in order to apply for an education loan. It does not matter whether you are going to study within India or abroad, as there is a certain list of documents that are needed in both cases. Lenders provide a huge amount of loans, so they comprehensively analyze an applicant's authenticity and financial position. These are the common documents that almost every lender will ask you to provide: Documents Required for Applicants KYC Documents (Aadhar, PAN, Passport) Academic records (10th, 12th, degree marksheets) Admission letter from the university Fee structure of the course 2 passport-sized photographs Documents Required for Co-applicants Identity Proof (Aadhaar Card, PAN Card, etc.) Address Proof (Aadhaar, utility bill, rent agreement, etc.) Income proof: if salaried (Salary slips of last 3–6 months, Income Tax Returns (ITR) for the last 2–3 years, form 16, bank statement of last 6 months) Income Proof: for business (Income Tax Returns (ITR) for the last 2–3 years, business registration certificate or trade license) Recent passport-size photographs Proof of owned assets Proof of relationship with student (birth certificate, passport showing parent's name) Documents Required for Collateral (Property/Mortgage) Title Deed Latest Property Tax Receipts Possession Letter NOC from the local authority"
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
                "name": "Is it possible to get an education loan in Delhi without even visiting a bank?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "With EpiCred's support, you can definitely get your education loan approved without stepping out of the house. We will do all the work for you, and you just need to wait for the disbursement."
                }
            },
            {
                "@type": "Question",
                "name": "Is it easier to get an education loan in Delhi if I study at Delhi University or IIT-Delhi?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Indeed, these are reputable institutions, and this will increase your education loan eligibility. Many NBFCs and banks keep these institutions in their low-risk list which means you can also get education loans at lower interest rates."
                }
            },
            {
                "@type": "Question",
                "name": "What average amount can I get if I apply from Delhi for an education loan?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "It usually ranges from INR 15 lakhs to 75 lakhs, depending on the course, country, and university. With EpiCred, students from Delhi have secured loans even above INR1 crore for top global institutions with the right documentation and collateral."
                }
            },
            {
                "@type": "Question",
                "name": "Can I get an education loan without any collateral in Delhi?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "It is possible to get an education loan without collateral in Delhi. These are unsecured loans, and someone needs to be your co-applicant here."
                }
            },
            {
                "@type": "Question",
                "name": "What if my co-applicant is self-employed or retired? Will I still get a loan?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, but the chances depend on their income stability and financial documents like ITRs. If the income is insufficient, you may need to add another co-applicant or provide collateral. EpiCred helps evaluate such cases and suggest alternatives."
                }
            },
            {
                "@type": "Question",
                "name": "Can EpiCred help if I already have a loan offer from a bank?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Even if you already have an offer, EpiCred can help you compare it with other lenders. In some cases, you may get better interest rates or benefits you were not aware of."
                }
            },
            {
                "@type": "Question",
                "name": "Do education loans in Delhi cover visa, travel, and living expenses for abroad studies?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, most education loans meant for studying abroad include not just tuition fees but also visa application fees, airfare, living expenses, insurance, and even exam charges. The exact coverage depends on the lender and your total cost of attendance, which must be documented with official estimates from the university or college."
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
