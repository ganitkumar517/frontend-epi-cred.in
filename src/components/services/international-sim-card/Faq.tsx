import FaqAccordion from '../common/FaqServices';

const simFaqs = [
    {
      question: "Which is the best International SIM Card?",
      answer:
        "It depends on your destination and needs. For example, Ubigi offers plans starting at just 4 Euros in Europe, while Tello begins at $10/month. EpiCred helps you choose the best plan based on your study destination.",
    },
    {
      question: "Can I use an International SIM Card in any country?",
      answer:
        "Yes, International SIM Cards work across multiple countries. With EpiCred, you don’t need to worry about buying a separate SIM card for each country.",
    },
    {
      question: "Are there any hidden charges with an International SIM Card?",
      answer:
        "No. EpiCred works with trusted global SIM providers and ensures complete transparency—no hidden charges, just the right advice.",
    },
    {
      question: "Can I keep my existing number while using an International SIM Card?",
      answer:
        "Yes, many international SIM providers allow you to keep your current number. Contact EpiCred to confirm if your provider supports number retention.",
    },
    {
      question: "How does EpiCred’s SIM Card differ from local SIM cards in other countries?",
      answer:
        "Local SIMs may lead to high roaming charges. EpiCred’s SIM offers borderless connectivity with affordable plans tailored for international students.",
    },
    {
      question: "How does using an International SIM Card save money for students?",
      answer:
        "It avoids costly roaming fees. EpiCred helps students find budget-friendly international plans with enough data and call minutes for their needs.",
    },
    {
      question: "What data plans are available with an International SIM Card?",
      answer:
        "EpiCred partners with brands that offer a range of plans—from high-data packages to long-call bundles—based on your lifestyle.",
    },
    {
      question: "What happens if I need help while using my EpiCred SIM abroad?",
      answer:
        "You’ll get 24/7 customer support from EpiCred’s team to solve any technical or connection issues quickly and efficiently.",
    },
    {
      question: "Can international students use an E-SIM?",
      answer:
        "Yes. Many students prefer E-SIMs for convenience. EpiCred can help you select the best E-SIM provider for your needs.",
    },
  ];
  

  
  

const FaqPage = () => {
  return (
    <div className="mt-16">
                <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
                   Frequently Asked
                    <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
                </h2>
      <FaqAccordion data={simFaqs} />
    </div>
  );
};

export default FaqPage;
