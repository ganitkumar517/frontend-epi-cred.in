import FaqAccordion from '../common/FaqServices';

const healthInsuranceFaqs = [
    {
      question: "What type of Health Insurance is available for international students?",
      answer:
        "EpiCred has partnered with globally recognized health insurance providers to customize the perfect health insurance plan for students, offering coverage for a variety of medical services depending on their unique needs and destinations.",
    },
    {
      question: "What does health insurance for international students typically cover?",
      answer:
        "EpiCred offers comprehensive plans that may cover doctor visits, emergency treatments, hospitalization, surgery, prescription medications, and mental health services—depending on the country and provider.",
    },
    {
      question: "Is mental health care included in international student health insurance?",
      answer:
        "Yes! Many of EpiCred’s partner plans include mental health services such as counseling and therapy to help students transition and thrive abroad.",
    },
    {
      question: "Does EpiCred offer coverage for pre-existing conditions?",
      answer:
        "Yes, coverage for pre-existing conditions is available based on individual circumstances. Contact EpiCred to create a personalized plan that fits your needs.",
    },
    {
      question: "Can I use my health insurance abroad if I travel outside my host country?",
      answer:
        "Yes! Many of EpiCred’s partners provide worldwide coverage so you're protected even when traveling outside your study destination.",
    },
    {
      question: "Can I opt for a health insurance plan after moving abroad?",
      answer:
        "Yes, even if your program doesn’t include insurance or you’ve already moved, EpiCred can still provide you with a suitable and comprehensive plan.",
    },
    {
      question: "Is health insurance for international students mandatory?",
      answer:
        "Yes, many countries including Australia, Canada, and Germany mandate health insurance for international students. EpiCred helps ensure you meet these requirements.",
    },
    {
      question: "How can EpiCred help me with my health insurance needs?",
      answer:
        "EpiCred partners with global insurance providers to offer students affordable and comprehensive coverage. Compare plans and choose the best one for your healthcare needs.",
    },
  ];
  

  
  

const FaqPage = () => {
  return (
    <div className="mt-16">
                <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
                   Frequently Asked
                    <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
                </h2>
      <FaqAccordion data={healthInsuranceFaqs} />
    </div>
  );
};

export default FaqPage;
