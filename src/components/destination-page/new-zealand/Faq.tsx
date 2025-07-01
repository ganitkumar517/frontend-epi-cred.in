import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        question: "Who is eligible for a study loan to study in New Zealand?",
        answer:
            "An individual who is at least 18 years old and has got an offer letter from a recognized university in New Zealand will be eligible to apply for an education loan to study in New Zealand. ",
    },
    {
        question: "Can I get a 100% loan to study in New Zealand?",
        answer:
            <><span className='font-semibold'>Yes!</span> It is possible to get a 100% loan to study in New Zealand. But for this, you should have a strong academic background, and if you have good work experience, that will add more value. Apart from these factors, what assets you are providing as collateral also matters.</>,
    },
    {
        question: "How much Indian money is required to study in New Zealand?",
        answer:
            "The money you need to study in New Zealand depends on the level of program you are going for. For a 3-year PhD, it will cost at least 45 lakh Indian rupees, and for postgraduate, it will be a minimum of 30 lakh. For an undergraduate and an MBA, it will be a minimum of 30 lakh and 25 lakh, respectively.",
    },
    {
        question: "Should I take an international student loan in New Zealand or from my home country?",
        answer:
            "It is good if you take the loan from your home country only. There is an option to take an education loan in the country you want to study, but the interest rates will be very high for international students.",
    },
    {
        question: "How much loan can I get to study in New Zealand?",
        answer:
            "The amount you get depends on the lender and your profile. Generally, there are high chances of getting a big amount from NBFCs and public sector banks, but your profile should be really good.",
    },
    {
        question: "What should I provide as collateral for my loan to study in New Zealand?",
        answer:
            "It could be FD, property, or any other big asset that has good value in monetary terms.",
    },
    {
        question: "What is the repayment period for an education loan?",
        answer:
            "The usual repayment period to repay your education loan remains between 10 and 15 years.",
    },
    {
        question: "Are there tax benefits on education loans for New Zealand?",
        answer:
            <><span className='font-semibold'>Yes,</span> under Section 80E of the Income Tax Act, the interest paid on your education loan is eligible for tax deduction for up to 8 years.</>,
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
