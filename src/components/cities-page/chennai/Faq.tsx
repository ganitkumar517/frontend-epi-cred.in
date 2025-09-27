import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "I live in Velachery, do I need to visit bank branches nearby or can I apply for an education loan online?",
        "answer": "It is not really necessary to visit the bank branch for your education loan. Most banks and NBFCs now have their online application processes. But in some cases, you may need to visit the branch for verification purposes. EpiCred mitigates this step and helps you get your education loan easily and without going to bank branch."
    },
    {
        "question": "Will banks in Chennai give me a loan without collateral if I'm going to study in the USA?",
        "answer": "There are many banks and NBFCs that can give you an education loan to study in the USA. Keep one thing in mind: you are not providing any collateral, which means your academic profile should be strong, and with that, you need to have a co-applicant whose credit history needs to be strong."
    },
    {
        "question": "My father is self-employed. Can I still get a loan if we don't have fixed monthly income slips?",
        "answer": "Yes, you can still apply. Even if your father is self-employed and does not have a fixed salary, lenders will look at other documents like his ITR (last 2-3 years), business proof, and bank statements. As long as his income is steady and can support the loan, you should be fine. If you are confused about the paperwork, EpiCred can help you out at every step."
    },
    {
        "question": "I have already paid part of my tuition fees. Can I still apply for an education loan now?",
        "answer": "Do not worry, you can still apply. The loan amount can be adjusted accordingly. It's better to apply as early as possible, but if you've already paid, you can still get an education loan for the remaining amount."
    },
    {
        "question": "I'm doing a UG course in Chennai but planning to go abroad for my Master's. Can I get a loan now, or should I wait?",
        "answer": "If you have already got an admit for your Master's course abroad, you can apply for a loan right away. In fact, applying early helps because you will get enough time to sort your finances, visa, and everything else. If you haven't got admission yet, wait till you receive your offer letter."
    },
    {
        "question": "My college is not on any 'premier list.' Will that affect my loan approval?",
        "answer": "That is not necessary. Colleges in the premier list do help in strengthening your case, but that does not mean that education loans for other colleges get rejected. Banks and NBFCs look overall profile, like your academic records, the course selected and the earning potential in the future."
    }
]





const FaqPage = () => {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Why Do Students in Chennai Prefer Education Loans?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Chennai has students everywhere. From Anna Nagar to T. Nagar, Velachery to Adyar, the whole city is full of students chasing big dreams. While cracking exams or getting an admission offer is a big win, funding your studies is a whole different challenge. Courses in good colleges, like Anna University, IIT Madras, VIT, do not come cheap. Additionally, things like laptops, books, rent, and even basic groceries make it look a bit scary. That is why many students here take education loans. You get the freedom to pick the course and college that fits your goals, not your wallet. Once the loan is approved, your parents don't need to stretch themselves thin. You can study with peace of mind."
                }
            },
            {
                "@type": "Question",
                "name": "What Documents Are Needed for an Education Loan in Chennai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Let us now talk about paperwork. It does not matter if you are applying to an Indian college or going abroad, you will need some basic documents. Lenders ask for these to understand your academic history and your (or your family's) financial background. Having all the documents ready can also speed up the loan approval process. Documents for You (the Student) Aadhaar, PAN, Passport (any government ID) Course fee structure Marksheets: 10th, 12th, and degree (if done) 2 passport-sized photographs Admission letter from your college Documents for Your Co-applicant (Parent/Guardian) Aadhaar, PAN, or any address proof If salaried: Salary slips (last 3–6 months), ITR (2–3 years), Form 16, bank statement If self-employed: ITR (2–3 years), business proof (license or registration) Property proof (if any) Birth certificate or passport showing relation with student Collateral Documents (Only if required) Property Title Deed Latest Property Tax Receipts Possession Letter NOC from the local authority"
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
                "name": "I live in Velachery, do I need to visit bank branches nearby or can I apply for an education loan online?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "It is not really necessary to visit the bank branch for your education loan. Most banks and NBFCs now have their online application processes. But in some cases, you may need to visit the branch for verification purposes. EpiCred mitigates this step and helps you get your education loan easily and without going to bank branch."
                }
            },
            {
                "@type": "Question",
                "name": "Will banks in Chennai give me a loan without collateral if I'm going to study in the USA?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "There are many banks and NBFCs that can give you an education loan to study in the USA. Keep one thing in mind: you are not providing any collateral, which means your academic profile should be strong, and with that, you need to have a co-applicant whose credit history needs to be strong."
                }
            },
            {
                "@type": "Question",
                "name": "My father is self-employed. Can I still get a loan if we don't have fixed monthly income slips?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, you can still apply. Even if your father is self-employed and does not have a fixed salary, lenders will look at other documents like his ITR (last 2-3 years), business proof, and bank statements. As long as his income is steady and can support the loan, you should be fine. If you are confused about the paperwork, EpiCred can help you out at every step."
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
                "name": "I'm doing a UG course in Chennai but planning to go abroad for my Master's. Can I get a loan now, or should I wait?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "If you have already got an admit for your Master's course abroad, you can apply for a loan right away. In fact, applying early helps because you will get enough time to sort your finances, visa, and everything else. If you haven't got admission yet, wait till you receive your offer letter."
                }
            },
            {
                "@type": "Question",
                "name": "My college is not on any 'premier list.' Will that affect my loan approval?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "That is not necessary. Colleges in the premier list do help in strengthening your case, but that does not mean that education loans for other colleges get rejected. Banks and NBFCs look overall profile, like your academic records, the course selected and the earning potential in the future."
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
