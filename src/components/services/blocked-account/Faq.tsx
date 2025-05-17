import FaqAccordion from '../common/FaqServices';

export const faqDataBlockedAccount = [
    {
      question: "Can I get my money back if my visa is rejected?",
      answer:
        "Yes! If your visa application is rejected, you will be refunded the full amount from your Blocked Account.",
    },
    {
      question: "Can I open a Blocked Account if I am already in Germany?",
      answer:
        "Yes, you can open a Blocked Account in Germany if you're already there and a citizen of countries like the USA, Australia, Canada, Israel, Japan, New Zealand, or South Korea. You can open it online or by visiting a local bank.",
    },
    {
      question: "Can I deposit more than the required amount?",
      answer:
        "Yes! €11,904 is only the minimum required. You can deposit more if you'd like to show additional financial stability.",
    },
    {
      question: "Should I close the account after my studies?",
      answer:
        "Some providers automatically close the Blocked Account after you graduate. If needed, you can close it earlier by obtaining a Blocked Account Release document from the authorities.",
    },
    {
      question: "What is the minimum amount required for a Blocked Account for Germany?",
      answer:
        "You must transfer a minimum of EUR 11,172 to open a Blocked Account, though the amount may vary. Always check with the German embassy or consulate for the most current figure.",
    },
    {
      question: "How to transfer money to the Blocked Account in Germany?",
      answer:
        "You can transfer money via international wire transfer from your bank in your home country to the Blocked Account.",
    },
    {
      question: "Can I use the money in Blocked Account to pay tuition fees?",
      answer:
        "No, the Blocked Account funds are for covering living expenses such as accommodation, transport, and daily needs—not for tuition.",
    },
    {
      question: "How much money can I withdraw from a German Blocked Account?",
      answer:
        "Students can withdraw up to €931 per month. This amount is first transferred to your German current account before you can access it.",
    },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is Blocked account?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A Blocked Account in Germany, also known as 'Sperrkonto' is required to prove that applicants have enough financial resources to sustain their living expenses. The account 'blocks' a certain amount of funds as directed by German authorities. You can make monthly withdrawals up to a specified limit from the account. It is usually opened for one- two years, but applicants can apply for an extension. A blocked account is one of the best ways of proving your financial means to German authorities. The main advantage of using a blocked account is its reliability and universal acceptance."
      }
    },
    {
      "@type": "Question",
      "name": "Who Need A Blocked Account?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The first step is to figure out if you need a blocked account. A blocked account may be necessary for the following group of people to prove German authorities that they can survive in the country for a minimum duration of 12 months\n\nInternational students\nJob seeking individuals\nVisa for vocational training or an apprenticeship\nVisa for German language training\nVisa for the recognition of foreign academic and professional qualifications\nAu-pair"
      }
    },
    {
      "@type": "Question",
      "name": "How To Open A Blocked Account With Epicred?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The first step is to figure out if you need a blocked account. A blocked account may be necessary for the following group of people to prove German authorities that they can survive in the country for a minimum duration of 12 months\n\n1. Fill Out Your Details\nProvide your basic information to help us understand your needs.\n\n2. One-On-One-Consultancy.\nSubmit your request to get personalized advice from our experts.\n\n3. Experts Reach Out\nOur team will contact you shortly to schedule your consultation."
      }
    },
    {
      "@type": "Question",
      "name": "What Is The Required Amount For A Blocked Account?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "German authorities have established the required amount for opening a blocked account. For international students applying for a visa, the law mandates a deposit of €11,904. This amount is necessary to meet the visa requirements. This is changed by authorities regularly according to inflation. The calculation of the amount refers to the estimated annual cost of living for students in Germany according to the Federal Training Assistance Act (BAföG). The mentioned amount of €11,904 is only the minimum amount required for a Blocked Account. Students can add funds to their blocked accounts for future use."
      }
    },
    {
      "@type": "Question",
      "name": "How Much Time Does It Take To Open A Blocked Account?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Opening a German Blocked Account is quite a swift process. Verification and opening of a Blocked Account can take anywhere between 1hour- 24 hours only. The blocked account application process may take anywhere from one to six weeks. To avoid delays, it's important to begin the application well in advance. After receiving confirmation from the bank, you can begin your German Visa Application."
      }
    },
    {
      "@type": "Question",
      "name": "How Do I Activate My Blocked Account In Germany",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "After you arrive in Germany, you need to:\n\nApply for a German residence permit, also known as Ausländerbehörde within three months of entering Germany.\nYou must open a current account in Germany with your registered address certificate. You can open the current account with the same bank or a new one.\nNow you can receive monthly transfer from your Blocked Account.\nIt is important to note that if you decide to wait to open a current account until after you have moved to Germany, you will not be able to access the funds in your Blocked Account. It is best to carry extra cash for a couple of weeks to get by in Germany. Moving to another country is hectic but our expert consultants are here to guide you at every step. Consult with EpiCred today for a personally tailored, smooth experience of moving abroad."
      }
    },
    {
      "@type": "Question",
      "name": "Can I Withdraw Money From A Blocked Account",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, you can withdraw funds from the blocked account once you move to Germany. The monthly withdrawal amount is limited to 992 Euros according to regulations. The specifically set amount of money flows from your German Blocked Account to your German current bank account every month. Once the money enters your current account, you can access it. In case you had deposited more than the minimum payment in your German Blocked Account, your monthly withdrawal limit also increases. It is important to note that not all providers allow you to deposit more than the minimum amount."
      }
    },
    {
      "@type": "Question",
      "name": "How To Choose A Blocked Account After Finishing My Studies?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Closing a Blocked Account is hassle-free. Some providers close your Blocked Account automatically after you graduate. The entire amount of the Blocked Account is usually paid out by the time.\n\nTo close the blocked account, the blocking notice must be lifted. This can only be done with the agreement of the account beneficiary (the mission abroad or the foreigners authority).\n\nHowever, if you need to close your Blocked Account early here are the required documents you will need:\n\nBlocked Account Release Document or Deblock Letter: It is an official document issued by German authorities authorising the closure of your Blocked Account. This is to ensure that your account can be legally closed.\nProof of Bank details for return of funds: The remainder of funds are transferred to the applicant’s own bank account."
      }
    },
    {
      "@type": "Question",
      "name": "Can I get my money back if my visa is rejected?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! If your visa application is rejected, you will be refunded the full amount from your Blocked Account."
      }
    },
    {
      "@type": "Question",
      "name": "Can I open a Blocked Account if I am already in Germany?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, you can open a Blocked Account in Germany if you're already there and a citizen of countries like the USA, Australia, Canada, Israel, Japan, New Zealand, or South Korea. You can open it online or by visiting a local bank."
      }
    },
    {
      "@type": "Question",
      "name": "Can I deposit more than the required amount?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! €11,904 is only the minimum required. You can deposit more if you'd like to show additional financial stability."
      }
    },
    {
      "@type": "Question",
      "name": "Should I close the account after my studies?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Some providers automatically close the Blocked Account after you graduate. If needed, you can close it earlier by obtaining a Blocked Account Release document from the authorities."
      }
    },
    {
      "@type": "Question",
      "name": "What is the minimum amount required for a Blocked Account for Germany?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You must transfer a minimum of EUR 11,172 to open a Blocked Account, though the amount may vary. Always check with the German embassy or consulate for the most current figure."
      }
    },
    {
      "@type": "Question",
      "name": "How to transfer money to the Blocked Account in Germany?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can transfer money via international wire transfer from your bank in your home country to the Blocked Account."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use the money in Blocked Account to pay tuition fees?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No, the Blocked Account funds are for covering living expenses such as accommodation, transport, and daily needs—not for tuition."
      }
    },
    {
      "@type": "Question",
      "name": "How much money can I withdraw from a German Blocked Account?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Students can withdraw up to €931 per month. This amount is first transferred to your German current account before you can access it."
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
      <FaqAccordion data={faqDataBlockedAccount} />
    </div>
  );
};

export default FaqPage;