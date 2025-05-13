import Head from 'next/head';
import FaqAccordion from '../common/FaqServices';

const faqDataEducationLoan = [
  {
    question: "What is the process for an education loan?",
    answer:
      "The first step is to find a lender. Then, you must fill out their application form, submit the required documents, and meet their preconditions. Once everything is verified, your loan will be approved and disbursed.",
  },
  {
    question: "How long does it take to get an education loan approved?",
    answer:
      "The approval timeline varies but generally takes from a few days to a few weeks depending on the lender and documentation completeness.",
  },
  {
    question: "Can I get an education loan for diploma or certificate courses abroad?",
    answer:
      "While many lenders prefer degree programs, some banks and NBFCs do offer loans for diplomas and professional courses at recognized institutions.",
  },
  {
    question: "Can I apply for an education loan without a co-applicant?",
    answer:
      "Yes, some lenders allow this, but they may require collateral or enforce stricter eligibility criteria.",
  },
  {
    question: "Which bank is the best for taking education loan for abroad studies?",
    answer:
      "There's no one-size-fits-all answer. It depends on your profile and requirements. However, SBI, ICICI, and HDFC are popular choices among students.",
  },
  {
    question: "How much loan can I get to study abroad?",
    answer:
      "The maximum education loan amount can go up to ₹2 crore, but this depends on your collateral and academic profile.",
  },
  {
    question: "Is it hard to get education loan to study abroad?",
    answer:
      "Yes, the process can be complex and documentation-heavy. However, platforms like EpiCred simplify the process by handling everything from eligibility to disbursement.",
  },
  {
    question: "Can I get a ₹25 lakhs education loan without property?",
    answer:
      "Yes, it's possible to get a ₹25 lakh loan without property if you have a co-applicant and a solid academic record.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqDataEducationLoan.map((faq) => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer,
    },
  })),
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
        <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
      </h2>

      <FaqAccordion data={faqDataEducationLoan} />
    </div>
  );
};

export default FaqPage;
