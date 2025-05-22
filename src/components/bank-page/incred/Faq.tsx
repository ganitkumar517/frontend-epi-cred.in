import FaqAccordion from '../../services/common/FaqServices';

const faqInCred = [
    {
      question: "What is the interest rate of an InCred education loan?",
      answer:
        "The interest rates can change depending on your profile. But normally these rates start from 10.75%.",
    },
    {
      question: "How long does it take to get a loan from InCred Finance?",
      answer:
        "It will normally take around one week and if you apply through EpiCred, you can get your loan approved in minimum time as we are partnered with InCred.",
    },
    {
      question: "Is the loan disbursed in the borrower’s account or the institution’s account?",
      answer:
        "Loan will be disbursed directly to the borrower’s account. But it is possible that you will get the amount in installments as when needed.",
    },
    {
      question: "Does InCred offer education loans without collateral?",
      answer:
        "Yes, InCred does provide a collateral-free loan as they are very flexible and understand the needs of the students.",
    },
    {
      question: "Can I prepay my InCred Education loan?",
      answer:
        "Yes, it is possible to prepay your InCred education loan and the good thing is that you won’t be charged anything for it.",
    },
    {
      question: "What do students benefit from choosing InCred for their education loan?",
      answer:
        "InCred gives you tailored education loan options even if you do not meet some set criteria, they will provide you with a custom loan option to suit your needs.",
    },
    {
      question: "What is the maximum amount of loan I can get from InCred?",
      answer:
        "If you are going to a high ranked university, you can get up to 2cr for your education loan form InCred.",
    },
    {
      question: "Is InCred recognised by the RBI?",
      answer:
        "Yes, InCred Financial Services Limited is registered with the Reserve Bank of India (RBI) as a Non-Banking Financial Company (NBFC). They hold a valid Certificate of Registration issued by the RBI.",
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
