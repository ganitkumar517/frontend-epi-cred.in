import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "I live in Gomti Nagar. Can I get an education loan without visiting the bank?",
        "answer": "Yes, you can. Most banks and NBFCs have gone online recently. This means you can submit your application online and upload all your documents. EpiCred can help you in this process to make things easier for you and even get the best deal."
    },
    {
        "question": "Do I need to show property as security for the loan?",
        "answer": "This is not necessary. You do not need to show property papers for an education loan until it is a secured education loan. Unsecured loans do not have collateral requirements."
    },
    {
        "question": "Which banks in Lucknow offer the lowest interest rates for education loans?",
        "answer": "Public sector banks like SBI and Bank of Baroda generally offer lower interest rates. They also provide special offers for select institutions. But sometimes NBFCs like Credila or Avanse can offer better deals based on your profile. It is best to compare your options before choosing."
    },
    {
        "question": "I’m going abroad for my Master’s. What’s the maximum loan amount I can get?",
        "answer": "If you are going abroad, you can get up to 2cr. But the exact amount will depend on different scenarios. If it is a public sector bank, you may need collateral for higher amounts, like more than INR 20 lakhs. In case you are taking an education loan from an NBFC, you can get 100% financing without any collateral, but the interest rate will be slightly higher."
    },
    {
        "question": "I have received a conditional offer letter. So, can I still apply for an education loan or not?",
        "answer": "You can definitely apply for an education loan with a conditional offer letter because there are some banks and NBFCs that start the loan process pre-admission. The disbursement will happen only if you get an unconditional offer letter after that."
    },
    {
        "question": "Does CIBIL score matter for student loans?",
        "answer": "CIBIL score of your co-applicant matters if you are taking an unsecured education loan. In unsecured education loans, as you do not pledge any collateral, lenders see your academic records and the potential for earning after the particular program. But one more thing they look into is your co-applicant's financial history, and a good CIBIL score of a co-applicant can really increase your chances of getting an education loan approved."
    },
    {
        "question": "I don’t have a PAN card yet. Can I still apply?",
        "answer": "You will need a PAN card for most financial transactions, and an education loan is no exception. So, it is better that you apply as soon as possible for one so that you get enough time to compare different education loan options."
    },

]

const FaqPage = () => {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Why Do Students in Lucknow Prefer Education Loans?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "If you live in areas like Gomti Nagar, Hazratganj, Aliganj, or Indira Nagar, you have probably heard people around you talk about education loans. It is very common now. Your classmates, your seniors, maybe even your cousins have taken one. The reason is simple: good education comes with a cost, whether you stay in India or go abroad. Even if you are planning to study in Lucknow itself, at places like IIM Lucknow or Amity or BBAU, you will still have expenses. You need money for college fees, books, transport, hostel, and more. Add in coaching fees or application charges, and it is no longer a small amount. An education loan helps cover these things, not just the tuition fee. Some loans also include money for travel, food, and even gadgets like a laptop, which is very useful for students today. The best part is that you do not need to limit yourself."
                }
            },
            {
                "@type": "Question",
                "name": "What Documents Are Needed for an Education Loan in Lucknow?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Let us talk about the paperwork now. This is something you will have to deal with no matter which loan you choose. It is better to start collecting the documents early, especially if you are applying close to your admission deadline. Banks will look at your academic background, your admission status, and your co-applicant's ability to repay the loan. Documents from You (the Student) Aadhaar card, PAN card, or Passport Marksheets of Class 10, 12, and graduation Admission letter from the university or college Detailed fee structure from the college Two recent passport-sized photos Documents Required for Co-applicants Aadhaar card, PAN card, and address proof If salaried: Salary slips (last 3–6 months), last 2–3 years ITR, Form 16, bank statements If self-employed: ITR for past 2–3 years, business registration, balance sheets (if available) Proof of your relationship with the co-applicant (such as your birth certificate) Collateral Documents (only if the bank asks) Property documents (title/sale deed) Property tax receipts (latest) Society NOC or builder certificate Completion or possession letter"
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
                "name": "I live in Gomti Nagar. Can I get an education loan without visiting the bank?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, you can. Most banks and NBFCs have gone online recently. This means you can submit your application online and upload all your documents. EpiCred can help you in this process to make things easier for you and even get the best deal."
                }
            },
            {
                "@type": "Question",
                "name": "Do I need to show property as security for the loan?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "This is not necessary. You do not need to show property papers for an education loan until it is a secured education loan. Unsecured loans do not have collateral requirements."
                }
            },
            {
                "@type": "Question",
                "name": "Which banks in Lucknow offer the lowest interest rates for education loans?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Public sector banks like SBI and Bank of Baroda generally offer lower interest rates. They also provide special offers for select institutions. But sometimes NBFCs like Credila or Avanse can offer better deals based on your profile. It is best to compare your options before choosing."
                }
            },
            {
                "@type": "Question",
                "name": "I'm going abroad for my Master's. What's the maximum loan amount I can get?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "If you are going abroad, you can get up to 2cr. But the exact amount will depend on different scenarios. If it is a public sector bank, you may need collateral for higher amounts, like more than INR 20 lakhs. In case you are taking an education loan from an NBFC, you can get 100% financing without any collateral, but the interest rate will be slightly higher."
                }
            },
            {
                "@type": "Question",
                "name": "I have received a conditional offer letter. So, can I still apply for an education loan or not?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You can definitely apply for an education loan with a conditional offer letter because there are some banks and NBFCs that start the loan process pre-admission. The disbursement will happen only if you get an unconditional offer letter after that."
                }
            },
            {
                "@type": "Question",
                "name": "Does CIBIL score matter for student loans?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "CIBIL score of your co-applicant matters if you are taking an unsecured education loan. In unsecured education loans, as you do not pledge any collateral, lenders see your academic records and the potential for earning after the particular program. But one more thing they look into is your co-applicant's financial history, and a good CIBIL score of a co-applicant can really increase your chances of getting an education loan approved."
                }
            },
            {
                "@type": "Question",
                "name": "I don't have a PAN card yet. Can I still apply?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You will need a PAN card for most financial transactions, and an education loan is no exception. So, it is better that you apply as soon as possible for one so that you get enough time to compare different education loan options."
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
