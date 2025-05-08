import FaqAccordion from '../common/FaqServices';

export const faqDataBlockedAccount = [
    {
      question: "Can I get my money back if my visa is rejected?",
      answer:
        "Yes! If your visa application is rejected, you will be refunded the full amount from your Blocked Account.",
    },
    {
      question: "Can I open a Blocked Account if I am already in Germany?",
      answer:
        "Yes, you can open a Blocked Account in Germany if you're already there and a citizen of countries like the USA, Australia, Canada, Israel, Japan, New Zealand, or South Korea. You can open it online or by visiting a local bank.",
    },
    {
      question: "Can I deposit more than the required amount?",
      answer:
        "Yes! €11,904 is only the minimum required. You can deposit more if you'd like to show additional financial stability.",
    },
    {
      question: "Should I close the account after my studies?",
      answer:
        "Some providers automatically close the Blocked Account after you graduate. If needed, you can close it earlier by obtaining a Blocked Account Release document from the authorities.",
    },
    {
      question: "What is the minimum amount required for a Blocked Account for Germany?",
      answer:
        "You must transfer a minimum of EUR 11,172 to open a Blocked Account, though the amount may vary. Always check with the German embassy or consulate for the most current figure.",
    },
    {
      question: "How to transfer money to the Blocked Account in Germany?",
      answer:
        "You can transfer money via international wire transfer from your bank in your home country to the Blocked Account.",
    },
    {
      question: "Can I use the money in Blocked Account to pay tuition fees?",
      answer:
        "No, the Blocked Account funds are for covering living expenses such as accommodation, transport, and daily needs—not for tuition.",
    },
    {
      question: "How much money can I withdraw from a German Blocked Account?",
      answer:
        "Students can withdraw up to €931 per month. This amount is first transferred to your German current account before you can access it.",
    },
  ];
  
  

const FaqPage = () => {
  return (
    <div className="mt-16">
                <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
                   Frequently Asked
                    <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
                </h2>
      <FaqAccordion data={faqDataBlockedAccount} />
    </div>
  );
};

export default FaqPage;
