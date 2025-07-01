import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        question: "Can I get a 100% study loan to Australia?",
        answer:
            <><span className='font-semibold'>Yes!</span> You can get a 100% education loan to Australia depending your financial status. Connect with our financial experts at EpiCred to learn more.</>,
    },
    {
        question: "When do I have to repay my education loan?",
        answer:
            "Most lenders do not require any payment during the moratorium period (duration of the course + grace period of 6 months up to 1 year). You should definitely check repayment policies of the bank before applying for an education loan.",
    },
    {
        question: "What is the maximum amount for which I can get an education loan?",
        answer:
            "You can get an education loan of up to 1.5cr with private and public sector banks like Axis bank and SBI depending on your collateral.",
    },
    {
        question: "Can I get an education loan for Australia without any collateral?",
        answer:
            <><span className='font-semibold'>Yes!</span> Students can apply for an unsecured loan which does not require any collateral with private or public sector banks, NBFCs and international lenders. These loans are usually sanctioned at a higher interest rate.</>,
    },
    {
        question: "Should I move to Australia for higher studies?",
        answer:
            "Australia offers great work benefits and diverse culture which has made it a hotspot among international students. You can benefit greatly by pursuing your higher education from Australia. ",
    },
    {
        question: "Is education in Australia cheap?",
        answer:
            "It depends on your course and whether or not you are enrolled in a public university or private university. Tuition fees can range anywhere between",
    },
    {
        question: "What factors determine the eligibility of Student loans Australia?",
        answer:
            "Depending upon the lender the eligibility criteria of students applying for education loan to Australia vary. Some common ones are Indian citizenship and a minimum age of 18 years.",
    },
    {
        question: "What are some famous banks offering educational loans for Australia?",
        answer:
            "Depending on the type of loan -secured or unsecured you can choose from various banks for study loan to Australia. Some famous banks are SBI, Axis Bank and ICICI Bank which provide education loan for students.",
    },
    {
        question: "What is the interest rate of a study loan for Australia?",
        answer:
            "Interest rate depends on the type of loan you apply for and the total cost of your course fees in Australia. It can range anywhere between 9% to 12%.",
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
