import FaqAccordion from '../../../../services/common/FaqServices';

const faqLeap = [
  {
    question: "Is it possible to get 100% scholarship to study in Canada? ",
    answer:
      "It is possible to get a 100% scholarship in to study in Canada. But, for that, you need to maintain your academic records high. Alongside, you should engage in community service activities, and your work experience should also be exceptional. ",
  },
  {
    question: "How many marks are required for a scholarship in Canada? ",
    answer:
      "To get a scholarship to study in Canada, you should have a strong academic performance. Especially the most recent academic qualifications should be great. You can say that at least 90% marks will make your case strong.",
  },
  {
    question: "When should I start applying for scholarships for Canadian universities?  ",
    answer:
      "It is good if you apply for scholarships at least 4 months before your intended program starts. The reason is that most scholarships have a deadline before the start of your program. ",
  },
  {
    question: "Is it hard to get a scholarship to Canada?",
    answer:
      "There are multiple types of scholarships. Scholarships that have more benefits are often very competitive. But there are more scholarships that may not cover very huge expenses but at least will give you some sort of ease. ",
  },
  {
    question: "What are the eligibility criteria for scholarships in Canada? ",
    answer:
      "Eligibility criteria vary by scholarship, but some common factors are your academic performance, community service experience, work experience, and financial needs. ",
  },
  {
    question: "How can I apply for scholarships to study in Canada? ",
    answer:
      "To apply, just research about the scholarship and make sure you meet the eligibility criteria it will save your effort. After that, prepare the required documents and submit them. ",
  },
  {
    question: "Can Indian students get a scholarship in Canada? ",
    answer:
      "Yes, there are several different types of scholarships offered to foreign students in Canada, such as merit scholarships, need scholarships, country scholarships, program scholarships, research scholarships, and government scholarships. ",
  },
  {
    question: "Are there scholarships that cover living expenses in Canada?",
    answer:
      "Yes, many fully-funded scholarships include living expenses. ",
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
