import FaqAccordion from '../common/FaqServices';

const faqDataGIC = [
    {
      question: "What is a good time to buy a GIC in Canada?",
      answer:
        "If you are a student, the best time to purchase a GIC is before applying for a student visa. A GIC of CAD 20,635 is a required part of your visa application.",
    },
    {
      question: "What documents are required to open a GIC account?",
      answer:
        "You need to provide a copy of your passport and PAN card, a university offer or acceptance letter, and proof of enrollment at a designated learning institution in Canada.",
    },
    {
      question: "Can I access the funds in my GIC account before the end of the term?",
      answer:
        "It depends on the type of GIC. A non-cashable GIC locks your funds until maturity, while a cashable GIC allows withdrawals (with possible limitations). Equity-linked GICs have different access rules based on market performance.",
    },
    {
      question: "How much money do I need to deposit into a GIC account?",
      answer:
        "You usually need to deposit at least CAD 20,635 into your GIC account. This amount is paid out in installments throughout the year to support your living expenses in Canada.",
    },
    {
      question: "Which banks in Canada give GIC accounts for international students?",
      answer:
        "Popular banks that offer GIC accounts to international students include ICICI Bank Canada, Scotiabank, SBI Canada Bank, CIBC, and Royal Bank of Canada.",
    },
    {
      question: "How long does it take to receive a GIC certificate after transferring funds?",
      answer:
        "The timeline depends on the bank, but typically it takes 3 to 4 days. To speed up the process, you can reach out to EpiCred for assistance.",
    },
    {
      question: "Do I earn interest on my GIC deposit?",
      answer:
        "Yes, you earn a fixed interest rate on your GIC deposit, but the amount is usually small due to the short term of the deposit.",
    },
    {
      question: "Can I transfer my GIC funds to another bank after arriving in Canada?",
      answer:
        "No, the GIC must remain with the original bank until all scheduled payments are completed. After that, you can transfer the remaining funds.",
    },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is GIC?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A GIC (Guaranteed Investment Certificate) is a financial instrument required by Canadian immigration authorities to prove sufficient funds for your studies. We help Indian students secure their GICs quickly and easily. Get expert advice, fast processing, and comprehensive support throughout the application process. Apply now and start your Canadian adventure."
      }
    },
    {
      "@type": "Question",
      "name": "Why is a GIC Account Required?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If you are an Indian student studying in Canada, you need to have a GIC account, particularly if you are a candidate for the Student Direct Stream (SDS) program. Let us understand why it is so necessary to have a GIC account:\n\nFinancial Stability\nThe GIC is a guarantee to the Canadian government that students have enough money to support themselves while studying in Canada.\n\nVisa Application Requirement\nFor Indian students seeking a study permit under the SDS program, the submission of a GIC certificate is a requirement.\n\nOrderly Fund Disbursement\nOnce you arrive in Canada, you will receive an initial lump sum that is usually around CAD 2000, and you get the remaining balance in monthly instalments.\n\nFaster Processing\nIt streamlines the study permit process. The Canadian government prioritizes requests from students who submit evidence of financial capability in the form of a GIC."
      }
    },
    {
      "@type": "Question",
      "name": "How To Transfer Funds To GIC Account From India?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Get the Bank’s Wire Transfer Details\nBank name and address\nSWIFT code (for international transfers)\nAccount number (where you need to send the funds)\nYour unique reference number (if applicable)\n\nInitiate the Wire Transfer\nVisit your local bank or use net banking\nProvide the bank with the wire transfer details\nEnsure correct entry of SWIFT code & reference number\nConfirm charges and transfer timeline\n\nTrack the Transfer\nAsk for a receipt or confirmation number\nCheck with your bank for processing status\nTrack using reference or SWIFT message ID\nKeep proof for future reference\n\nConfirmation from GIC Bank\nYou’ll receive an email once funds are received\nDownload the GIC certificate from your bank portal\nUse this certificate for visa application\nContact support if confirmation is delayed"
      }
    },
    {
      "@type": "Question",
      "name": "How To Choose The Right Canadian GIC?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You are going far from your home and loved ones to study, and money is your only friend at your new place. The Canadian Guaranteed Investment Certificate takes care of all your expenses and is an excellent support for you financially. Use the tips below to choose the right GIC Canada.\n\nCheck for a bank that is well established in Canada and has various branches so that you do not have to worry about the services.\nDifferent banks will release your funds differently. Choose a bank that has more convenient and flexible rules to disburse your funds.\nGICs do not typically give high interest rates, but yes, if you are getting a better deal, go for it. There are some banks that will give you slightly higher interest rates.\nWe understand that going through this process could be hectic for you, and you may need assistance in this. EpiCred can assist you in this process of acquiring your GIC. When you connect with us, we will work with you in finding expert advice and continual support. We can offer ease of this process and you will have your GIC in the least amount of time. So if you are a student planning to study in Canada and you need a hand with the process of GIC, reach out to us today."
      }
    },
    {
      "@type": "Question",
      "name": "What is a good time to buy a GIC in Canada?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If you are a student, the best time to purchase a GIC is before applying for a student visa. A GIC of CAD 20,635 is a required part of your visa application."
      }
    },
    {
      "@type": "Question",
      "name": "What documents are required to open a GIC account?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You need to provide a copy of your passport and PAN card, a university offer or acceptance letter, and proof of enrollment at a designated learning institution in Canada."
      }
    },
    {
      "@type": "Question",
      "name": "Can I access the funds in my GIC account before the end of the term?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It depends on the type of GIC. A non-cashable GIC locks your funds until maturity, while a cashable GIC allows withdrawals (with possible limitations). Equity-linked GICs have different access rules based on market performance."
      }
    },
    {
      "@type": "Question",
      "name": "How much money do I need to deposit into a GIC account?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You usually need to deposit at least CAD 20,635 into your GIC account. This amount is paid out in installments throughout the year to support your living expenses in Canada."
      }
    },
    {
      "@type": "Question",
      "name": "Which banks in Canada give GIC accounts for international students?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Popular banks that offer GIC accounts to international students include ICICI Bank Canada, Scotiabank, SBI Canada Bank, CIBC, and Royal Bank of Canada."
      }
    },
    {
      "@type": "Question",
      "name": "How long does it take to receive a GIC certificate after transferring funds?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The timeline depends on the bank, but typically it takes 3 to 4 days. To speed up the process, you can reach out to EpiCred for assistance."
      }
    },
    {
      "@type": "Question",
      "name": "Do I earn interest on my GIC deposit?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, you earn a fixed interest rate on your GIC deposit, but the amount is usually small due to the short term of the deposit."
      }
    },
    {
      "@type": "Question",
      "name": "Can I transfer my GIC funds to another bank after arriving in Canada?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No, the GIC must remain with the original bank until all scheduled payments are completed. After that, you can transfer the remaining funds."
      }
    }
  ]
};

const FaqPage = () => {
  return (
    <div className="mt-16">
      <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
        Frequently Asked
        <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
      </h2>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FaqAccordion data={faqDataGIC} />
    </div>
  );
};

export default FaqPage;