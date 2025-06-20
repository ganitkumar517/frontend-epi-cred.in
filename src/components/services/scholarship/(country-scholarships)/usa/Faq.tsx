import FaqAccordion from '../../../../services/common/FaqServices';

const faqLeap = [
  {
    question: "How can I get a 100% scholarship in the US?",
    answer:
      "It is possible to get a 100% scholarship in the US. But the thing is, for that, you need to maintain your academic records high. With that, you should engage in community service activities, and your work experience should also be exceptional.",
  },
  {
    question: "Is it hard to get a scholarship to USA?",
    answer:
      "See, there are multiple types of scholarships. Scholarships that have more benefits are often very competitive. But there are more scholarships that may not cover very huge expenses but at least will give you some sort of ease. ",
  },
  {
    question: "How many marks are required for a scholarship in the USA? ",
    answer:
      "To get a scholarship to study in the USA, you should have a strong academic performance. Especially the most recent academic qualifications should be exceptional. You can say that at least 90% marks will make your case strong. ",
  },
  {
    question: "What are the eligibility criteria for scholarships in the USA?",
    answer:
      "Eligibility criteria vary by scholarship, but some common factors are your academic performance, community service experience, work experience, and financial needs.",
  },
  {
    question: "What types of scholarships are available for Indian students in the USA? ",
    answer:
      "Scholarships for the US essentially fall under three types: merit-based, need-based, and a couple of special ones offered by external agencies or universities. Some are offered solely to international students, e.g., Indians.",
  },
  {
    question: "How can I apply for scholarships to study in the USA? ",
    answer:
      "Just research the scholarship and make sure you meet the eligibility criteria. It will save you effort. After that, prepare the required documents and submit them. ",
  },
  {
    question: "Which is the best scholarship for Indian students to study in the USA? ",
    answer:
      "Fulbright-Nehru Master’s Fellowships and Hubert H. Humphrey Fellowship Program are one of the best as they cover plenty of expenses. But they are very competitive and can be granted to students who have performed really well in all the fields like academics, work and community service.",
  },
  {
    question: "When should I start applying for scholarships for US universities? ",
    answer:
      "It is good if you apply for scholarships at least 3 months before your intended program starts. The reason is that most scholarships have a deadline before the start of your program. ",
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
