import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "I got admission into a university abroad. Can I get a loan without collateral?",
        "answer": "Yes, that is possible. You need a high amount when it comes to studying abroad. There are two types of first, public banks, but they ask for collateral for high amounts. But NBFCs, on the other hand, are flexible; they can fund 100% cost of study without any collateral, you just need to have a co-applicant."
    },
    {
        "question": "I'm still waiting for my admission letter. Can I start the loan process now?",
        "answer": "You can still get a conditional approval. There are many banks and NBFCs that start the process of an education loan even before the offer letter. The disbursement will happen after you get an unconditional letter from the university."
    },
    {
        "question": "What if my co-applicant has a low CIBIL score? Will I still get the loan?",
        "answer": "A low CIBIL score can affect loan approval, especially for unsecured loans. But some lenders are more flexible than others. You might need to either provide collateral or add another co-applicant with a stronger profile."
    },
    {
        "question": "Do I need to go to Mumbai or Delhi to get better loan offers? Or can I apply from Nagpur itself?",
        "answer": "You do not need to go anywhere. All major banks and NBFCs operate in Nagpur, and with EpiCred, the entire process can be handled online. We bring the best offers to you."
    },
    {
        "question": "Is it possible to get an education loan in Nagpur without even visiting a bank?",
        "answer": "With EpiCred's support, you can definitely get your education loan approved without stepping out of the house. We take care of the entire process so you can relax and wait for the disbursement."
    },
    {
        "question": "My father is self-employed. Can I still get a loan if we don't have fixed monthly income slips?",
        "answer": "Yes, you can still apply. Even if your father is self-employed and does not have a fixed salary, lenders will look at other documents like his ITR (last 2-3 years), business proof, and bank statements. As long as his income is steady and can support the loan, you should be fine. If you are confused about the paperwork, EpiCred can help you out at every step."
    },
    {
        "question": "Will the loan cover my visa and travel expenses too?",
        "answer": "If you are going abroad for your studies, lenders will cover your visa and travel expenses as well."
    },
    {
        "question": "I have already paid part of my tuition fees. Can I still apply for an education loan now?",
        "answer": "Do not worry, you can still apply. The loan amount can be adjusted accordingly. It's better to apply as early as possible, but if you've already paid, you can still get an education loan for the remaining amount."
    }
]





const FaqPage = () => {

    const faqSchema = { 
  "@context": "https://schema.org", 
  "@type": "FAQPage", 
  "mainEntity": [
    { 
    "@type": "Question", 
    "name": "Why Do Students in Nagpur Prefer Education Loans?", 
    "acceptedAnswer": { 
      "@type": "Answer", 
      "text": "You might be from places like Dharampeth, Ramdaspeth, Civil Lines, or even Wardha Road but no matter where you are from, if you are planning to study at top universities, you already know how costly things are. Colleges ask for lakhs in tuition fees, hostels cost a large sum, and if you are planning to study abroad, then add travel and currency expenses too.  Most families can not manage such large amounts easily. That is why many students like you are choosing education loans. These loans take care of your financial load so that you can focus on your studies, not money problems. And once you start earning, you repay it in easy EMIs. The best part is that education loans today are super flexible. You can get a loan with or without collateral, depending on your profile and the course you are applying to." 
    } 
  },
  { 

    "@type": "Question", 

    "name": "What Documents Are Needed for an Education Loan in Nagpur?", 

    "acceptedAnswer": { 

      "@type": "Answer", 

      "text": "Now let us talk about documents because this is where most students mess up or get delayed. Be it planning to study in India or abroad, lenders usually ask for a very similar set of documents. Honestly, if you already have these ready, you will move faster in the process and won’t need to run around at the last minute. So before you apply, just go through this list once and keep everything in place. This is a checklist of documents: Documents You Will Need as the Applicant Your Aadhaar Card, PAN Card, and Passport Marksheets (10th, 12th, and graduation, if applicable)  Admission letter from the college/university Fee structure of the course  2 passport-sized photographs  Documents Your Co-applicant Will Need Aadhaar Card and PAN Card Address Proof (Aadhaar, utility bill, rent agreement, etc.)  Passport-size photos Proof of relationship with you (like your birth certificate or their name on your passport) Income proof (for salaried):  Salary slips (last 3–6 months) ITRs (last 2–3 years)  Form 16 Bank statement (last 6 months) Income proof (for business owners):  ITRs (last 2–3 years) Business registration or license  Extra Documents (Only If You are Giving Collateral) Title deed or sale agreement of the property Latest property tax receipt No Objection Certificate (NOC) from society/builder Completion certificate or possession letter" 

    } 

  },{ 

    "@type": "Question", 

    "name": "How to Apply for an Education Loan through EpiCred?", 

    "acceptedAnswer": { 

      "@type": "Answer", 

      "text": "Submit your enquiry via form or contact Get a callback from our expert  Upload/collect your documents  We compare lenders and find the best deal  We will submit your application  Loan gets sanctioned and disbursed" 

    } 

  },{ 

    "@type": "Question", 

    "name": "I got admission into a university abroad. Can I get a loan without collateral?", 

    "acceptedAnswer": { 

      "@type": "Answer", 

      "text": "Yes, that is possible. You need a high amount when it comes to studying abroad. There are two types of first, public banks, but they ask for collateral for high amounts. But NBFCs, on the other hand, are flexible; they can fund 100% cost of study without any collateral, you just need to have a co-applicant." 

    } 

  },{ 

    "@type": "Question", 

    "name": "I'm still waiting for my admission letter. Can I start the loan process now?", 

    "acceptedAnswer": { 

      "@type": "Answer", 

      "text": "You can still get a conditional approval. There are many banks and NBFCs that start the process of an education loan even before the offer letter. The disbursement will happen after you get an unconditional letter from the university." 

    } 

  },{ 

    "@type": "Question", 

    "name": "What if my co-applicant has a low CIBIL score? Will I still get the loan?", 

    "acceptedAnswer": { 

      "@type": "Answer", 

      "text": "A low CIBIL score can affect loan approval, especially for unsecured loans. But some lenders are more flexible than others. You might need to either provide collateral or add another co-applicant with a stronger profile." 

    } 

  },{ 

    "@type": "Question", 

    "name": "Do I need to go to Mumbai or Delhi to get better loan offers? Or can I apply from Nagpur itself?", 

    "acceptedAnswer": { 

      "@type": "Answer", 

      "text": "You do not need to go anywhere. All major banks and NBFCs operate in Nagpur, and with EpiCred, the entire process can be handled online. We bring the best offers to you." 

    } 

  },{ 

    "@type": "Question", 

    "name": "Is it possible to get an education loan in Nagpur without even visiting a bank?", 

    "acceptedAnswer": { 

      "@type": "Answer", 

      "text": "With EpiCred's support, you can definitely get your education loan approved without stepping out of the house. We take care of the entire process so you can relax and wait for the disbursement." 

    } 

  },{ 

    "@type": "Question", 

    "name": "My father is self-employed. Can I still get a loan if we don't have fixed monthly income slips?", 

    "acceptedAnswer": { 

      "@type": "Answer", 

      "text": "Yes, you can still apply. Even if your father is self-employed and does not have a fixed salary, lenders will look at other documents like his ITR (last 2-3 years), business proof, and bank statements. As long as his income is steady and can support the loan, you should be fine. If you are confused about the paperwork, EpiCred can help you out at every step." 

    } 

  },{ 

    "@type": "Question", 

    "name": "Will the loan cover my visa and travel expenses too?", 

    "acceptedAnswer": { 

      "@type": "Answer", 

      "text": "If you are going abroad for your studies, lenders will cover your visa and travel expenses as well." 

    } 

  },{ 

    "@type": "Question", 

    "name": "I have already paid part of my tuition fees. Can I still apply for an education loan now?", 

    "acceptedAnswer": { 

      "@type": "Answer", 

      "text": "Do not worry, you can still apply. The loan amount can be adjusted accordingly. It's better to apply as early as possible, but if you've already paid, you can still get an education loan for the remaining amount." 

    } 

  }
] 
} ;

 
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
