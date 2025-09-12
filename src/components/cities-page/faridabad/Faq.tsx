import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "I’m from Faridabad and planning to study abroad. Can I get a 100% education loan?",
        "answer": "Yes, that is absolutely possible. Public and private banks may ask for margin money when applying for an education loan through them. But there are many NBFCs like Avance, InCred Finance and Auxilo that will provide 100% financing for your study abroad education. You will not have to pay anything from your pocket."
    },
    {
        "question": "Which bank gives the lowest interest rate for education loans in Faridabad? ",
        "answer": "In most cases, public banks are the best options if you want to get the lowest interest rates for an equated loan in Faridabad. Banks like SBI and Bank of Baroda are well-known for this."
    },
    {
        "question": "Do I need to show collateral to get an education loan?",
        "answer": "This is not necessary in all cases. You will need collateral only if you are applying for a secured education loan. On the other hand, if it is an unsecured education loan, the lender will focus more on your academic record, your co-applicant's financial history and your future potential earnings after completing the program."
    },
    {
        "question": "Can I apply for a loan before getting my admission letter?",
        "answer": "There are some lenders that offer conditional education loan offers. This means everything, like the process, will start before you get the admission letter, and the disbursal of money will happen once you get an unconditional offer letter from your university, which you applied to."
    },
    {
        "question": "Do lenders in Faridabad require local address proof for education loan processing? ",
        "answer": "Some lenders may ask for local address proof or a current residence proof if you are applying through a branch in Faridabad. In case you are a local resident, your Aadhaar or utility bills will be enough. Non-residents are also eligible to apply; they may be asked to submit some extra documents."
    },
    {
        "question": "I don’t have a PAN card yet. Can I still apply? ",
        "answer": "You will need a PAN card for most financial transactions, and an education loan is no exception. So, it is better that you apply as soon as possible for one so that you get enough time to compare different education loan options."
    },
    {
        "question": "I am going to study in the US next year. When should I start applying for a loan?",
        "answer": "You should start the loan process as soon as you get your admission letter. In fact, you can even begin a little earlier. Some lenders allow you to start the application process before you receive the admission letter, and they give final approval once the letter is submitted."
    },
    {
        "question": "I have already paid part of my tuition fees. Can I still apply for an education loan now?",
        "answer": "Yes, definitely! If you have already paid part of your tuition fee and want to take a loan for the rest of the fee, you can definitely do so. Just provide whatever documents the lender requires to, and you'll receive money as an educational loan."
    },
]





const FaqPage = () => {
    return (
        <div className="">
            <h2 className=" text-center py-10 font-bold lg:text-2xl md:text-xl text-base relative">
                Frequently Asked
                <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
            </h2>
            <FaqAccordion data={faqProdigy} />
        </div>
    );
};

export default FaqPage;
