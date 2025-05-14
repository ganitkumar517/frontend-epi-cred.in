import FaqAccordion from '../common/FaqServices';

const faqData = [
    {
      question: "How to get a Forex card for studying abroad?",
      answer:
        "Many banks in India offer Forex Cards. You can apply online through the bank's website or offline by visiting a branch. Provide the necessary documents, and you’ll receive the card within 7 days.",
    },
    {
      question: "Which Forex card is best for students?",
      answer:
        "The best Forex card depends on individual needs. A single currency card may suit some students, while others may prefer a multicurrency card for flexibility. Choose based on your travel and usage requirements.",
    },
    {
      question: "Is a Forex card useful for students?",
      answer:
        "Yes, a Forex card is highly useful for students going abroad. It offers benefits such as enhanced security, protection from currency rate fluctuations, and convenience for international transactions.",
    },
    {
      question: "How do I check the balance on my Forex card?",
      answer:
        "You can check your Forex card balance online through the bank’s net banking portal or mobile app, or by contacting the bank’s customer care service.",
    },
    {
      question: "Can I withdraw money from my Forex card?",
      answer:
        "Yes, you can withdraw cash from international ATMs that accept your card’s network (Visa, MasterCard, etc.). Note that ATM withdrawal charges and currency conversion fees may apply. Always check the daily limit and use secure ATMs.",
    },
    {
      question: "Are there any charges for using a Forex card at POS terminals abroad?",
      answer:
        "Yes, using a Forex card at POS terminals abroad may incur transaction fees ranging from 1% to 3% depending on the card issuer. Currency conversion charges may also apply if the transaction is in a different currency. Always check the card’s fee structure.",
    },
    {
      question: "What to do if I lose my Forex card?",
      answer:
        "Immediately contact the card issuer’s customer care to block the card and prevent misuse. Most Forex card providers offer 24/7 support for such emergencies.",
    },
    {
      question: "How long is the Forex card for Indian students valid?",
      answer:
        "Forex cards for Indian students are typically valid for 3 to 5 years. The expiry date is printed on the card. If it expires with funds still on it, you can transfer the balance to a new card or request a refund.",
    },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Why is a Student Forex Card?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You're probably already acquainted with debit and credit card fees for international transactions. Imagine if you had a debit card that worked just like your debit card when you got to your study-abroad destination. You had the privilege of making transactions internationally with no extra fees. This is what a student Forex card does by facilitating your finances while studying abroad. If we put this into simple words, a Forex card is basically a prepaid card loaded with a specific amount in various currencies. These cards are widely accepted at hotels, shops, restaurants, and as well as for cash withdrawals from ATMs abroad. One of the prime advantages of a student Forex card is its excellent security. Students usually have to deal with cash loss or maybe theft during their stay abroad. So if you have a Forex card, there is no reason to worry about it."
      }
    },
    {
      "@type": "Question",
      "name": "How to Apply For Forex Card",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "1. Choose Right Forex Card\nCompare different Forex Card based on Features, Fees, exchanges rates and security. Decide whether you need a single-currency or multi-currency card.\n2. Check Eligibility\nMost banks have basic eligibility criteria like:You should be an Indian residentYou must have a valid passportYou must be travelling abroad for education, tourism, or business\n3. Required Documents\nYou will need a list of specific documents to apply for a Forex Card.\n4. Apply For The Forex Card\nPick the card that suits your needs, with benefits like high credit limits and cashback rewards.\n5. Load Money Into the Card\nYou can apply in two ways:Online Application or Offline(Bank Branch)\n6. Activate & Set PIN\nOnce you receive the card, you must activate it by following the instructions provided. Set a secure PIN through net banking, mobile banking, or an ATM."
      }
    },
    {
      "@type": "Question",
      "name": "Why Choose EpiCred for Your Forex Card?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Seamless Currency Exchange, Secure Transactions, and Student-Friendly Benefits\nEasy Comparison\nWe help you compare different Forex Cards from trusted banks to find the most suitable one for you.\nTrusted Partners\nWe work with reliable partrners like Niyo, WSFX, HDFC, and ICICI to give you good options.\nHome Delivery\nAfter you choose your card, we make sure it gets delivered to your home.\nSupport\nWe are here to help you every step of the way to make your study abroad experience seamless."
      }
    },
    {
      "@type": "Question",
      "name": "How To Use Forex Card?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The answer is simple. See, a Forex card functions just like credit card. It is just that it has got some extra features like you can use it for foreign currency. What more? You can withdraw money from ATMs as well. So, whenever you need cash just use it. But here is a thing: do not overuse it. Watch your expenses because if you overspend and fail to repay the money withing the time given by the bank, that will drastically impact your CIBIL score. Remember, Forex Card is for your help not to upgrade your lifestyle."
      }
    },
    {
      "@type": "Question",
      "name": "How to get a Forex card for studying abroad?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Many banks in India offer Forex Cards. You can apply online through the bank's website or offline by visiting a branch. Provide the necessary documents, and you’ll receive the card within 7 days."
      }
    },
    {
      "@type": "Question",
      "name": "Which Forex card is best for students?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The best Forex card depends on individual needs. A single currency card may suit some students, while others may prefer a multicurrency card for flexibility. Choose based on your travel and usage requirements."
      }
    },
    {
      "@type": "Question",
      "name": "Is a Forex card useful for students?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, a Forex card is highly useful for students going abroad. It offers benefits such as enhanced security, protection from currency rate fluctuations, and convenience for international transactions."
      }
    },
    {
      "@type": "Question",
      "name": "How do I check the balance on my Forex card?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can check your Forex card balance online through the bank’s net banking portal or mobile app, or by contacting the bank’s customer care service."
      }
    },
    {
      "@type": "Question",
      "name": "Can I withdraw money from my Forex card?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, you can withdraw cash from international ATMs that accept your card’s network (Visa, MasterCard, etc.). Note that ATM withdrawal charges and currency conversion fees may apply. Always check the daily limit and use secure ATMs."
      }
    },
    {
      "@type": "Question",
      "name": "Are there any charges for using a Forex card at POS terminals abroad?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, using a Forex card at POS terminals abroad may incur transaction fees ranging from 1% to 3% depending on the card issuer. Currency conversion charges may also apply if the transaction is in a different currency. Always check the card’s fee structure."
      }
    },
    {
      "@type": "Question",
      "name": "What to do if I lose my Forex card?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Immediately contact the card issuer’s customer care to block the card and prevent misuse. Most Forex card providers offer 24/7 support for such emergencies."
      }
    },
    {
      "@type": "Question",
      "name": "How long is the Forex card for Indian students valid?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Forex cards for Indian students are typically valid for 3 to 5 years. The expiry date is printed on the card. If it expires with funds still on it, you can transfer the balance to a new card or request a refund."
      }
      }

  ]}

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
      <FaqAccordion data={faqData} />
    </div>
  );
};

export default FaqPage;