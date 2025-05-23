import FaqAccordion from '../../services/common/FaqServices';

const faqLeap = [
    {
      question: "What are the hidden charges of Leap Finance education loan? ",
      answer:
        "Leap Finance keeps its education loan process very transparent. They only charge a processing fee of 4% and no other charges. ",
    },
    {
      question: "Can I pay a Leap Finance loan early? ",
      answer:
        "Yes, you can prepay a Leap Finance loan. Leap Finance does not levy or charge any prepayment costs or fees. This implies that the borrowers can prepay their study loans without paying any additional amount. This implies that you can perform part-prepayments or make a complete prepayment of your loan in an attempt to save on the overall cost of interest and reduce the tenure of the loan. ",
    },
    {
      question: "How long does Leap Finance take to approve? ",
      answer:
        "Leap Finance loan processing time is 7-14 working days. Through EpiCred, you can get your Leap Finance education loan process done within 5 to 7 working days. ",
    },
    {
      question: "Is Leap Finance US based?",
      answer:
        "No, Leap Finance is India's direct lender that provides education loans for USA at low-interest rates, designed to personally suit every applicant. ",
    },
    {
      question: "What is the interest rate for Leap Finance education loan?  ",
      answer:
        "The interest on your education loan from Leap Finance is not fixed. However, it starts form 8.45% but can fluctuate or increase depending on your profile. ",
    },
    {
      question: "What are the eligibility criteria to get Leap Finance education loan?",
      answer:
        "Leap Finance has not kept the eligibility complex for students. To be eligible, you need to be a citizen of India, and the age should not be less than 18 years.",
    },
    {
      question: "Do I need collateral or co-signer to apply for Leap Finance education loan?",
      answer:
        "Leap Finance focuses on providing non-collateral education loans. So, they won’t ask for collateral, but a co-signer is required.",
    },
    {
      question: "Can I apply for Leap Finance education loan if I haven't received my final admission letter yet?",
      answer:
        "Yes, you can apply for leap finance education loan even if you have not received an admission letter yet. But remember, the money will be disbursed after you receive the offer letter.",
    },
  ];
  

  
  

const FaqPage = () => {
  return (
    <div className="mt-16">
                <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
                   Frequently Asked
                    <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
                </h2>
      <FaqAccordion data={faqLeap} />
    </div>
  );
};

export default FaqPage;
