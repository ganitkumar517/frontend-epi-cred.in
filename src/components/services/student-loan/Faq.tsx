import Head from 'next/head';
import FaqAccordion from '../common/FaqServices';

const educationLoanFaqs = [
  {
    question: "How much loan can a student get in India?",
    answer:
      "In India, the amount you can get as a loan for education varies on several factors like the course, lender type, and loan type. But if we talk generally, the maximum amount is typically around ₹2 crore, and you can get a loan as low as ₹7.5 lakhs.",
  },
  {
    question: "How to repay an education loan?",
    answer:
      "To repay your education loan on time, ensure the timely payment of your EMIs. Attempt refinancing, reducing the loan tenure, and making extra payments whenever possible to reduce the cost and duration of the loan.",
  },
  {
    question: "What is the time period of an education loan?",
    answer:
      "Repayment terms for education loans generally range from 12 to 15 years with a moratorium period (repayment holiday) of 6 months to 1 year after course completion, depending on the lender and loan terms.",
  },
  {
    question: "Who is eligible for student education loan?",
    answer:
      "Eligibility conditions for the education loan include: being an Indian national, having at least 50% in graduation and HSC, and admission into professional courses like medicine, engineering, or management at the graduate or postgraduate level.",
  },
  {
    question: "Can I get a 20 lakhs education loan?",
    answer:
      "Absolutely, you can potentially secure an education loan of ₹20 lakh, especially for studying abroad. Some banks offer this amount without collateral, while others may require it based on their policies.",
  },
  {
    question: "How much interest on student loans?",
    answer:
      "Education loan interest rates in India typically range from 8.55% to 11.75% per annum, depending on the lender, loan amount, and borrower's profile.",
  },
  {
    question: "Which loan type is better?",
    answer:
      "Secured loans are often more budget-friendly due to lower interest rates as they're backed by collateral. Unsecured loans don’t require collateral but usually have higher interest rates.",
  },
  {
    question: "Is it OK to take loan for education?",
    answer:
      "Taking an education loan is a smart step toward your academic and career goals. It provides access to quality education without immediate financial stress and offers benefits like flexible repayment, tax advantages, and credit history building.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How To Calculate Education Loan EMI?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text":
          "You can calculate your education loan EMI (Equated Monthly Instalment) using the following formula: EMI = [P × R × (1 + R)^n] / [(1 + R)^n - 1]. P = The principal amount, R = The rate of interest, n = The tenure. Example: Mr. Amit borrows an educational loan of Rs. 10 lakhs with an average interest rate of 12% for a period of two years. EMI = Rs. 46,073",
      },
    },
    ...educationLoanFaqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  ],
};

const FaqPage = () => {
  return (
    <div className="mt-16">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />

      <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
        Frequently Asked
        <span className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</span>
      </h2>
      
      <FaqAccordion data={educationLoanFaqs} />
    </div>
  );
};

export default FaqPage;
