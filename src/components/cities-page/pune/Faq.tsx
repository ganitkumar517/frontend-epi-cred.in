import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "I got admission to a college in Canada from Pune. Can I get an education loan without property?",
        "answer": "Yes, you can. You do not need to pledge your property for an education loan every time. There are banks and NBFCs that will provide collateral-free education loans. In place of collateral, they will evaluate your academic records and your co-applicant's financials."
    },
    {
        "question": "Which banks in Pune give loans for studying in Germany?",
        "answer": "There are many. Banks like SBI, Bank of Baroda, and NBFCs like Avanse, HDFC Credila, and Auxilo provide loans for Germany. Please make sure your course and university are recognized because that helps with faster approval."
    },
    {
        "question": "Do I need to visit bank branches in Pune, or can I apply online?",
        "answer": "In most cases, you do not need to visit branches. Everything is online. But yes, for some public banks, you might need to visit the branch for document submission or verification. EpiCred can help you apply without running around."
    },
    {
        "question": "Will the loan cover my visa and travel expenses too?",
        "answer": "If you are going abroad for your studies, lenders will cover your visa and travel expenses as well."
    },
    {
        "question": "If my father is self-employed, can I still get a loan? We don’t have fixed monthly income slips.",
        "answer": "Yes, you can still apply. Even if your father is self-employed and doesn’t have a fixed monthly salary, lenders will check other documents like his ITR (last 2–3 years), business proof, and recent bank statements. As long as his income is steady and can support the loan, it should be fine. If you are unsure about the documents, EpiCred can guide you through everything."
    },
    {
        "question": "Is it better to take a loan from a bank or an NBFC in Pune?",
        "answer": "It depends. Banks have lower interest rates, but the process is a bit lengthy, and for a high amount, you may have to pledge something as collateral. On the other hand, NBFCs are more flexible, they provide higher amounts without any collateral. The catch is that they have slightly higher interest rates."
    },
    {
        "question": "What if I have already paid part of my tuition fees, and I want to apply for an education loan now?",
        "answer": "You can still apply. The loan amount can be adjusted accordingly. It’s better to apply as early as possible, but if you have already paid, you can still get an education loan for the remaining amount."
    },
    {
        "question": "Does CIBIL score matter for student loans?",
        "answer": "Your co-applicant's CIBIL score matters a lot if you are going for a collateral-free education loan. A CIBIL score of 720 or above will help increase your chances of getting a collateral-free education loan."
    }
]





const FaqPage = () => {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Why Do Students in Pune Prefer Education Loans?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Most students from areas like Kothrud, Hinjewadi, or Hadapsar have one goal, and that is to study in a good college and build a successful career. But getting a top-quality education is not always cheap. Several expenses like tuition fees, daily expenses like books, laptops, coaching, and rent become too much. This is the reason students go with education loans. These loans help students choose their desired course at their desired college. The cost barrier gets mitigated here, and as these education loans cover more than tuition fees, you do not need to be dependent on your parents. This way, students focus more on their studies instead of worrying about finances."
                }
            },
            {
                "@type": "Question",
                "name": "What Documents Are Needed for an Education Loan in Pune?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Before you apply for a loan, there is a bit of paperwork involved. Does not matter if you are staying in India or heading abroad, lenders need certain documents to check your academic records and your family's finances. If you arrange these in advance, things move faster and smoother during the loan process. Documents Required for Applicants KYC Documents (Aadhar, PAN, Passport) Academic records (10th, 12th, degree marksheets) Admission letter from the university Fee structure of the course 2 passport-sized photographs Documents Required for Co-applicants Identity Proof (Aadhaar Card, PAN Card, etc.) If salaried: Salary slips (last 3–6 months), ITR (last 2–3 years), Form 16, and bank statements If self-employed: ITR (last 2–3 years), business registration or license Asset ownership proof Document showing relation with you (birth certificate or passport) Documents Required for Collateral (Property/Mortgage) Property Title Deed Latest Property Tax Receipts Possession Letter NOC from the local authority"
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
                "name": "I got admission to a college in Canada from Pune. Can I get an education loan without property?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, you can. You do not need to pledge your property for an education loan every time. There are banks and NBFCs that will provide collateral-free education loans. In place of collateral, they will evaluate your academic records and your co-applicant's financials."
                }
            },
            {
                "@type": "Question",
                "name": "Which banks in Pune give loans for studying in Germany?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "There are many. Banks like SBI, Bank of Baroda, and NBFCs like Avanse, HDFC Credila, and Auxilo provide loans for Germany. Please make sure your course and university are recognized because that helps with faster approval."
                }
            },
            {
                "@type": "Question",
                "name": "Do I need to visit bank branches in Pune, or can I apply online?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "In most cases, you do not need to visit branches. Everything is online. But yes, for some public banks, you might need to visit the branch for document submission or verification. EpiCred can help you apply without running around."
                }
            },
            {
                "@type": "Question",
                "name": "Will the loan cover my visa and travel expenses too?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "If you are going abroad for your studies, lenders will cover your visa and travel expenses as well."
                }
            },
            {
                "@type": "Question",
                "name": "If my father is self-employed, can I still get a loan? We don't have fixed monthly income slips.",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, you can still apply. Even if your father is self-employed and doesn't have a fixed monthly salary, lenders will check other documents like his ITR (last 2–3 years), business proof, and recent bank statements. As long as his income is steady and can support the loan, it should be fine. If you are unsure about the documents, EpiCred can guide you through everything."
                }
            },
            {
                "@type": "Question",
                "name": "Is it better to take a loan from a bank or an NBFC in Pune?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "It depends. Banks have lower interest rates, but the process is a bit lengthy, and for a high amount, you may have to pledge something as collateral. On the other hand, NBFCs are more flexible, they provide higher amounts without any collateral. The catch is that they have slightly higher interest rates."
                }
            },
            {
                "@type": "Question",
                "name": "What if I have already paid part of my tuition fees, and I want to apply for an education loan now?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You can still apply. The loan amount can be adjusted accordingly. It's better to apply as early as possible, but if you have already paid, you can still get an education loan for the remaining amount."
                }
            },
            {
                "@type": "Question",
                "name": "Does CIBIL score matter for student loans?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Your co-applicant's CIBIL score matters a lot if you are going for a collateral-free education loan. A CIBIL score of 720 or above will help increase your chances of getting a collateral-free education loan."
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
