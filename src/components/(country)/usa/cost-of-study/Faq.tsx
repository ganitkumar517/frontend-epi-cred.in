import FaqAccordion from '../../../services/common/FaqServices';

const faqLeap = [
  {
    question: "Can I get an education loan for the study of US?",
    answer:
      <div>
        Yes, you can easily get loans. Here is the list of types of loans you will get for your studies.<br /><br />

        <strong> Government Loans: </strong>Government loans are a good option for students because of a longer repayment period, a lower interest rate, and a moratorium period means during studying, no worry about paying EMI. <br />
        <strong> Private Bank Loan:</strong> The benefits of private loans are that the private bank company offers quick approval, but at a slightly higher interest rate.<br />
        <strong> NBFC Education Loan:</strong> Non-banking financial companies help in faster processing with more flexibility in terms of eligibility and customized repayment plans.<br /><br />

        There are a lot of ways to get education loans, it's up to you which is more suitable for you and what benefits you the most for your education loan.
      </div>
  },
  {
    question: "Doing a Bachelor's worth of money in the USA?",
    answer:
      "Yes, due to high-quality education, work opportunities, and long-term career benefits.",
  },
  {
    question: "Can international students get full scholarships?",
    answer:
      "Yes, many top universities offer full or partial scholarships to international students.",
  },
  {
    question: "Is it cheaper to study in public universities?",
    answer: "Yes, especially if you choose in-state tuition or community colleges."
  },
  {
    question: "What part-time jobs can students do? ",
    answer:
      "On-campus jobs, research assistant roles, internships (via CPT/OPT).",
  },
  {
    question: "How do I apply for financial aid?",
    answer:
      "Apply through the university’s financial aid form during the admission process.",
  },
  {
    question: "Are student loans available for international students?",
    answer:
      "Yes, from private lenders and some government programs (with or without a co-signer).",
  },
];





const FaqPage = () => {
  return (
    <div className="my-16">
      <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
        Frequently Asked
        <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
      </h2>
      <FaqAccordion data={faqLeap} />
    </div>
  );
};

export default FaqPage;
