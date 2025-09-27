import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "I am from Sector 56 in Gurugram. Can I get a loan even if my college is in Bangalore?",
        "answer": "Yes, that is absolutely possible. You can get an education loan even if you want to study in a different city. There are several banks and NBFCS in Gurugram that provide this facility."
    },
    {
        "question": "Do I need to have a co-applicant if I'm applying for a loan?",
        "answer": "In most cases, the lender will ask for a co-applicant. So, it is almost necessary, and if you are going for an unsecured education loan, a co-applicant matters a lot. The reason is that they also look at the financial history of your co-applicant when applying for an unsecured education loan. Usually, a parent, sibling, or legal guardian can become your co-applicant."
    },
    {
        "question": "What is the maximum amount I can get from an education loan in Gurugram?",
        "answer": "This depends on whether you are planning to study in India or abroad. If you are seeking an education loan in India, most lenders will provide a maximum of INR 50 lakhs. On the other hand, this amount can be as high as 3cr if you're going abroad, as the costs are high."
    },
    {
        "question": "Can I get a loan without offering any collateral?",
        "answer": "Yes, you can get an education loan even if you do not have collateral. But you will need to have a co-applicant. Plus, your co-applicant's CIBIL score should be good, at least over 720. This will increase your chances of getting an education loan without any collateral."
    },
    {
        "question": "Which bank gives the lowest interest rate for education loans in Gurugram?",
        "answer": "In most cases, public banks are the best options if you want to get the lowest interest rates for an equated loan in Gurugram. Banks like SBI and Bank of Baroda are well-known for this."
    },
    {
        "question": "I have received a conditional offer letter. So, can I still apply for an education loan?",
        "answer": "Yes, it is possible. There are many banks and NBFCs that start the procedure of education loan pre-admission. You can just apply and submit all the documents and the sanction will be done once you receive your unconditional offer letter."
    },
    {
        "question": "My plan is to study in the US next year. When should I start applying for a loan?",
        "answer": "You should start the process as soon as you get your admission letter. You can start even slightly before that because some lenders also start the process before the admission letter, and then they sanction it once you have received the letter."
    },
    {
        "question": "I need the loan quickly. Which lenders in Gurugram process education loans the fastest?",
        "answer": "If you need your education loan quickly, it is a good idea to go with NBFCs because they have a shorter processing time compared to public sector banks. There may be NBFCs like InCred Finance, Auxilo, Avanse, and Prodigy Finance. All these NBFCs will expedite the process, and if you are struggling, EpiCred can help in that situation. We will help you get your education loan in the shortest time possible."
    }
]





const FaqPage = () => {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Why Do Students in Gurugram Prefer Education Loans?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "If you are from areas like DLF Phase 1 to 5, Sushant Lok, Sector 14, 22, 45, or near colleges like Amity University or KIIT World, you have probably seen plenty of students applying for education loans. It is not always because they do not have money. It is because they want to plan smart. These loans today cover beyond tuition fees. You can get funding for coaching classes, laptops, exam fees, visa charges, and even your accommodation and food expenses if you are heading abroad. Many students in Gurugram go for education loans to reduce the financial stress on their parents and be more self-reliant. Plus, there are many banks and NBFCs that offer up to 100% funding and flexible EMIs after graduation. So, taking a loan has become a smart and empowering move for most students here."
                }
            },
            {
                "@type": "Question",
                "name": "What Documents Are Needed for an Education Loan in Gurugram?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Wherever you are going to pursue your studies, whether in India or abroad, the documents required for an education loan are more or less the same. If you have all your documents already, then it will spare you from that last-minute rush. Gurugram students mostly fall into trouble just because they don't have some documents or they're incomplete. So go through this checklist carefully to ensure that you are well-equipped: Documents Required for Applicants KYC Documents (Aadhar, PAN, Passport) Academic records (10th, 12th, degree marksheets) Admission letter from the university Fee structure of the course 2 passport-sized photographs Documents Required for Co-applicants Identity Proof (Aadhaar Card, PAN Card, etc.) Address Proof (Aadhaar, utility bill, rent agreement, etc.) Passport-size photos Asset ownership proof Proof of relation with applicant (birth certificate or passport) Documents Required for Collateral (Property/Mortgage) Property Title Deed Latest Property Tax Receipts Possession Letter NOC from the local authority"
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
                "name": "I am from Sector 56 in Gurugram. Can I get a loan even if my college is in Bangalore?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, that is absolutely possible. You can get an education loan even if you want to study in a different city. There are several banks and NBFCS in Gurugram that provide this facility."
                }
            },
            {
                "@type": "Question",
                "name": "Do I need to have a co-applicant if I'm applying for a loan?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "In most cases, the lender will ask for a co-applicant. So, it is almost necessary, and if you are going for an unsecured education loan, a co-applicant matters a lot. The reason is that they also look at the financial history of your co-applicant when applying for an unsecured education loan. Usually, a parent, sibling, or legal guardian can become your co-applicant."
                }
            },
            {
                "@type": "Question",
                "name": "What is the maximum amount I can get from an education loan in Gurugram?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "This depends on whether you are planning to study in India or abroad. If you are seeking an education loan in India, most lenders will provide a maximum of INR 50 lakhs. On the other hand, this amount can be as high as 3cr if you're going abroad, as the costs are high."
                }
            },
            {
                "@type": "Question",
                "name": "Can I get a loan without offering any collateral?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, you can get an education loan even if you do not have collateral. But you will need to have a co-applicant. Plus, your co-applicant's CIBIL score should be good, at least over 720. This will increase your chances of getting an education loan without any collateral."
                }
            },
            {
                "@type": "Question",
                "name": "Which bank gives the lowest interest rate for education loans in Gurugram?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "In most cases, public banks are the best options if you want to get the lowest interest rates for an equated loan in Gurugram. Banks like SBI and Bank of Baroda are well-known for this."
                }
            },
            {
                "@type": "Question",
                "name": "I have received a conditional offer letter. So, can I still apply for an education loan?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, it is possible. There are many banks and NBFCs that start the procedure of education loan pre-admission. You can just apply and submit all the documents and the sanction will be done once you receive your unconditional offer letter."
                }
            },
            {
                "@type": "Question",
                "name": "My plan is to study in the US next year. When should I start applying for a loan?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You should start the process as soon as you get your admission letter. You can start even slightly before that because some lenders also start the process before the admission letter, and they sanction it once you have received the letter."
                }
            },
            {
                "@type": "Question",
                "name": "I need the loan quickly. Which lenders in Gurugram process education loans the fastest?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "If you need your education loan quickly, it is a good idea to go with NBFCs because they have a shorter processing time compared to public sector banks. There may be NBFCs like InCred Finance, Auxilo, Avanse, and Prodigy Finance. All these NBFCs will expedite the process, and if you are struggling, EpiCred can help in that situation. We will help you get your education loan in the shortest time possible."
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
