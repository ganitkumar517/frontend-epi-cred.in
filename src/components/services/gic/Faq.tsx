import FaqAccordion from '../common/FaqServices';

const faqDataGIC = [
    {
      question: "What is a good time to buy a GIC in Canada?",
      answer:
        "If you are a student, the best time to purchase a GIC is before applying for a student visa. A GIC of CAD 20,635 is a required part of your visa application.",
    },
    {
      question: "What documents are required to open a GIC account?",
      answer:
        "You need to provide a copy of your passport and PAN card, a university offer or acceptance letter, and proof of enrollment at a designated learning institution in Canada.",
    },
    {
      question: "Can I access the funds in my GIC account before the end of the term?",
      answer:
        "It depends on the type of GIC. A non-cashable GIC locks your funds until maturity, while a cashable GIC allows withdrawals (with possible limitations). Equity-linked GICs have different access rules based on market performance.",
    },
    {
      question: "How much money do I need to deposit into a GIC account?",
      answer:
        "You usually need to deposit at least CAD 20,635 into your GIC account. This amount is paid out in installments throughout the year to support your living expenses in Canada.",
    },
    {
      question: "Which banks in Canada give GIC accounts for international students?",
      answer:
        "Popular banks that offer GIC accounts to international students include ICICI Bank Canada, Scotiabank, SBI Canada Bank, CIBC, and Royal Bank of Canada.",
    },
    {
      question: "How long does it take to receive a GIC certificate after transferring funds?",
      answer:
        "The timeline depends on the bank, but typically it takes 3 to 4 days. To speed up the process, you can reach out to EpiCred for assistance.",
    },
    {
      question: "Do I earn interest on my GIC deposit?",
      answer:
        "Yes, you earn a fixed interest rate on your GIC deposit, but the amount is usually small due to the short term of the deposit.",
    },
    {
      question: "Can I transfer my GIC funds to another bank after arriving in Canada?",
      answer:
        "No, the GIC must remain with the original bank until all scheduled payments are completed. After that, you can transfer the remaining funds.",
    },
  ];
  
  

const FaqPage = () => {
  return (
    <div className="mt-16">
                <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
                   Frequently Asked
                    <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
                </h2>
      <FaqAccordion data={faqDataGIC} />
    </div>
  );
};

export default FaqPage;
