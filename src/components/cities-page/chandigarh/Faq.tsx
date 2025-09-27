import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "I got admission into Panjab University. Can I apply for an education loan right now?",
        "answer": "Yes, you should apply for an education loan right now. You should collect all the necessary documents so that you do not have to rush and make mistakes at the last minute. This may cause you to miss the deadline to pay the fees."
    },
    {
        "question": "Which banks in Chandigarh offer education loans without collateral?",
        "answer": "There are any options in Chandigarh for a collateral-free education loan. Many private banks and NBFCs like ICICI Bank, Avanse, InCred Finance, and Credila offer unsecured education loans. But you need to have a co-applicant, and your academics need to be strong."
    },
    {
        "question": "Can I apply for a loan before receiving an admit letter?",
        "answer": "In most cases, banks ask for an admission letter to proceed with your education loan application. However, there are some lenders that start the process pre-admission as well. The final disbursal happens when you receive an unconditional admission letter."
    },
    {
        "question": "Do lenders in Chandigarh offer loans for diploma or certificate courses?",
        "answer": "It is possible but the decision depends on the course and the lender. Some banks and NBFCs fund diploma, vocational, or short-term certificate programs if the course is from a recognized institute and leads to good career prospects. The loan amount and terms might be different from a full-time degree loan."
    },
    {
        "question": "Which bank gives the fastest education loan approval in Chandigarh?",
        "answer": "If you are looking for a faster approval, NBFCs are the best choice because their process is not lengthy. On the other hand, public sector banks have a lengthy process. While NBFCs normally take 10 to 15 days, public banks can take around 3 to 4 weeks. Private banks are also a good choice; they are not as fast as NBFCs but faster than public banks."
    },
    {
        "question": "Do I need to visit bank branches in Chandigarh, or can I apply online?",
        "answer": "Most of the things happen online these days. However, in some cases, you may need to visit the branch as well. With EpiCred, you can minimize your efforts and get your education loan disbursed in a short time without visiting the branch."
    },
    {
        "question": "I have already paid part of my tuition fees. Can I still apply for an education loan now?",
        "answer": "Yes, definitely! If you have already paid part of your tuition fee and want to take a loan for the rest of the fee, you can definitely do so. Just provide whatever documents the lender requires you to, and you'll receive money as an educational loan."
    },
    {
        "question": "I am going to study in the US next year. When should I start applying for a loan?",
        "answer": "You can start applying for your education loan as soon as you receive your admission letter. This will help you not rush at the last moment and take time to choose what is best for you."
    }
]






const FaqPage = () => {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Why Do Students in Chandigarh Prefer Education Loans?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "These days, even courses in India like B.Tech, MBBS, law, or MBA can cost anywhere from INR 5 lakhs to INR 25 lakhs or more. If you want to study abroad, it will easily cost you INR 30–50 lakhs depending on your university and country. Now add other costs like hostel or PG rent, food, travel, coaching, a decent phone or laptop, visa fees, and medical insurance. You get the idea. With all this, relying completely on family income or savings can be a huge stretch. This is why more and more students like you in Ahmedabad are turning to education loans."
                }
            },
            {
                "@type": "Question",
                "name": "What Documents Are Needed for an Education Loan in Chandigarh?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Now, let us talk about what you will need to actually apply. Having all your documents in place saves time and helps speed up the loan process. These are the documents that almost every lender asks for: From You (Student) Identity proof (Aadhaar, PAN, Passport) Academic records (10th, 12th, degree marksheets) Admission letter from the university Fee structure from the institution Two recent passport-sized photos From Your Co-applicant Aadhaar, PAN, and address proof Salary slips (last 3–6 months) if salaried ITR, business proof, balance sheet (if self-employed) Bank statements Document proving relationship with you (e.g., birth certificate) If Collateral is Needed Property documents (title/sale deed) Property tax receipts (latest) Society NOC or builder certificate Completion or possession letter"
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
                "name": "I got admission into Panjab University. Can I apply for an education loan right now?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, you should apply for an education loan right now. You should collect all the necessary documents so that you do not have to rush and make mistakes at the last minute. This may cause you to miss the deadline to pay the fees."
                }
            },
            {
                "@type": "Question",
                "name": "Which banks in Chandigarh offer education loans without collateral?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "There are any options in Chandigarh for a collateral-free education loan. Many private banks and NBFCs like ICICI Bank, Avanse, InCred Finance, and Credila offer unsecured education loans. But you need to have a co-applicant, and your academics need to be strong."
                }
            },
            {
                "@type": "Question",
                "name": "Can I apply for a loan before receiving an admit letter?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "In most cases, banks ask for an admission letter to proceed with your education loan application. However, there are some lenders that start the process pre-admission as well. The final disbursal happens when you receive an unconditional admission letter."
                }
            },
            {
                "@type": "Question",
                "name": "Do lenders in Chandigarh offer loans for diploma or certificate courses?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "It is possible but the decision depends on the course and the lender. Some banks and NBFCs fund diploma, vocational, or short-term certificate programs if the course is from a recognized institute and leads to good career prospects. The loan amount and terms might be different from a full-time degree loan."
                }
            },
            {
                "@type": "Question",
                "name": "Which bank gives the fastest education loan approval in Chandigarh?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "If you are looking for a faster approval, NBFCs are the best choice because their process is not lengthy. On the other hand, public sector banks have a lengthy process. While NBFCs normally take 10 to 15 days, public banks can take around 3 to 4 weeks. Private banks are also a good choice; they are not as fast as NBFCs but faster than public banks."
                }
            },
            {
                "@type": "Question",
                "name": "Do I need to visit bank branches in Chandigarh, or can I apply online?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Most of the things happen online these days. However, in some cases, you may need to visit the branch as well. With EpiCred, you can minimize your efforts and get your education loan disbursed in a short time without visiting the branch."
                }
            },
            {
                "@type": "Question",
                "name": "I have already paid part of my tuition fees. Can I still apply for an education loan now?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, definitely! If you have already paid part of your tuition fee and want to take a loan for the rest of the fee, you can definitely do so. Just provide whatever documents the lender requires you to, and you'll receive money as an educational loan."
                }
            },
            {
                "@type": "Question",
                "name": "I am going to study in the US next year. When should I start applying for a loan?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You can start applying for your education loan as soon as you receive your admission letter. This will help you not rush at the last moment and take time to choose what is best for you."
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
