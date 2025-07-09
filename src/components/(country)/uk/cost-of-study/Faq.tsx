import FaqAccordion from '../../../services/common/FaqServices';

const faqLeap = [
  {
    question: "Which is the cheapest province in the UK for students?",
    answer:
      "If you want to live in a place in the UK where prices are not very high, Durham could be a good option."
  },
  {
    question: "Is it cheaper to live on-campus or off-campus?",
    answer:
      "Off-campus shared accommodations are generally cheaper than on-campus residences. ",
  },
  {
    question: "Can part-time work fully cover my tuition and living expenses?",
    answer:
      "No, part-time work can help with living costs, but not the full tuition, additional funding is usually needed. ",
  },
  {
    question: "Are food costs high in the UK? ",
    answer: "It depends on eating habits. Cooking at home is cheaper; eating out often can get expensive."
  },
  {
    question: "Can I study in the UK with 10 lakhs?",
    answer:
      "It is possible, but you will need to be super cautious. There are some universities that have low fees, but other than that, you will need to take care of living expenses as well. So, wise planning can help you study in the UK with just 10 lakhs.",
  },
  {
    question: "Is the UK costly for Indian students?",
    answer:
      "Well, the UK is indeed an expensive country. It can cost you a lot if you don’t have a well-structured plan to manage your finances.",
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
