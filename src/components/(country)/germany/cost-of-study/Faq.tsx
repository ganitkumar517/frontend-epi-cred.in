import FaqAccordion from '../../../services/common/FaqServices';

const faqLeap = [
  {
    question: "Do I have to pay for public transport as a student in Germany?",
    answer:
      "Most universities offer a “Semesterticket” included in the semester fee or available separately, which allows unlimited public transport for six months."
  },
  {
    question: "Are there tuition fees for master’s programs in Germany?",
    answer:
      "Consecutive master’s programs following a related bachelor’s degree from Germany are mostly tuition-free. However, non-consecutive master’s programs may charge tuition fees.",
  },
  {
    question: "Are private universities in Germany expensive?",
    answer:
      "Yes, private universities generally charge tuition fees that can be as high as €20,000 or more per year.",
  },
  {
    question: "Can international students work while studying in Germany to cover their costs?",
    answer: "Yes, international students can work up to 140 full days 280 half days per year, or 20 hours per week during the semester."
  },
  {
    question: "Should any hidden or unexpected fee be known about students?",
    answer:
      "In addition to tuition and semester fees, students may require a budget for things like visa application fees, residence permit costs, and administrative fees.",
  },
  {
    question: "Is it cheaper to study in smaller cities compared to big cities like Berlin or Munich?",
    answer:
      "Yes, living costs such as rent and food are generally lower in smaller cities than in major metropolitan areas.",
  },
  {
    question: "How can I reduce the cost of my living while studying in Germany?",
    answer:
      "Options include sharing housing, buying groceries and cooking at home, using student discounts, and using free university facilities such as libraries and gyms.",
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
