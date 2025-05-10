import FaqAccordion from '../common/FaqServices';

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
  return (
    <div className="mt-16">
                <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
                   Frequently Asked
                    <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
                </h2>
      <FaqAccordion data={faqRefinance} />
    </div>
  );
};

export default FaqPage;
