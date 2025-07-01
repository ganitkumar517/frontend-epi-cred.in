import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        question: "Is education cheap in France?",
        answer: "Comparatively yes! Public Universities in France has subsidized schemes for students pursuing higher education.",
    },
    {
        question: "What bank would give an education loan to France?",
        answer: "There are many public sector banks like SBI, UBI and Private sector Banks like ICICI and Axis bank which give out education loan to France to international students. Research well before choosing a lender.",
    },
    {
        question: "Do I have to repay my loan while studying?",
        answer: "Most lenders do not require any payment during the moratorium period (the duration of the course plus grace period of 6 months to a year after you graduate). Make sure to check your lenders repayment policies as they may differ.",
    },
    {
        question: "What is the maximum amount of education loan to France?",
        answer: "The maximum amount of education loan students can get is 1.5cr from public sector banks like SBI or UBI. For loans of such high amounts banks usually require a collateral.",
    },
    {
        question: "Who is the guarantee of student loan to France?",
        answer: "Applicants need to provide a co-signer or guarantee for an education loan to France. Usually, parents or guardians are co-signers of the loan.",
    },
    {
        question: "Which bank is best for students to get an education loan to France?",
        answer: "Students have the option to choose from numerous options in the market. Some famous choices for international students to get an education loan to France is SBI, UBI, Axis Bank, ICICI and Bank of Baroda. Research well before choosing one.",
    },
    {
        question: "Can I get a 100% education loan to France?",
        answer: <><span className='font-semibold'>Yes!</span> Both public and private sector banks offer 100% education loan coverage depending on your financial status and collateral provided.</>,
    },
    {
        question: "What is the interest rate of education loan to France?",
        answer: "Depending on the type of loan -secured or unsecured you can choose from various banks for study loan to Australia. Some famous banks are SBI, Axis Bank and ICICI Bank which provide education loan for students.",
    },
    {
        question: "What is the interest rate of education loan to France?",
        answer: "Interest rate for education loan may vary greatly between a secured vs unsecured loan depending on the lender. It can range anywhere between 8.55% to 14% per annum.",
    },
];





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
