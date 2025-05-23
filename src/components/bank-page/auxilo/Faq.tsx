import FaqAccordion from '../../services/common/FaqServices';

const faqInCred = [
  {
    question: "What is the maximum amount for Auxilo education loan?",
    answer:
      "With an education loan of Auxilo there is no upper ceiling to the loan amount. They offer 100% education cost coverage including pre-admission cost, tuition fees, accommodation costs and many more.",
  },
  {
    question: "Can I prepay my Auxilo education loan?",
    answer:
      "Yes, you can prepay your Auxilo education loan after a duration of 6 months. Students can prepay their loan either partial amount or full and there are no penalties for early loan closure.",
  },
  {
    question: "Can my legal guardian be my co-applicant? ",
    answer:
      "Yes, your parents or your legal guardian can sign your Auxilo education loan as a co-applicant.",
  },
  {
    question: "Does Auxilo offer loan before admission?",
    answer:
      "Yes offers pre admission loans and students can show proof of funds",
  },
  {
    question: "Does Auxilo offer education loans without a loan margin?",
    answer:
      "Yes, Auxilo finances up to 100% of education costs meaning that you do not need to put up any margin amount to secure a loan. Everything will be covered by Auxilo Finserv.",
  },
  {
    question: "Is Auxilo recognized by the RBI?",
    answer:
      "Yes, Auxilo was founded in 2017 and is recognised by the Reserve Bank of India (RBI). It is registered as a non-deposit taking NBFC.",
  },
  {
    question: "What is Auxilo education loan interest rates?",
    answer:
      "Auxilo Finserv offers floating interest rate for their student education loan which is dependent on the market conditions. It typically ranges from 10.5% and can go up to 14%, depending on factors like loan amount, repayment tenure, and the applicant's profile.",
  },
  {
    question: "What is the processing fee for Auxilo Education loan?",
    answer:
      "The processing fee of Auxilo Education Loan is 2% of the sanctioned loan amount. Auxilo offers students fast loan approval and disbursement making it the preferred choice of students looking for an education loan.",
  },
];





const FaqPage = () => {
  return (
    <div className="mt-16">
      <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
        Frequently Asked
        <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
      </h2>
      <FaqAccordion data={faqInCred} />
    </div>
  );
};

export default FaqPage;
