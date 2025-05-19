import FaqAccordion from '../common/FaqServices';
import Head from 'next/head';

const faqRefinance = [
  {
    question: "Does student loan refinancing affect your credit score?",
    answer:
      "Yes. Initially, refinancing an education loan may temporarily lower your credit score due to a hard credit inquiry. However, with consistent repayments and better loan terms, it can positively impact your credit score over time.",
  },
  {
    question: "Can I transfer my education loan before disbursement?",
    answer:
      "Yes, you can transfer your education loan before the first disbursement. Once disbursements begin, transferring is generally discouraged due to possible pre-payment penalties from private lenders.",
  },
  {
    question: "How many times can you refinance a student loan?",
    answer:
      "There’s no official limit. You can refinance your student loan multiple times, provided you meet the lender’s eligibility criteria. However, refinancing repeatedly is only beneficial if it improves your loan terms.",
  },
  {
    question: "What is the loan margin in an education loan transfer?",
    answer:
      "There is no loan margin. Your new lender pays off the full outstanding amount of your education loan to your previous lender.",
  },
  {
    question: "How long does it take to refinance your education loan?",
    answer:
      "The duration varies depending on the lenders involved and the completeness of your documentation. It may take from a few days to a couple of weeks.",
  },
  {
    question: "Can you refinance your education loan while studying?",
    answer:
      "Generally, refinancing is recommended after graduation when repayment begins. Some lenders may charge a penalty for early closure, so always review your loan agreement carefully.",
  },
  {
    question: "What happens if there are outstanding disbursements from the previous lender?",
    answer:
      "Refinancing is usually possible only after all disbursements have been completed. Lenders require loan accounts to be fully disbursed and active for smooth transfer.",
  },
  {
    question: "Is refinancing available for both domestic and international education loans?",
    answer:
      "Yes, refinancing is available for both domestic and international education loans, as long as you meet the eligibility criteria set by the lender.",
  },
];

const FaqPage = () => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is Education Loan Refinancing?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text":
            "Education loan refinancing is the process of taking out a new loan at a reduced interest rate to pay off the existing education loan. Refinancing aims to reduce your interest rate thus effectively saving money in the long run. When students refinance their loans to a new lender, they pay off the entire principal amount and the interest accrued to the previous lender. Subsequently, any further payments are made to the new lender until the balance is fully paid off. This allows students to switch to a loan with more favourable terms than their current one. Most Indian sector banks both public and private and NBFCs offer refinancing of education loans.",
        },
      },
      {
        "@type": "Question",
        "name": "How Does Student Loan Refinancing Work?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text":
            "Now that you understand what refinancing an education loan, let’s look at an example. Consider Shreya, who took a ₹8,00,000 education loan for her undergraduate degree at an 11.5% interest rate. Her current EMI is ₹11,500, and the loan was scheduled to be paid off in 8 years. In total, this would amount to ₹11,04,000, including interest. By refinancing to a new lender offering a 9.5% interest rate, Shreya's EMI decreases to ₹9,600. This means she saves ₹1,900 every month and ₹22,800 annually. In just 3 years, Shreya will save ₹68,400! These savings can also be used to pay down the loan faster.",
        },
      },
      ...faqRefinance.map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer,
        },
      })),
    ],
  };

  return (
    <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      <div className="mt-16">
        <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
          Frequently Asked{' '}
          <span className="text-gradient ml-2 inline">Questions</span>
        </h2>
        <FaqAccordion data={faqRefinance} />
      </div>
    </>
  );
};

export default FaqPage;
