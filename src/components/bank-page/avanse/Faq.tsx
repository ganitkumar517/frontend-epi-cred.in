import FaqAccordion from '../../services/common/FaqServices';

  const faqAvanse = [
    {
      question: "What is the interest rate of an Avanse education loan?",
      answer:
        "Avanse offers students a competitive floating interest rate ranging anywhere from 10% to 14.55% per annum depending on their creditworthiness and academic record. ",
    },
    {
      question: "How long does it take to get a loan from Avanse?",
      answer:
        "If your submitted documents are in order Avanse can approve and sanction your education loan within 72 hours.",
    },
    {
      question: "Is the loan disbursed in the borrower’s account or the institution’s account?",
      answer:
        "Education loan by Avanse is disbursed in two methods. The tuition and hostel fees get sent directly to the institute or university as per the agreed-upon schedule of payments. The loan amount for other expenses will get transferred to the co-borrower's account in installments over the duration of the course.",
    },
    {
      question: "Does Avanse offer education loans without collateral?",
      answer:
        "Yes, Avanse offers unsecured loans to students without any security or collateral. The loan is given against the borrower’s creditworthiness and future employment opportunities.",
    },
    {
      question: "Can I prepay my Avanse Education loan?",
      answer:
        "Yes! You can prepay your Avanse Education Loan after 6 months of loan disbursement. Students are advised to check the prepayment policies and charges of Avanse.",
    },
    {
      question: "How do students benefit from choosing Avanse for their education loan?",
      answer:
        "Students can benefit from education loans by Avanse due to the feasible and flexible terms. The fast-tracked application process, easy approval, and disbursement of loan amounts have made Avanse a preferred choice among international students seeking loans.",
    },
    {
      question: "What is the maximum amount of loan I can get from Avanse?",
      answer:
        "Avanse has no upper limit for education loans. It covers 100% of the education cost and living expenses of students abroad.",
    },
    {
      question: "Is Avanse recognised by the RBI?",
      answer:
        "YeYes! Avanse Finacial Services is a Non-Banking Finacial Company (NBFC) recognised by the Reserve Bank of India. It is registered as a non-deposit-taking NBFC and regulated by the RBI.",
    },
  ];

  
  

const FaqPage = () => {
  return (
    <div className="mt-16">
                <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
                   Frequently Asked
                    <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
                </h2>
      <FaqAccordion data={faqAvanse} />
    </div>
  );
};

export default FaqPage;
