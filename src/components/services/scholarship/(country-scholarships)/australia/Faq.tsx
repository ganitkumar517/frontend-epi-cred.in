import FaqAccordion from '../../../common/FaqServices';



const faqLeap = [
  {
    question: "What are the benefits and eligibility criteria of Australia award scholarship?",
    answer:
      <div>
        Here are the eligibility criteria and benefits of the Australia Award scholarship by the Australian government. <br />
        <strong>Eligibility:</strong><br />
        → Must be from an eligible country(India included) < br />
        → Strong academic and leadership background < br />
        → Commitment to return and contribute to the home country after graduation < br />
        <strong>Benefits:</strong> <br />
        → Full tuition fees for the course.< br />
        → Flight airfare and return airfare.< br />
        → Accommodation allowance includes accommodation expenses, textbooks, study material, etc.< br />
        → Living expenses include Overseas Student Health Cover(OSHC) / health insurance and other supplementary academic support.
      </div >
    ,
  },
  {
    question: "Can I get a scholarship without work experience?",
    answer: "Yes, especially at the undergraduate level. But for master’s and PhD, some scholarships (like AAS) prefer applicants with 2+ years of experience.",
  },
  {
    question: "Can I work while studying in Australia?",
    answer:
      "Yes, you can. Students are allowed to work up to 48 hours per fortnight during their academic sessions, and full-time during holidays.",
  },
  {
    question: "Are scholarships available for undergraduate students, too?",
    answer: "Yes, the Destination Australia Scholarship, Macquarie University Early Acceptance, and UNSW scholarships are also for undergraduate international students.",
  },
  {
    question: "How competitive are these scholarships?",
    answer:
      "Scholarships, especially fully funded ones, can be quite competitive. But don’t let that discourage you. If you have good grades, a clear sense of purpose, and put effort into your application, like your statement of purpose or essay, you stand a solid chance.",
  },
  {
    question: "Which top 3 scholarships in Australia is best for international study?",
    answer:
      <div>
        Here is the list of the top 3 scholarships in Australia for international students. <br />
        → Australia Award Scholarship <br />
        → Destination Australia Scholarship <br />
        → Rotary Peace Fellowship:
      </div>,
  },

  {
    question: "What if I apply for more than one scholarship simultaneously?",
    answer:
      "Definitely. You can apply for multiple scholarships as long as you meet the eligibility criteria for each. Just make sure to stay on top of deadlines and tailor each application properly. Being organized here really helps.",
  },
  {
    question: "Can I work and study if I get the scholarship?",
    answer: "Yes, International students on scholarships are generally allowed to work part-time. However, always double-check your specific scholarship and visa rules, as they might have certain conditions or limits.",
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
