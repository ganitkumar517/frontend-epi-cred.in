import FaqAccordion from '../common/FaqServices';

const moreFaqs = [
    {
      question: "Which loan type is better?",
      answer:
        "Secured loans are usually more budget-friendly due to lower interest rates, as they’re backed by collateral. Unsecured loans, lacking collateral, generally have higher interest rates.",
    },
    {
      question: "Is education loan interest free?",
      answer:
        "No, education loans are not interest-free. However, they usually include a moratorium period during which repayment is not required while you're studying.",
    },
    {
      question: "Who will pay education loan?",
      answer:
        "The primary borrower is responsible for repaying the education loan. If the borrower is unable to repay, the co-applicant (typically a parent or guardian) is also legally obligated to repay it.",
    },
    {
      question: "Can I get a 25 lakhs education loan without property?",
      answer:
        "Yes, some banks and NBFCs offer unsecured education loans of ₹25 lakhs or more, meaning no collateral like property is required.",
    },
    {
      question: "What is domestic loan?",
      answer:
        "A domestic loan is used to fund education within your home country and typically covers tuition, hostel fees, books, and other related expenses.",
    },
    {
      question: "Can I repay an education loan early?",
      answer:
        "Yes, you can prepay your education loan. Most lenders allow early repayment, but it’s important to check if there are any prepayment penalties in your loan terms.",
    },
    {
      question: "Is hostel fee included in education loan?",
      answer:
        "Yes, most education loans cover hostel fees along with tuition, books, travel, and insurance, depending on the lender’s policy.",
    },
    {
      question: "Is parents' CIBIL required for an education loan?",
      answer:
        "Yes, especially for unsecured loans. Parents often act as co-applicants or guarantors, and their CIBIL score significantly impacts loan approval and terms.",
    },
  ];
  

const FaqPage = () => {
  return (
    <div className="mt-16">
                <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
                   Frequently Asked
                    <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
                </h2>
      <FaqAccordion data={moreFaqs} />
    </div>
  );
};

export default FaqPage;
