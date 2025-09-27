import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "I got admission to a college in Canada from Pune. Can I get an education loan without property?",
        "answer": "You should start the process as soon as you get your admission letter. You can start even slightly before that because some lenders also start the process before the admission letter, and then they sanction it once you have received the letter."
    },
    {
        "question": "Can I get a 100% loan for my education?",
        "answer": "Yes, it is possible. There are many NBFCs in Bengaluru that provide 100% financing. This means you can get an education loan that will cover tuition, living, travel-related expenses. Banks do not provide 100% financing. They provide around 80-90% and the rest will be margin money."
    },
    {
        "question": "I don't have any collateral. Can I still get a loan for studying abroad?",
        "answer": "There are many students who do not have collateral or just do not want to pledge it. But do not worry, there are no-collateral education loan options available. You just need to have a co-applicant."
    },
    {
        "question": "I have already paid part of my tuition fees. Can I still apply for an education loan now?",
        "answer": "Do not worry, you can still apply. The loan amount can be adjusted accordingly. It's better to apply as early as possible, but if you've already paid, you can still get an education loan for the remaining amount."
    },
    {
        "question": "Is it better to take a loan from a bank or an NBFC in Bengaluru?",
        "answer": "It depends. Banks have lower interest rates, but the process is a bit lengthy, and for a high amount, you may have to pledge something as collateral. On the other hand, NBFCs are more flexible, they provide higher amounts without any collateral. The catch is that they have slightly higher interest rates."
    },
    {
        "question": "What if my admission letter is conditional? Can I still apply for a loan?",
        "answer": "You can start the loan process with a conditional offer. Final sanction happens after you submit the unconditional offer or final admission letter. EpiCred helps track this and ensures timely document updates to the lender."
    }
]





const FaqPage = () => {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Why Do Students in Bangalore Prefer Education Loans?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Bengaluru has students everywhere. From Indiranagar to Jayanagar, Whitefield to Yelahanka, the whole city is full of students chasing big dreams. While cracking exams or getting an admission offer is a big win, funding your studies is a whole different challenge. Courses in good colleges, like Christ University, RVCE, Jain University, do not come cheap. Additionally, things like laptops, books, rent, and even basic groceries make it look a bit scary. That is why many students here take education loans. You get the freedom to pick the course and college that fits your goals, not your wallet. Once the loan is approved, your parents don't need to stretch themselves thin. You can study with peace of mind."
                }
            },
            {
                "@type": "Question",
                "name": "What Documents Are Needed for an Education Loan in Bengaluru?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Now let's talk about the paperwork. It may not be the fun part, but it is important. It does not matter if you are applying for a loan to study in India or abroad, most lenders ask for a few basic documents. They use these to check your academic background and your co-applicant's ability to repay the loan. If you keep your documents ready, things move much faster. This is the list of documents that every lender asks for: For You (the Student) Aadhaar, PAN card, or passport Course fee structure 10th, 12th, and graduation mark sheets 2 passport-size photos Admission letter from your college For Your Co-applicant Aadhaar, PAN, or any valid ID Proof of relationship (birth certificate or passport) If salaried: Salary slips (last 3–6 months), ITRs (2–3 years), Form 16, bank statements Property docs (only if applying for a secured loan) If self-employed: ITRs (2–3 years), business registration or proof Collateral Docs (Only if Needed) Property Title Deed Latest Property Tax Receipts Possession Letter NOC from the local authority"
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
                    "text": "You should start the process as soon as you get your admission letter. You can start even slightly before that because some lenders also start the process before the admission letter, and then they sanction it once you have received the letter."
                }
            },
            {
                "@type": "Question",
                "name": "Can I get a 100% loan for my education?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, it is possible. There are many NBFCs in Bengaluru that provide 100% financing. This means you can get an education loan that will cover tuition, living, travel-related expenses. Banks do not provide 100% financing. They provide around 80-90% and the rest will be margin money."
                }
            },
            {
                "@type": "Question",
                "name": "I don't have any collateral. Can I still get a loan for studying abroad?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "There are many students who do not have collateral or just do not want to pledge it. But do not worry, there are no-collateral education loan options available. You just need to have a co-applicant."
                }
            },
            {
                "@type": "Question",
                "name": "I have already paid part of my tuition fees. Can I still apply for an education loan now?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Do not worry, you can still apply. The loan amount can be adjusted accordingly. It's better to apply as early as possible, but if you've already paid, you can still get an education loan for the remaining amount."
                }
            },
            {
                "@type": "Question",
                "name": "Is it better to take a loan from a bank or an NBFC in Bengaluru?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "It depends. Banks have lower interest rates, but the process is a bit lengthy, and for a high amount, you may have to pledge something as collateral. On the other hand, NBFCs are more flexible, they provide higher amounts without any collateral. The catch is that they have slightly higher interest rates."
                }
            },
            {
                "@type": "Question",
                "name": "What if my admission letter is conditional? Can I still apply for a loan?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You can start the loan process with a conditional offer. Final sanction happens after you submit the unconditional offer or final admission letter. EpiCred helps track this and ensures timely document updates to the lender."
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
