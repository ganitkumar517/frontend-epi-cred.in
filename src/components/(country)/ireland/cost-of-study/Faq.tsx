import FaqAccordion from '../../../services/common/FaqServices';

const faqLeap = [
  {
    question: "What is the average tuition fee for international students in Ireland?",
    answer:
      "Tuition fees for international students typically range from €9,000 to €25,000 per year, depending on the course and university. Programs like medicine and business tend to be on the higher end."
  },
  {
    question: "Is Dublin more expensive than other Irish cities for students?",
    answer:
      "Yes, Dublin is generally the most expensive city in Ireland in terms of rent and overall living costs. Cities like Limerick, Cork, and Galway tend to be more affordable.",
  },
  {
    question: "Are there any free or low-cost universities in Ireland for international students?",
    answer:
      "While public universities offer relatively affordable fees compared to countries like the US or UK, there are no tuition-free universities for non-EU students. However, scholarships can significantly reduce costs. ",
  },
  {
    question: "What is the Stamp 2 visa and how does it help with managing expenses?",
    answer:
      "The Stamp 2 visa allows international students to work up to 20 hours per week during term and 40 hours during holidays, helping them earn extra money to support their living costs.",
  },
  {
    question: "Do international students in Ireland have to pay income tax on part-time jobs?",
    answer:
      "Yes, students must pay income tax through the PAYE (Pay As You Earn) system. However, since most student earnings are low, they often stay within the lower tax bracket of 20%.",
  },
  {
    question: "Are there scholarships available for Indian students studying in Ireland?",
    answer:
      "Yes, Indian students can apply for scholarships like the Government of Ireland International Education Scholarship, the Irish Research Council Scholarship, and specific university-funded awards.",
  },
  {
    question: "Is health insurance mandatory for international students in Ireland?",
    answer:
      "Yes, international students are required to have private health insurance while studying in Ireland. Annual plans generally cost between €150 and €600, depending on the coverage.",
  },
  {
    question: "What are some ways students can reduce daily living expenses in Ireland?",
    answer:
      "If you're a student in Ireland looking to cut down on daily living costs, there are plenty of smart strategies you can try. Cooking your own meals is a great way to save, and don’t forget to take advantage of student discounts when using public transport. Sharing a place with friends can also help lower rent, while shopping at budget-friendly supermarkets can keep your grocery bills in check. Plus, make the most of your university's free facilities, like libraries and gyms, to save even more.",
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
