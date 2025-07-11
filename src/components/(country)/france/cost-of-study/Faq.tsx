import FaqAccordion from '../../../services/common/FaqServices';

const faqLeap = [
  {
    question: "Can I live in France after completing my studies to search for a job?",
    answer:
      "Yes, after completing their degree in France, a student of non-European Association can apply for a 2-year post-study work visa, which allows them to live and find a job."
  },
  {
    question: "How much can I earn by working part -time in France as a student?",
    answer:
      "If you work on the minimum wage (around €11.65/hour (gross), approx. €9.22/hour (net)), you can earn about € 300- € 400/month by working 10-12 hours per week.",
  },
  {
    question: "Is it possible to get accommodation near the university through the college itself?",
    answer:
      "Yes, many public universities help international students apply for CROUS housing, which is affordable and close to campus.",
  },
  {
    question: "Can I convert my student visa into a work visa after graduation?",
    answer: "Yes, once you get a full-time job offer that meets some salary and role requirements, you can apply for a temporary residence permit or work visa."
  },
  {
    question: "Can Indian students apply for scholarship to study in France?",
    answer:
      "Yes. Indian students can apply for scholarships such as Eiffel Excellence Scholarship, Charpak Scholarship, and specific French universities or French Embassy in India.",
  },
  {
    question: "Do Indian degrees qualify me to apply for Master’s programs in France?",
    answer:
      "Yes, most Indian Bachelor’s degrees are recognized. However, you may need to submit transcripts, recommendation letters, and proof of English/French proficiency depending on the program.",
  },
  {
    question: "Can I bring my spouse or family on a student visa to France?",
    answer:
      "Not on a student visa alone. If you’re staying long-term or switch to a work visa later, you can apply for family reunification, but the process may take time and depends on your visa type and income level.",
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
