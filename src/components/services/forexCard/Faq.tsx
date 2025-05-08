import FaqAccordion from '../common/FaqServices';

const faqData = [
    {
      question: "How to get a Forex card for studying abroad?",
      answer:
        "Many banks in India offer Forex Cards. You can apply online through the bank's website or offline by visiting a branch. Provide the necessary documents, and you’ll receive the card within 7 days.",
    },
    {
      question: "Which Forex card is best for students?",
      answer:
        "The best Forex card depends on individual needs. A single currency card may suit some students, while others may prefer a multicurrency card for flexibility. Choose based on your travel and usage requirements.",
    },
    {
      question: "Is a Forex card useful for students?",
      answer:
        "Yes, a Forex card is highly useful for students going abroad. It offers benefits such as enhanced security, protection from currency rate fluctuations, and convenience for international transactions.",
    },
    {
      question: "How do I check the balance on my Forex card?",
      answer:
        "You can check your Forex card balance online through the bank’s net banking portal or mobile app, or by contacting the bank’s customer care service.",
    },
    {
      question: "Can I withdraw money from my Forex card?",
      answer:
        "Yes, you can withdraw cash from international ATMs that accept your card’s network (Visa, MasterCard, etc.). Note that ATM withdrawal charges and currency conversion fees may apply. Always check the daily limit and use secure ATMs.",
    },
    {
      question: "Are there any charges for using a Forex card at POS terminals abroad?",
      answer:
        "Yes, using a Forex card at POS terminals abroad may incur transaction fees ranging from 1% to 3% depending on the card issuer. Currency conversion charges may also apply if the transaction is in a different currency. Always check the card’s fee structure.",
    },
    {
      question: "What to do if I lose my Forex card?",
      answer:
        "Immediately contact the card issuer’s customer care to block the card and prevent misuse. Most Forex card providers offer 24/7 support for such emergencies.",
    },
    {
      question: "How long is the Forex card for Indian students valid?",
      answer:
        "Forex cards for Indian students are typically valid for 3 to 5 years. The expiry date is printed on the card. If it expires with funds still on it, you can transfer the balance to a new card or request a refund.",
    },
  ];
  

const FaqPage = () => {
  return (
    <div className="mt-16">
                <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
                   Frequently Asked
                    <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
                </h2>
      <FaqAccordion data={faqData} />
    </div>
  );
};

export default FaqPage;
