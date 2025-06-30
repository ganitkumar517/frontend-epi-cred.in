import FaqAccordion from '../../../../services/common/FaqServices';

const faqLeap = [
  {
    question: " Is studying in Ireland worth it?",
    answer:
      "Yes, it is. Ireland is becoming a popular destination to study among international students because of its high-quality education and growing work opportunities. ",
  },
  {
    question: "Which are the top 5 universities to study in Ireland? ",
    answer:
      <div className='md:text-sm text-xs'>
        The top 5 universities in Ireland are:
        → University College Dublin <br />
        → University of Galway  <br />
        → Trinity College Dublin  <br />
        → University of Limerick  <br />
        → University College Cork
      </div>
    ,
  },
  {
    question: "Can I get a full scholarship in Ireland? ",
    answer:
      "Yes, you can get a full scholarship in Ireland. But these scholarships are very competitive, and you will need to have an excellent academic background. ",
  },
  {
    question: "Who qualifies for free college in Ireland?",
    answer:
      "In Ireland, undergraduate degrees are free for citizens of Ireland, EU/EEA countries, and Switzerland. If you do not belong to these nations, you will have to pay fees. ",
  },
  {
    question: "Is it expensive to study in Ireland?",
    answer:
      "Attending as an international student in Ireland is a valuable experience that requires planning and budgeting. The tuition fees for bachelor's and master's degrees can be quite different, varying from €10,000 to €55,000 annually, depending on the program and academy.",
  },
  {
    question: "Is IELTS required for Ireland?",
    answer:
      "IELTS is generally required if you apply to study in Ireland, as it is an English-speaking country. You can also give other alternative exams to prove your fluency in the English language.",
  },
  {
    question: "How much can a student earn while working part-time in Ireland?",
    answer:
      "In Ireland, a student can work part-time for €10 to €30 per hour, depending on the nature of the job and the location. The national minimum wage for anyone above the age of 20 is €13.50 an hour. Students can typically work between 20 hours a week when the universities are open and 40 hours a week when the universities are closed.",
  },
  {
    question: "Is Ireland tax-friendly for students and professionals?",
    answer:
      "Ireland has become known as a low-tax haven for multinationals. Although it's not as pro-business as some locations, the low 12.5% tax rate has attracted giants like Apple and Google. Internal Revenue Service.",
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
