import FaqAccordion from '../common/FaqServices';

const simFaqs = [
  {
    question: "Which is the best International SIM Card?",
    answer:
      "Depends on your destination and needs. With International SIM Providers like Ubigi monthly top-up can start as low as 4 Euro in Europe and Tello offers plans starting at $10/month.",
  },
  {
    question: "Can I use an International SIM Card in any country?",
    answer:
      "Yes, International SIM Card works in multiple countries all around the world. With EpiCred you do not need to worry about buying a local SIM card.  ",
  },
  {
    question: "Are there any hidden charges with an International SIM Card?",
    answer:
      "With EpiCred’s trusted global International SIM Card providers you do not need to worry about any additional hidden charges. Our transparent communication and trusted advice help you select the perfect plan for your abroad studies.  ",
  },
  {
    question: "Can I keep my existing number while using an International SIM Card?",
    answer:
      "Yes! Generally, international plans allow students to keep their original phone numbers. Get in touch with EpiCred today to figure out if your International SIM Card provider meets this criteria. Keeping your current number while paying and switching to an affordable international plan lets you keep in touch with your friends and families.  ",
  },
  {
    question: "How does EpiCred’s SIM Card differ from local SIM cards in other countries?",
    answer:
      "With a local SIM card, you will be charged high roaming rates once out of the country. EpiCred’s international SIM card allows you to stay digitally connected without high roaming charges while crossing the border. We offer competitive affordable data and call plans designed specifically for international students.",
  },
  {
    question: "How does using an International SIM Card save money for students?",
    answer:
      "EpiCred’s International SIM Card saves you from high roaming charges which increases your phone bill. With our help, you can stay within your budget by choosing a low-cost plan serving all your connectivity needs.",
  },
  {
    question: "What data plans are available with an International SIM Card?",
    answer:
      "Trust partner brands of EpiCred offers a wide range of plans of different combinations of services provided suited for your lifestyle. Whether you are a heavy data user or long-call person we have got you covered! With our help determine the best plan.  ",
  },
  {
    question: "What happens if I need help while using my EpiCred SIM abroad?",
    answer:
      "Our dedicated team provides 24/7 support to guide you through any future problem. With us, you can easily resolve your technical or connectivity issues. We ensure a smooth and hassle-free experience.  ",
  },
  {
    question: "Can international students use an E-SIM?",
    answer:
      "Yes. Like many other international students, you too can choose an E-SIM instead of a physical one. EpiCred helps you choose the perfect provider for your E-SIM needs.",
  },
];



const FaqPage = () => {
  return (
    <div className="mt-16">


      <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-2xl md:text-xl text-base relative">
        Frequently Asked{' '}
        <span className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</span>
      </h2>

      <FaqAccordion data={simFaqs} />
    </div>
  );
};

export default FaqPage;
