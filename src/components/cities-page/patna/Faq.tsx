import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "Can I get a 100% loan for my education?",
        "answer": "Yes, it is possible. Many Non-Banking Financial Companies (NBFCs) in Patna provide 100% financing, covering tuition, living, and travel expenses. However, traditional banks typically provide around 80-90% financing, with the remaining portion being margin money."
    },
    {
        "question": "Do I need to visit bank branches in Patna, or can I apply online?",
        "answer": "Most processes can be done online. However, in some cases, a branch visit might be necessary. The text mentions \"EpiCred\" as a service that can help minimize efforts and disburse education loans quickly without a branch visit."
    },
    {
        "question": "Do lenders in Patna require local address proof for education loan processing?",
        "answer": "Some lenders may request local or current residence proof when applying through a branch in Patna. For local residents, an Aadhaar card or utility bills are usually sufficient. Non-residents are also eligible but may be asked to submit additional documents."
    },
    {
        "question": "Which bank gives the lowest interest rate on education loans in Patna?",
        "answer": "Public sector banks, such as SBI and Bank of Baroda, generally offer lower interest rates. NBFCs might charge slightly higher rates but provide more flexibility."
    },
    {
        "question": "Will I get 100% loan coverage or do I have to arrange some money on my own?",
        "answer": "This depends on the lender. Public or private banks typically require borrowers to arrange 10-15% of the loan amount themselves, especially for high loan amounts. Conversely, there's a high chance of getting 100% coverage if the education loan is taken from an NBFC."
    },
    {
        "question": "Do I need to offer property or land to get the loan?",
        "answer": "Property or land is required if applying for a secured education loan. This collateral serves as a backup for the lender in case the borrower is unable to repay the loan due to unforeseen circumstances."
    },
    {
        "question": "My visa is not yet approved. Can I still apply for an education loan for abroad?",
        "answer": "Yes, it is perfectly acceptable to apply for a loan before visa approval. Many students do this. Some lenders even provide a loan sanction letter in advance, which can be beneficial during the visa application process."
    }
]

const FaqPage = () => {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Why Do Students in Patna Prefer Education Loans?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "There are students all over Patna, from Boring Road to Kankarbagh to Rajendra Nagar, and most of them are trying to get into good colleges. But once you get the admit letter, the next big worry is: how will you pay for everything? See, colleges like Patna University, NIT Patna, or even outstation ones, all come with a heavy price tag. Add to that your laptop, rent, coaching, books, and it can start to look like a large sum. That is why students from Patna are going for education loans these days. It is simple, you get the money you need, and your parents do not have to empty their savings or take extra stress."
                }
            },
            {
                "@type": "Question",
                "name": "What Documents Are Needed for an Education Loan in Patna?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Let us now move to the documents section. It does not sound exciting, but if you keep these ready, your loan process becomes super smooth. For You (the Student) Aadhaar card, PAN card, or Passport Marksheets of Class 10, 12, and graduation Admission letter from the university or college Detailed fee structure from the college Two recent passport-sized photos For Your Co-applicant Aadhaar card, PAN card, and address proof If salaried: Salary slips (last 3–6 months), last 2–3 years ITR, Form 16, bank statements If self-employed: ITR for past 2–3 years, business registration, balance sheets (if available) Proof of your relationship with the co-applicant (such as your birth certificate) Property docs (only for secured loans) Collateral Documents (only if you are going for a secured loan) Property documents (title/sale deed) Property tax receipts (latest) Society NOC or builder certificate Completion or possession letter"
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
                "name": "Can I get a 100% loan for my education?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, it is possible. Many Non-Banking Financial Companies (NBFCs) in Patna provide 100% financing, covering tuition, living, and travel expenses. However, traditional banks typically provide around 80-90% financing, with the remaining portion being margin money."
                }
            },
            {
                "@type": "Question",
                "name": "Do I need to visit bank branches in Patna, or can I apply online?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Most processes can be done online. However, in some cases, a branch visit might be necessary. The text mentions \"EpiCred\" as a service that can help minimize efforts and disburse education loans quickly without a branch visit."
                }
            },
            {
                "@type": "Question",
                "name": "Do lenders in Patna require local address proof for education loan processing?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Some lenders may request local or current residence proof when applying through a branch in Patna. For local residents, an Aadhaar card or utility bills are usually sufficient. Non-residents are also eligible but may be asked to submit additional documents."
                }
            },
            {
                "@type": "Question",
                "name": "Which bank gives the lowest interest rate on education loans in Patna?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Public sector banks, such as SBI and Bank of Baroda, generally offer lower interest rates. NBFCs might charge slightly higher rates but provide more flexibility."
                }
            },
            {
                "@type": "Question",
                "name": "Will I get 100% loan coverage or do I have to arrange some money on my own?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "This depends on the lender. Public or private banks typically require borrowers to arrange 10-15% of the loan amount themselves, especially for high loan amounts. Conversely, there's a high chance of getting 100% coverage if the education loan is taken from an NBFC."
                }
            },
            {
                "@type": "Question",
                "name": "Do I need to offer property or land to get the loan?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Property or land is required if applying for a secured education loan. This collateral serves as a backup for the lender in case the borrower is unable to repay the loan due to unforeseen circumstances."
                }
            },
            {
                "@type": "Question",
                "name": "My visa is not yet approved. Can I still apply for an education loan for abroad?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, it is perfectly acceptable to apply for a loan before visa approval. Many students do this. Some lenders even provide a loan sanction letter in advance, which can be beneficial during the visa application process."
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
