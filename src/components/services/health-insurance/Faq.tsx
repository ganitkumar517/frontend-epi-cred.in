import FaqAccordion from '../common/FaqServices';
import Script from 'next/script';

const healthInsuranceFaqs = [
  {
    question: "What type of Health Insurance is available for international students?",
    answer:
      "EpiCred has partnered with globally recognized health insurance providers to customize the perfect health insurance plan for students, offering coverage for a variety of medical services, depending on their unique medical needs, situations, and academic destinations.  ",
  },
  {
    question: "What does health insurance for international students typically cover?",
    answer:
      "EpiCred has comprehensive health insurance plans by various global partners. It covers a wide range of services, including doctor’s visits, emergency medical treatments, hospitalization, surgery, prescription medications, and mental health support depending on the country you choose. EpiCred’s well-rounded plan has a year-round protective plan.  ",
  },
  {
    question: "Is mental health care included in international student health insurance?",
    answer:
      "Yes! Our global partner brands offer holistic services to help students adjust to life abroad. With EpiCred students can access mental health services like counselling and therapy. Check today to verify whether your plans include these services.  ",
  },
  {
    question: "Does EpiCred offer coverage for pre-existing conditions?",
    answer:
      "Yes! You can get coverage on pre-existing conditions depending on the condition. Talk to our experts at EpiCred to customize the perfect health insurance plan for you.",
  },
  {
    question: "Can I use my health insurance abroad if I travel outside my host country?",
    answer:
      "Yes! Many of our partners offer worldwide coverage ensuring you are protected no matter where you travel. Verify the details of your health insurance plan with our experts today.  ",
  },
  {
    question: "Can I opt for a health insurance plan after moving abroad?",
    answer:
      "Yes! If your program or university does not provide sufficient coverage or does not have any health insurance plan get in touch with our experts at EpiCred today. Even after you have moved abroad we can provide you with a comprehensive and customized health insurance plan.",
  },
  {
    question: "Is health insurance for international students mandatory?",
    answer:
      "Yes! Depending on your chosen country for your overseas education you might need mandatory health insurance coverage. Countries like Australia, Canada, and Germany, have mandated health insurance coverage for international students.",
  },
  {
    question: "How can EpiCred help me with my health insurance needs?",
    answer:
      "Our trusted global partners offer comprehensive and affordable coverage plans for international students. With global protection and a variety of services, EpiCred has got all your healthcare needs covered. Simply compare services and choose the best one for your needs.",
  },
];



const FaqPage = () => {
  return (
    <div className="mt-16">
      <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-2xl md:text-xl text-base relative">
        Frequently Asked{" "}
        <span className="text-gradient ml-2 inline">Questions</span>
      </h2>

      <FaqAccordion data={healthInsuranceFaqs} />
    </div>
  );
};

export default FaqPage;
