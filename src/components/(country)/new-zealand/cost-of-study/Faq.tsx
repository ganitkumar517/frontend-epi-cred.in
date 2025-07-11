import FaqAccordion from '../../../services/common/FaqServices';

const faqLeap = [
  {
    question: "How much average annual tuition fee for Indian student earning a master's degree in New Zealand?",
    answer:
      "Should you consider a master's degree in New Zealand, the expenditure will run between $ 26,000 and 37,000. Nevertheless, there are also cheaper value options and most of them are public universities."
  },
  {
    question: "What about health insurance in New Zealand for students?",
    answer:
      "Yes, health insurance is mandatory. It usually costs NZD 300 to NZD 700 per year. The amount can change depending on the provider and coverage.",
  },
  {
    question: "Before applying for a visa, do Indian students need to provide proof of funds?",
    answer:
      "Indeed. When applying for a student visa, you must demonstrate that you have at least NZD 20,000 annually (in addition to tuition fees) to cover living expenses.",
  },
  {
    question: "Is there a hidden cost that is often ignored by Indian students?",
    answer: "In fact, some frequent disregard costs include course materials, internet setup fees, rental furniture and seasonal clothes for cold climate."
  },
  {
    question: "Is studying in New Zealand cheaper than in countries like the US, UK, or Australia?",
    answer:
      "Yes, we can say that because countries like the US, UK and Australia are quite expensive and can cost way more. New Zealand is a good budget friendly option in terms of fees and living as well.",
  },
  {
    question: "Is there a scholarship funded by the government that covers full tuition?",
    answer:
      "Yes, Scholarships such as New Zealand Excellence Awards (NZEA) and Manaaki New Zealand scholarship can cover tuition and sometimes living costs.",
  },
  {
    question: "How much budget should I make for textbooks and study materials?",
    answer:
      "Expect to spend from NZD 1,000 to NZD to NZD to NZD on books, stationery and other educational supply.",
  },
  {
    question: "Is it cheap to live in cities like Wellington or small cities?",
    answer:
      "Living in major cities like Auckland and Wellington is costly. Small cities like Dunedin or Hamilton are suited for more affordability.",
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
