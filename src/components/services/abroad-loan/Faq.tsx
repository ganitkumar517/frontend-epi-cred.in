import Head from 'next/head';
import FaqAccordion from '../common/FaqServices';

const faqDataEducationLoan = [
  {
    question: "What is the process for an education loan?",
    answer:
      "To get an education loan, the first step is to look for a lender. After filling out their application form and providing them with the necessary documents along with fulfilling the other preconditions, your loan will be approved and the amount will be given to you. ",
  },
  {
    question: "How long does it take to get an education loan approved?",
    answer:
      "The approval process can take anywhere from a few days to a few weeks, depending on the lender and the completeness of your documentation.",
  },
  {
    question: "Can I get an education loan for diploma or certificate courses abroad?",
    answer:
      "Many lenders provide loans only for degree programs. However, some banks and NBFCs offer loans for diplomas and professional courses at recognized institutions.",
  },
  {
    question: "Can I apply for an education loan without a co-applicant?",
    answer:
      "Some lenders offer loans without a co-applicant, but they usually require collateral or have stricter eligibility criteria. ",
  },
  {
    question: "Which bank is the best for taking education loan for abroad studies?",
    answer:
      "There is not defined meaning of the best when it comes to taking an education loan. This completely depends on your requirements and the profile you hold. So, this will vary for every individual. However, if we talk about banks, SBI, ICICI and HDFC are popular options when it comes to taking a loan. ",
  },
  {
    question: "How much loan can I get to study abroad?",
    answer:
      "The maximum amount you can get is 2cr. However, not all students get this whopping amount. If you have assets that have high value and provide as collateral plus, your academic records are really good, then yes, it is possible to get 2 cr. ",
  },
  {
    question: "Is it hard to get education loan to study abroad?",
    answer:
      "Taking a loan for study abroad is indeed a complex process. There are so many options, and you need to evaluate and understand so many terms. Then, you have to arrange all the required documents, and the list is very long. This is very exhausting. But EpiCred helps students in this by taking care of everything from eligibility to loan disbursement. ",
  },
  {
    question: "Can I get a ₹25 lakhs education loan without property?",
    answer:
      "Yes, this is possible. You can get a loan of 25 lakhs without property as well. You just need to have a co-applicant, and your academic background should be slightly better than average",
  },
];



const FaqPage = () => {
  return (
    <div className="mt-16">
      <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-2xl md:text-xl  text-base relative">
        Frequently Asked
        <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
      </h2>

      <FaqAccordion data={faqDataEducationLoan} />
    </div>
  );
};

export default FaqPage;
