import FaqAccordion from '../common/FaqServices';

export const faqDataBlockedAccount = [
    {
      question: "Can I get my money back if my visa is rejected?",
      answer:
        "Yes! No need to worry you would be refunded the amount if your visa application is rejected.  ",
    },
    {
      question: "Can I open a Blocked Account if I am already in Germany?",
      answer:
        "Yes, you can open a Blocked Account even if you are already in Germany if you are a citizen of the United States of America, Australia, Canada, Israel, Japan, New Zealand, or South Korea. Since these countries don't require an entry visa for short stays, you can enter Germany as a tourist, either open the blocked account online or visit a local bank in person.",
    },
    {
      question: "Can I deposit more than the required amount?",
      answer:
        "Yes! €11,904 is only the minimum amount required for a Blocked Account in Germany to prove your financial stability to the authorities.",
    },
    {
      question: "Should I close the account after my studies?",
      answer:
        "Some providers automatically close your Blocked Account once you graduate. If for any reason you need to close your Blocked Account earlier than expected, you can do so by obtaining a Block Account Release document from the authorities.",
    },
    {
      question: "What is the minimum amount required for a Blocked Account for Germany?",
      answer:
        "You’ll need to transfer a minimum of EUR 11,172 to open a Blocked Account. Please note that this amount may vary, so it’s a good idea to verify the latest regulations directly with the German embassy or consulate to ensure you have the most up-to-date information. ",
    },
    {
      question: "How to transfer money to the Blocked Account in Germany?",
      answer:
        "Money can be transferred via International wire from your current bank account in your home country to the Blocked Account.  ",
    },
    {
      question: "Can I use the money in Blocked Account to pay tuition fees?",
      answer:
        "No, the blocked account is meant for covering your living expenses like travel, accommodation and utilities in Germany.",
    },
    {
      question: "How much money can I withdraw from a German Blocked Account?",
      answer:
        "Students can withdraw up to a limited amount of 931 euros from their Blocked Account per month. This money is first transferred to the current account from the Blocked Account. ",
    },
];



const FaqPage = () => {
  return (
    <div className="mt-16">
      <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-2xl md:text-xl text-base relative">
        Frequently Asked
        <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
      </h2>
      <FaqAccordion data={faqDataBlockedAccount} />
    </div>
  );
};

export default FaqPage;