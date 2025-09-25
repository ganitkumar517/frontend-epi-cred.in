import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "Do Mumbai-based students get any special benefits while applying for an education loan?",
        "answer": "There are no specific extra benefits. But students in Mumbai have easier access to education loans as there are many branches of multiple banks and NBFCs. This can be helpful for in person support and communication."
    },
    {
        "question": "In how many days does an education loan get sanctioned in Mumbai?",
        "answer": "Well, it all depends on you. If all of your documents are ready, you can expect the sanction within 12 to 20 days. But NBFCs are a bit quicker, where you can get your education loan approved within 7 to 15 days. Delays occur when any of the documents are missing or if the collateral needs to be evaluated physically."
    },
    {
        "question": "Do lenders in Mumbai require local address proof for education loan processing?",
        "answer": "Some lenders may ask for local address proof or a current residence proof if you are applying through a branch in Mumbai. In case you are a local resident, your Aadhaar or utility bills will be enough. Non-residents are also eligible to apply; they may be asked to submit some extra documents."
    },
    {
        "question": "I'm looking for an education loan in Mumbai. Which banks should I be checking first for the best rates and offers?",
        "answer": "In a city like Mumbai, there's a lot of competition, which you can use to your advantage. You will find that the big players like the State Bank of India, Bank of Baroda, and ICICI Bank are often the go-to choices. Their major branches in the city have dedicated staff who only handle education loans, so they really know the process inside and out."
    },
    {
        "question": "Is it possible to get an education loan in Mumbai without even visiting a bank?",
        "answer": "With EpiCred’s support, you can definitely get your education loan approved without stepping out of the house. We take care of the entire process so you can relax and wait for the disbursement."
    },
    {
        "question": "How much funding can I expect from an education loan if I apply from Mumbai?",
        "answer": "Depending on your university, course, and destination country, the loan amount usually ranges between INR 15 lakhs and 75 lakhs. With EpiCred, students from Mumbai have secured loans even above INR 1 crore for top global institutions with the right documentation and collateral."
    },
    {
        "question": "Can I get an education loan in Mumbai without collateral?",
        "answer": "Yes, why not? It is very easy to get an education loan without any collateral in a city like Mumbai. You will find many options. Most of them will ask you for a co-applicant."
    },
    {
        "question": "If my offer letter is conditional, can I still apply for an education loan?",
        "answer": "It is possible. You can start your education loan application process with a conditional offer letter. However, the sanction will happen only if you provide an unconditional offer letter later. EpiCred helps track this and ensures timely document updates to the lender."
    }
]





const FaqPage = () => {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Why Do Students in Mumbai Prefer Education Loans?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "From students in areas like Dadar, Andheri, Borivali, to Navi Mumbai or Thane, many aim for top-tier universities either in India or abroad. But education today is expensive. Tuition fees, living costs, and travel expenses add up to a large amount. Most families struggle to manage this on their own. That's why more and more students are turning to education loans. These loans allow students to chase their academic goals without putting financial pressure on their parents. With proper funding in place, they can focus completely on their studies and future plans. Plus, with the rising number of students getting into top global universities each year, taking an education loan has become a smart and common choice among Mumbai students."
                }
            },
            {
                "@type": "Question",
                "name": "What Documents Are Needed for an Education Loan in Mumbai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "It does not matter if you are going to study in India or abroad, most lenders will ask for similar documents to evaluate your loan application. There are many cases where students face delays because of some missing documents in the list. If you already have everything in place, that gives you more confidence as you will not have to rush. These documents are very important as they decide whether you are going to get an education loan. Documents Required for Applicants KYC Documents (Aadhar, PAN, Passport) Academic records (10th, 12th, degree marksheets) Admission letter from the university Fee structure of the course 2 passport-sized photographs Documents Required for Co-applicants Identity Proof (Aadhaar Card, PAN Card, etc.) Address Proof (Aadhaar, utility bill, rent agreement, etc.) Passport-size photos Asset ownership proof Proof of relation with applicant (birth certificate or passport) Income proof (for salaried): Salary slips (last 3–6 months) ITRs (last 2–3 years) Form 16 Bank statement (last 6 months) Income proof (for business owners): ITRs (last 2–3 years) ITRs (last 2–3 years) Documents Required for Collateral (Property/Mortgage) Property Title Deed Latest Property Tax Receipts Possession Letter NOC from the local authority"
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
                "name": "Do Mumbai-based students get any special benefits while applying for an education loan?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "There are no specific extra benefits. But students in Mumbai have easier access to education loans as there are many branches of multiple banks and NBFCs. This can be helpful for in person support and communication."
                }
            },
            {
                "@type": "Question",
                "name": "In how many days does an education loan get sanctioned in Mumbai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Well, it all depends on you. If all of your documents are ready, you can expect the sanction within 12 to 20 days. But NBFCs are a bit quicker, where you can get your education loan approved within 7 to 15 days. Delays occur when any of the documents are missing or if the collateral needs to be evaluated physically."
                }
            },
            {
                "@type": "Question",
                "name": "Do lenders in Mumbai require local address proof for education loan processing?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Some lenders may ask for local address proof or a current residence proof if you are applying through a branch in Mumbai. In case you are a local resident, your Aadhaar or utility bills will be enough. Non-residents are also eligible to apply; they may be asked to submit some extra documents."
                }
            },
            {
                "@type": "Question",
                "name": "I'm looking for an education loan in Mumbai. Which banks should I be checking first for the best rates and offers?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "In a city like Mumbai, there's a lot of competition, which you can use to your advantage. You will find that the big players like the State Bank of India, Bank of Baroda, and ICICI Bank are often the go-to choices. Their major branches in the city have dedicated staff who only handle education loans, so they really know the process inside and out."
                }
            },
            {
                "@type": "Question",
                "name": "Is it possible to get an education loan in Mumbai without even visiting a bank?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "With EpiCred's support, you can definitely get your education loan approved without stepping out of the house. We take care of the entire process so you can relax and wait for the disbursement."
                }
            },
            {
                "@type": "Question",
                "name": "How much funding can I expect from an education loan if I apply from Mumbai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Depending on your university, course, and destination country, the loan amount usually ranges between INR 15 lakhs and 75 lakhs. With EpiCred, students from Mumbai have secured loans even above INR 1 crore for top global institutions with the right documentation and collateral."
                }
            },
            {
                "@type": "Question",
                "name": "Can I get an education loan in Mumbai without collateral?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, why not? It is very easy to get an education loan without any collateral in a city like Mumbai. You will find many options. Most of them will ask you for a co-applicant."
                }
            },
            {
                "@type": "Question",
                "name": "If my offer letter is conditional, can I still apply for an education loan?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "It is possible. You can start your education loan application process with a conditional offer letter. However, the sanction will happen only if you provide an unconditional offer letter later. EpiCred helps track this and ensures timely document updates to the lender."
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
