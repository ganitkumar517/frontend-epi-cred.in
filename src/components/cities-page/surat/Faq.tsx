import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "I live in Adajan and got into a college in Pune. Can I get an education loan from a Surat branch?",
        "answer": "Yes, you can get an education loan from a Surat branch even if your admission is in a college in Pune, provided all documents are in order."
    },
    {
        "question": "Do banks in Surat offer education loans without collateral for studying abroad?",
        "answer": "Many banks and NBFCs in Surat offer collateral-free education loans. Public banks may have limits, while NBFCs and some private banks can offer 100% financing without collateral, depending on a strong academic profile and co-applicant's CIBIL score."
    },
    {
        "question": "I got admission to a college in Canada. Can I include GIC and visa fees in my loan?",
        "answer": "Yes, most education loans for abroad studies from Surat cover GIC, visa fees, and even airfare. Make sure to include these in your cost estimate."
    },
    {
        "question": "I need the loan quickly. Which lenders in Surat process education loans the fastest?",
        "answer": "NBFCs like InCred Finance, Auxilo, Avanse, and Prodigy Finance process loans faster than public sector banks. EpiCred can help expedite the process for you."
    },
    {
        "question": "Can I apply for a loan before receiving an admit letter?",
        "answer": "Yes, some lenders allow you to start the application process before receiving an admission letter. Disbursement happens upon submission of an unconditional offer letter."
    },
    {
        "question": "My college is not on any 'premier list.' Will that affect my loan approval?",
        "answer": "While premier list colleges can strengthen your case, not being on such a list does not mean rejection. Banks and NBFCs consider your overall profile, academic records, chosen course, and future earning potential."
    },
    {
        "question": "Which banks in Surat offer the lowest interest rates for education loans?",
        "answer": "Public sector banks like SBI and Bank of Baroda generally offer lower interest rates and special offers for select institutions. NBFCs like Credila or Avanse might offer better deals based on your profile. It's best to compare options."
    },
    {
        "question": "Which is better for me, a government bank or an NBFC?",
        "answer": "Government banks offer lower interest rates but have lengthy, document-heavy processes and often require collateral for higher amounts. NBFCs are more flexible, offer higher amounts without collateral, and involve less paperwork. Choose based on whether you prioritize saving on interest (government banks) or less paperwork/higher unsecured amounts (NBFCs)."
    }
]





const FaqPage = () => {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Why Do Students in Surat Prefer Education Loans?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "If you are from areas like Vesu, Adajan, Piplod, or close to SVNIT, you have probably seen plenty of students like yourself considering or already taking education loans. It is not just a trend these days. It is rather a smart financial move. Education loans cover almost every part of your study journey. If you need to pay college fees, buy a new laptop, or even book flight tickets to the UK or Canada, your loan can take care of that. The most relaxing part is that you won't need to ask your parents to sell gold or property. With the right loan, you can take full control of your education plans without any compromises."
                }
            },
            {
                "@type": "Question",
                "name": "What Documents Are Needed for an Education Loan in Surat?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Let's keep it simple. Documents are the core of your loan approval. If you do not want delays, make sure your paperwork is ready and organized. Below is a checklist of what you and your co-applicant will need: Documents Required for Applicants KYC Documents (Aadhar, PAN, Passport) Academic records (10th, 12th, degree marksheets) Admission letter from the university Fee structure of the course 2 passport-sized photographs Documents Required for Co-applicants Identity Proof (Aadhaar Card, PAN Card, etc.) Address Proof (Aadhaar, utility bill, rent agreement, etc.) Passport-size photos Asset ownership proof Proof of relation with applicant (birth certificate or passport) Documents Required for Collateral (Property/Mortgage) Property Title Deed Latest Property Tax Receipts Possession Letter NOC from the local authority"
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
                "name": "I live in Adajan and got into a college in Pune. Can I get an education loan from a Surat branch?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, you can get an education loan from a Surat branch even if your admission is in a college in Pune, provided all documents are in order."
                }
            },
            {
                "@type": "Question",
                "name": "Do banks in Surat offer education loans without collateral for studying abroad?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Many banks and NBFCs in Surat offer collateral-free education loans. Public banks may have limits, while NBFCs and some private banks can offer 100% financing without collateral, depending on a strong academic profile and co-applicant's CIBIL score."
                }
            },
            {
                "@type": "Question",
                "name": "I got admission to a college in Canada. Can I include GIC and visa fees in my loan?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, most education loans for abroad studies from Surat cover GIC, visa fees, and even airfare. Make sure to include these in your cost estimate."
                }
            },
            {
                "@type": "Question",
                "name": "I need the loan quickly. Which lenders in Surat process education loans the fastest?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "NBFCs like InCred Finance, Auxilo, Avanse, and Prodigy Finance process loans faster than public sector banks. EpiCred can help expedite the process for you."
                }
            },
            {
                "@type": "Question",
                "name": "Can I apply for a loan before receiving an admit letter?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, some lenders allow you to start the application process before receiving an admission letter. Disbursement happens upon submission of an unconditional offer letter."
                }
            },
            {
                "@type": "Question",
                "name": "My college is not on any 'premier list.' Will that affect my loan approval?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "While premier list colleges can strengthen your case, not being on such a list does not mean rejection. Banks and NBFCs consider your overall profile, academic records, chosen course, and future earning potential."
                }
            },
            {
                "@type": "Question",
                "name": "Which banks in Surat offer the lowest interest rates for education loans?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Public sector banks like SBI and Bank of Baroda generally offer lower interest rates and special offers for select institutions. NBFCs like Credila or Avanse might offer better deals based on your profile. It's best to compare options."
                }
            },
            {
                "@type": "Question",
                "name": "Which is better for me, a government bank or an NBFC?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Government banks offer lower interest rates but have lengthy, document-heavy processes and often require collateral for higher amounts. NBFCs are more flexible, offer higher amounts without collateral, and involve less paperwork. Choose based on whether you prioritize saving on interest (government banks) or less paperwork/higher unsecured amounts (NBFCs)."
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
