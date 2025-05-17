import FaqAccordion from '../common/FaqServices';

const sampleFaqs = [
    {
        question: 'Can students get a credit card in the USA?',
        answer:
          'Yes, international students can get a credit card in the USA, and it offers several benefits, such as building a U.S. credit history and managing expenses.',
      },
      {
        question: 'Which is the best credit card for students in the USA?',
        answer:
          'Discover it® Student Chrome: Best for Simplicity and value.\nCapital One Savor Student Cash Rewards Credit Card: Best for Going out & staying in.',
      },
      {
        question: 'Can a non-US citizen get a credit card?',
        answer:
          'See, immigrants might qualify for a credit card in the United States, credit card issuers will need to check your identity before opening you an account. Depending on your immigration status, though, you might not qualify for a Social Security number (SSN).',
      },
      {
        question: 'What is a good credit score in the USA?',
        answer:
          'In the US, a credit score of 670 to 739 is generally considered good, while scores of 740 and above are considered very good, and 800 and above are excellent.',
      },
    {
      question: 'Can international students get a credit card in the U.S. without an SSN?',
      answer:
        'Yes, but its hard. Most banks usually need a Social Security Number (SSN) to be issued a credit card. But some issuers, like Zolve (through EpiCred) and Deserve, allow students to apply for a credit card with their visa and passport numbers instead of an SSN.',
    },
    {
        question: 'Can I apply for a credit card before arriving in the US?',
        answer:
          'Yes! Some providers, like Zolve (through EpiCred) and Neo Financial, allow you to apply online and get pre-approved before arriving in the U.S.',
      },
      {
        question: 'What happens if I miss a credit card payment?',
        answer:
          'Not paying a bill can lower your credit score and result in late fees or higher interest rates. If you miss a payment, pay it as soon as possible and arrange automatic payments to avoid issues in the future.',
      },
      {
        question: 'Can I use my Indian credit card in the US?',
        answer:
          'Yes, you can, but that won’t be a smart decision. You will have to pay a high transaction fee that can be as high as 3%. Then, one more negative point is that it will have a limited acceptance as not all merchants will accept it.',
      },
      {
        question: 'What is SSN and ITIN?',
        answer:
          'So, An SSN (Social Security Number) is a unique ID given to U.S. citizens and visa holders who are allowed to work. Its used for jobs, taxes, and financial activities like opening bank accounts or getting credit cards. An ITIN (Individual Taxpayer Identification Number) is for people who can’t get an SSN but still need to file U.S. taxes. Some banks accept an ITIN instead of an SSN for credit card applications, but not all. If you are an international student without work authorization, you won’t get an SSN, but you can apply for an ITIN if needed for tax purposes.',
      }
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can students get a credit card in the USA?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, international students can get a credit card in the USA, and it offers several benefits, such as building a U.S. credit history and managing expenses."
      }
    },
    {
      "@type": "Question",
      "name": "Which is the best credit card for students in the USA?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Discover it® Student Chrome: Best for Simplicity and value.\nCapital One Savor Student Cash Rewards Credit Card: Best for Going out & staying in."
      }
    },
    {
      "@type": "Question",
      "name": "Can a non-US citizen get a credit card?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "See, immigrants might qualify for a credit card in the United States, credit card issuers will need to check your identity before opening you an account. Depending on your immigration status, though, you might not qualify for a Social Security number (SSN)."
      }
    },
    {
      "@type": "Question",
      "name": "What is a good credit score in the USA?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "In the US, a credit score of 670 to 739 is generally considered good, while scores of 740 and above are considered very good, and 800 and above are excellent."
      }
    },
    {
      "@type": "Question",
      "name": "Can international students get a credit card in the U.S. without an SSN?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, but its hard. Most banks usually need a Social Security Number (SSN) to be issued a credit card. But some issuers, like Zolve (through EpiCred) and Deserve, allow students to apply for a credit card with their visa and passport numbers instead of an SSN."
      }
    },
    {
      "@type": "Question",
      "name": "Can I apply for a credit card before arriving in the US?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! Some providers, like Zolve (through EpiCred) and Neo Financial, allow you to apply online and get pre-approved before arriving in the U.S."
      }
    },
    {
      "@type": "Question",
      "name": "What happens if I miss a credit card payment?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Not paying a bill can lower your credit score and result in late fees or higher interest rates. If you miss a payment, pay it as soon as possible and arrange automatic payments to avoid issues in the future."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use my Indian credit card in the US?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, you can, but that won’t be a smart decision. You will have to pay a high transaction fee that can be as high as 3%. Then, one more negative point is that it will have a limited acceptance as not all merchants will accept it."
      }
    },
    {
      "@type": "Question",
      "name": "What is SSN and ITIN?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "So, An SSN (Social Security Number) is a unique ID given to U.S. citizens and visa holders who are allowed to work. Its used for jobs, taxes, and financial activities like opening bank accounts or getting credit cards. An ITIN (Individual Taxpayer Identification Number) is for people who can’t get an SSN but still need to file U.S. taxes. Some banks accept an ITIN instead of an SSN for credit card applications, but not all. If you are an international student without work authorization, you won’t get an SSN, but you can apply for an ITIN if needed for tax purposes."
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
      <FaqAccordion data={sampleFaqs} />
    </div>
  );
};

export default FaqPage;