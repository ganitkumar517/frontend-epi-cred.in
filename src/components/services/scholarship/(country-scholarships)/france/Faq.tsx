import FaqAccordion from '../../../../services/common/FaqServices';

const faqLeap = [
  {
    question: "Is it worth it to study in France? ",
    answer:
      "Yes, studying in France is indeed worth it. Some of the world’s top universities are there, such as HEC Paris, Sciences Po, INSEAD, Sorbonne University, etc., and education is also quite affordable as compared to other countries. ",
  },
  {
    question: "Can I get a full scholarship in France? ",
    answer: "Yes, you can get a full scholarship in France. However, these scholarships are very competitive, and you will need to have an excellent academic background. ",
  },
  {
    question: "Is IELTS required for France? ",
    answer:
      "If you're applying to an English-taught program, many French universities require proof of English proficiency. IELTS, TOEFL, or other tests like PTE may be accepted. ",
  },
  {
    question: "How much can a student earn in France as part-time? ",
    answer:
      "In France, foreign students are permitted to work part-time up to a maximum of 20 hours a week throughout the academic term. In France, the minimum pay is around €11.65 an hour, and students are likely to earn around €900–1,000 per month. ",
  },
  {
    question: "When should I start applying for scholarships for French universities?  ",
    answer:
      "It is good if you apply for scholarships at least 3 months before your intended program starts. The reason is that most scholarships have a deadline before the start of your program. ",
  },
  {
    question: "Is it hard to get a scholarship to France? ",
    answer:
      "So, there are multiple types of scholarships. Scholarships that have more benefits are often very competitive. There are more scholarships that may not cover huge expenses, but at least they will give you some sort of ease. ",
  },
  {
    question: "What are the eligibility criteria for scholarships in France? ",
    answer:
      "Eligibility criteria vary by scholarship, but some common factors are your academic performance, community service experience, work experience, and financial needs. ",
  },
  {
    question: "What documents are required for scholarship applications?",
    answer:
      "Some commonly required documents are academic transcripts, admission letters, SOP, recommendation letters, language test scores, proof of financial need (for need-based scholarships), and a valid passport. ",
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
