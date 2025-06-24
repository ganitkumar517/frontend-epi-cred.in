import FaqAccordion from '../../../../services/common/FaqServices';

const faqLeap = [
  {
    question: "Who is eligible to apply for scholarships in New Zealand?",
    answer:
      "Eligibility depends on the scholarship, but common criteria are that you should have an excellent academic record, involvement in leadership work, financial need, and in some cases, nationality as well. ",
  },
  {
    question: "Do I need to secure admission before applying for a scholarship? ",
    answer: "No, you do not always need to have admission before applying. However, any scholarship offer will usually be conditional on your gaining admission to the relevant university. ",
  },
  {
    question: "Can I apply for more than one scholarship at the same time? ",
    answer:
      "Yes, you can apply for multiple scholarships at once. Some scholarships do have specific terms, like you can’t hold more than one scholarship at once. So, read the regulations before applying. ",
  },
  {
    question: "WWhat documents are required for scholarship applications? ",
    answer:
      "In general, a candidate is required to provide academic transcripts, letters of recommendation, a statement of purpose, and, in some cases, evidence of extracurricular activities or volunteer service. Each scholarship may have its own documentation requirements. ",
  },
  {
    question: "How competitive are scholarships in New Zealand? ",
    answer:
      "Usually, government-funded scholarships are more competitive than university-specific ones. So, if you want to get a fully funded scholarship, you will need to work really hard on your profile, like community service involvement, academics, and leadership. ",
  },
  {
    question: "What are some well-known scholarships for international students in New Zealand? ",
    answer:
      "Some notable scholarships include the New Zealand Commonwealth Scholarships, and various university-specific awards such as the University of Auckland International Student Scholarships. ",
  },
  {
    question: "How do I apply for the Manaaki New Zealand Scholarship? ",
    answer:
      "You will first be required to complete an online eligibility test on the scholarship official website. If found eligible, you register for an account, submit your online application before the deadline, and might be asked to sit for a psychometric test and interview if shortlisted. ",
  },
  {
    question: "Can I apply for scholarships if I am already enrolled in a New Zealand institution? ",
    answer:
      "There are indeed some scholarships that are available to current students, but others are only for new applicants. Always check the eligibility requirements for each scholarship. ",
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
