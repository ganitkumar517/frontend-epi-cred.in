import FaqAccordion from '../../../services/common/FaqServices';

const faqLeap = [
  {
    question: "Which is the cheapest province in Canada for students?",
    answer:
      "Manitoba, Newfoundland & Labrador, and Nova Scotia offer relatively low tuition and living costs."
  },
  {
    question: "Do I need to show proof of funds?",
    answer:
      "Yes. You must show you can cover tuition + CAD 10,000 (GIC) for one year of living expenses.",
  },
  {
    question: "Is it cheaper to live on-campus or off-campus? ",
    answer:
      "Off-campus shared accommodations are generally cheaper than on-campus residences.",
  },
  {
    question: "Can part-time work fully cover my tuition and living expenses?",
    answer: "No, part-time work can help with living costs, but not the full tuition, additional funding is usually needed."
  },
  {
    question: "What is the average internet cost for students?",
    answer:
      "Around CAD 50–CAD 80 per month, depending on the provider and city.",
  },
  {
    question: "Can I bring my family while studying in Canada?",
    answer:
      "Yes, you can apply for spouse/dependent visas, but this increases the financial requirements.",
  },
  {
    question: "Can I work more than 20 hours a week as a student?",
    answer:
      "As of 2024, Canada temporarily allows over 20 hours/week during the academic session but check current regulations.",
  },
  {
    question: "Are food costs high in Canada?",
    answer:
      "It depends on your eating habits. Cooking at home is cheaper; eating out often can be expensive.",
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
