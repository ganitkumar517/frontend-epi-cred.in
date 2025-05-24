import FaqAccordion from '../common/FaqServices';
import Head from 'next/head';

const faqRefinance = [
  {
    question: "Does student loan refinancing affect your credit score?",
    answer:
      "Initially, education loan refinancing has a temporary effect on your credit score as it triggers a “hard credit inquiry”. Over the years this may boost your credit score. It all depends on how you restructure your loan and strategize your repayments.",
  },
  {
    question: "Can I transfer my education loan before disbursement?",
    answer:
      "You can transfer your study loan before you receive the first disbursement amount. Once you have already started receiving payments from your lender it is not  advisable because most private lenders charge a pre-payment penalty.",
  },
  {
    question: "How many times can you refinance a student loan?",
    answer:
      "There is no official limit! Although refinancing a study loan multiple times is not required if you have favourable loan terms, you can do it as many times as you want, given you meet the eligibility criteria.",
  },
  {
    question: "What is the loan margin in an education loan transfer?",
    answer:
      "There is no loan margin. Your new lender will pay off the entire amount of the outstanding education loan to your previous lender.  ",
  },
  {
    question: "How long does it take to refinance your education loan?",
    answer:
      "Refinancing your education loan can depend on various factors such as the processing time of both the lenders and whether any additional documentation is required for refinancing.  ",
  },
  {
    question: "Can you refinance your education loan while studying?",
    answer:
      "Typically refinancing is done once you enter the workforce and start repaying your study loan. Lenders can impose a penalty fee for closing your loan before check months. Hence, students are advised to go through the terms and conditions of their study loan carefully",
  },
  {
    question: "What happens if there are outstanding disbursements from the previous lender?",
    answer:
      "Education loan refinancing is done once there are no outstanding payments or disbursements from the previous lender. This ensures a smooth transfer from one lender to another.  ",
  },
  {
    question: "Is refinancing available for both domestic and international education loans?",
    answer:
      "Yes! Students with existing study loans for overseas or domestic education plan are eligible for education loan refinancing.  ",
  },
];

const FaqPage = () => {
  

  return (
    <>
      <div className="mt-16">
        <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-2xl md:text-xl text-base relative">
          Frequently Asked{' '}
          <span className="text-gradient ml-2 inline">Questions</span>
        </h2>
        <FaqAccordion data={faqRefinance} />
      </div>
    </>
  );
};

export default FaqPage;
