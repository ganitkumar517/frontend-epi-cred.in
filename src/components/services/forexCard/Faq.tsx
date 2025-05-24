import FaqAccordion from '../common/FaqServices';

const faqData = [
    {
      question: "How to get a Forex card for studying abroad?",
      answer:
        " So Many banks in India offer Forex Cards. You can apply online through the bank's website or offline by visiting a branch. Provide the necessary documents, and you’ll receive the card within 7 days.",
    },
    {
      question: "Which Forex card is best for students?",
      answer:
        "Which Forex card is best depends on an individual’s needs. For some, a card with single currency support can be best, but for others, the multicurrency option would be a feasible choice. So, this depends on what you expect from the card. ",
    },
    {
      question: "Is a Forex card useful for students?",
      answer:
        "Yes, definitely. A Forex card is like a boon for students who are going to study abroad. It gives many benefits like more security, removes currency rate fluctuations challenge, and many more. ",
    },
    {
      question: "How do I check the balance on my Forex card?",
      answer:
        "You can verify your Forex card balance online by visiting the net banking website or mobile application of the bank or by contacting customer care. ",
    },
    {
      question: "Can I withdraw money from my Forex card?",
      answer:
        "Yes, you can withdraw money from your Forex card at international ATMs. Just make sure the ATM takes your card's network (Visa, MasterCard, etc.). There could be withdrawal charges, like from the ATM and also from your card issuer. Be aware of daily withdrawal limits and currency conversion charges. Always use safe ATMs for security. ",
    },
    {
      question: "Are there any charges for using a Forex card at POS terminals abroad?",
      answer:
        "Yes, you will need to pay charges to spend on a Forex card at POS machines overseas. There will be a transaction charge in some cases, which will range from 1% to 3% of the value you spend, depending on who gives you the card. There will be a currency conversion charge also on some Forex cards if you spend in a foreign currency. Always check your card’s terms and conditions for specific fees. ",
    },
    {
      question: "What to do if I lose my Forex card?",
      answer:
        "f your Forex card is lost, the first step is to immediately call the card issuer and report it to block the card and avoid any misuse. Most of the top Forex cards for Indian students provide customer care 24/7 for this.",
    },
    {
      question: "How long is the Forex card for Indian students valid?",
      answer:
        "The validity of the best Forex card for Indian students tends to be between 3 and 5 years, depending on the issuing company. The expiry date will be printed on your card, and you can make many trips within the period. If your card has funds in it and is about to expire, you can typically transfer the balance to a new card or get a refund so that you have access to your money without any interruption. ",
    },
];



const FaqPage = () => {
  return (
    <div className="mt-16">
      <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-2xl md:text-xl text-base relative">
        Frequently Asked
        <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
      </h2>

      <FaqAccordion data={faqData} />
    </div>
  );
};

export default FaqPage;