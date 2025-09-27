import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "I’m from Faridabad and planning to study abroad. Can I get a 100% education loan?",
        "answer": "Yes, that is absolutely possible. Public and private banks may ask for margin money when applying for an education loan through them. But there are many NBFCs like Avance, InCred Finance and Auxilo that will provide 100% financing for your study abroad education. You will not have to pay anything from your pocket."
    },
    {
        "question": "Which bank gives the lowest interest rate for education loans in Faridabad? ",
        "answer": "In most cases, public banks are the best options if you want to get the lowest interest rates for an equated loan in Faridabad. Banks like SBI and Bank of Baroda are well-known for this."
    },
    {
        "question": "Do I need to show collateral to get an education loan?",
        "answer": "This is not necessary in all cases. You will need collateral only if you are applying for a secured education loan. On the other hand, if it is an unsecured education loan, the lender will focus more on your academic record, your co-applicant's financial history and your future potential earnings after completing the program."
    },
    {
        "question": "Can I apply for a loan before getting my admission letter?",
        "answer": "There are some lenders that offer conditional education loan offers. This means everything, like the process, will start before you get the admission letter, and the disbursal of money will happen once you get an unconditional offer letter from your university, which you applied to."
    },
    {
        "question": "Do lenders in Faridabad require local address proof for education loan processing? ",
        "answer": "Some lenders may ask for local address proof or a current residence proof if you are applying through a branch in Faridabad. In case you are a local resident, your Aadhaar or utility bills will be enough. Non-residents are also eligible to apply; they may be asked to submit some extra documents."
    },
    {
        "question": "I don’t have a PAN card yet. Can I still apply? ",
        "answer": "You will need a PAN card for most financial transactions, and an education loan is no exception. So, it is better that you apply as soon as possible for one so that you get enough time to compare different education loan options."
    },
    {
        "question": "I am going to study in the US next year. When should I start applying for a loan?",
        "answer": "You should start the loan process as soon as you get your admission letter. In fact, you can even begin a little earlier. Some lenders allow you to start the application process before you receive the admission letter, and they give final approval once the letter is submitted."
    },
    {
        "question": "I have already paid part of my tuition fees. Can I still apply for an education loan now?",
        "answer": "Yes, definitely! If you have already paid part of your tuition fee and want to take a loan for the rest of the fee, you can definitely do so. Just provide whatever documents the lender requires to, and you'll receive money as an educational loan."
    },
]





const FaqPage = () => {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Why Do Students in Faridabad Prefer Education Loans?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "If you are from sectors like 15, 17, 21C, Greenfield Colony, or near the YMCA University, you have probably seen a lot of students around you applying for education loans. It is not because they do not have options. It is because they want to be financially smart. Education loans these days are not limited to tuition rather, they also cover expenses like laptops, coaching classes, visa fees, exam fees, and even your living costs abroad. Many students in Faridabad prefer loans because they want to support their goals independently. You do not have to feel guilty about asking your parents for huge amounts or forcing them to break their savings. With banks and NBFCs giving 100% funding and flexible repayment options, taking a loan has become one of the most practical and empowering choices for students here."
                }
            },
            {
                "@type": "Question",
                "name": "What Documents Are Needed for an Education Loan in Faridabad?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Wherever you are going to pursue your studies, whether in India or abroad, the documents required for an education loan are more or less the same. If you have all your documents already, then it will spare you from that last-minute rush. Faridabad students mostly fall into trouble just because they don't have some documents or they're incomplete. So go through this checklist carefully to ensure that you are well-equipped: Documents Required for Applicants KYC Documents (Aadhar, PAN, Passport) Academic records (10th, 12th, degree marksheets) Admission letter from the university Fee structure of the course 2 passport-sized photographs Documents Required for Co-applicants Identity Proof (Aadhaar Card, PAN Card, etc.) Address Proof (Aadhaar, utility bill, rent agreement, etc.) Passport-size photos Asset ownership proof Proof of relation with applicant (birth certificate or passport) Proof of property ownership or bank statements (if needed) Documents Required for Collateral (Property/Mortgage) Property Title Deed Latest Property Tax Receipts Possession Letter NOC from the local authority"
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
                "name": "I'm from Faridabad and planning to study abroad. Can I get a 100% education loan?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, that is absolutely possible. Public and private banks may ask for margin money when applying for an education loan through them. But there are many NBFCs like Avance, InCred Finance and Auxilo that will provide 100% financing for your study abroad education. You will not have to pay anything from your pocket."
                }
            },
            {
                "@type": "Question",
                "name": "Which bank gives the lowest interest rate for education loans in Faridabad?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "In most cases, public banks are the best options if you want to get the lowest interest rates for an equated loan in Faridabad. Banks like SBI and Bank of Baroda are well-known for this."
                }
            },
            {
                "@type": "Question",
                "name": "Do I need to show collateral to get an education loan?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "This is not necessary in all cases. You will need collateral only if you are applying for a secured education loan. On the other hand, if it is an unsecured education loan, the lender will focus more on your academic record, your co-applicant's financial history and your future potential earnings after completing the program."
                }
            },
            {
                "@type": "Question",
                "name": "Can I apply for a loan before getting my admission letter?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "There are some lenders that offer conditional education loan offers. This means everything, like the process, will start before you get the admission letter, and the disbursal of money will happen once you get an unconditional offer letter from your university, which you applied to."
                }
            },
            {
                "@type": "Question",
                "name": "Do lenders in Faridabad require local address proof for education loan processing?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Some lenders may ask for local address proof or a current residence proof if you are applying through a branch in Faridabad. In case you are a local resident, your Aadhaar or utility bills will be enough. Non-residents are also eligible to apply; they may be asked to submit some extra documents."
                }
            },
            {
                "@type": "Question",
                "name": "I don't have a PAN card yet. Can I still apply?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You will need a PAN card for most financial transactions, and an education loan is no exception. So, it is better that you apply as soon as possible for one so that you get enough time to compare different education loan options."
                }
            },
            {
                "@type": "Question",
                "name": "I am going to study in the US next year. When should I start applying for a loan?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You should start the loan process as soon as you get your admission letter. In fact, you can even begin a little earlier. Some lenders allow you to start the application process before you receive the admission letter, and they give final approval once the letter is submitted."
                }
            },
            {
                "@type": "Question",
                "name": "I have already paid part of my tuition fees. Can I still apply for an education loan now?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, definitely! If you have already paid part of your tuition fee and want to take a loan for the rest of the fee, you can definitely do so. Just provide whatever documents the lender requires to, and you'll receive money as an educational loan."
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
