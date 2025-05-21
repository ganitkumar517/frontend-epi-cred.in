import FaqAccordion from '../common/FaqServices';

const faqDataGIC = [
    {
      question: "What is a good time to buy a GIC in Canada?",
      answer:
        "If you are a student, one of the best times to purchase a GIC is before you apply for a student visa. The GIC is an important part of your application. In short, when you apply, you will be required to show proof of the GIC of CAD 20,635. ",
    },
    {
      question: "What documents are required to open a GIC account?",
      answer:
        "You must provide a copy of your passport, and PAN card as well as a university offer or acceptance letter, and proof of enrolment/admission at a designated learning institution in Canada.",
    },
    {
      question: "Can I access the funds in my GIC account before the end of the term?",
      answer:
        "The type of GIC you select will determine how accessible your funds will be. A non-cashable GIC will lock your funds until maturity, while a cashable GIC lets you withdraw your money at any time (but may limit the amount withdrawn). Equity-linked GICs are meant to produce returns based on market performance and may have differing access conditions. ",
    },
    {
      question: "How much money do I need to deposit into a GIC account?",
      answer:
        "You usually have to deposit at least CAD 20,635 into the GIC account. This amount will be paid out in instillments throughout the year to assist with your living expenses in Canada. ",
    },
    {
      question: "Which banks in Canada give GIC accounts for international students?",
      answer:
        <div>
          <p>There are many banks that will give you a GIC account in Canada. Some popular banks are:</p>
          <ul className='list-disc pl-6 font-bold pt-2 space-y-2'>
            <li>ICICI Bank Canada</li>
            <li>Scotiabank</li>
            <li>SBI Canada Bank</li>
            <li>CIBC</li>
            <li>Royal Bank of Canada</li>
          </ul>
        </div>,
    },
    {
      question: "How long does it take to receive a GIC certificate after transferring funds?",
      answer:
        "See, this depends on the bank to which you have applied. Generally, this can take 3 to 4 days. If you want to expedite this process, connect with EpiCred. ",
    },
    {
      question: "Do I earn interest on my GIC deposit?",
      answer:
        "Yes, GIC accounts earn a fixed interest rate set by the bank. However, the interest amount is usually small due to the short deposit period. ",
    },
    {
      question: "Can I transfer my GIC funds to another bank after arriving in Canada?",
      answer:
        "No, the GIC stays where it was originally opened until all payments have been made. After all payments are made you can transfer your funds. ",
    },
];



const FaqPage = () => {
  return (
    <div className="mt-16">
      <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-2xl md:text-xl text-base relative">
        Frequently Asked
        <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
      </h2>
      <FaqAccordion data={faqDataGIC} />
    </div>
  );
};

export default FaqPage;