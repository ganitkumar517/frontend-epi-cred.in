import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        question: "What factors determine student loan eligibility UK?",
        answer:
            "While different lenders have unique eligibility criteria, some common ones are age, citizenship, admission letter, and income stability. It is always advised to go through the lender’s website to figure out the eligibility criteria.",
    },
    {
        question: "Can I get an education loan for the UK from India?",
        answer:
            <><span className='font-semibold'>Yes!</span> You can get a secured or an unsecured education loan for the UK with competitive interest rates and flexible terms from India from various public or private banks, NFBCs and international institutions.</>,
    },
    {
        question: "Is it worth moving to the UK from India?",
        answer:
            <><span className='font-semibold'>Yes!</span> The UK offers diverse academic and job opportunities to international students.You can benefit greatly from the esteemed colleges and networking opportunities.</>,
    },
    {
        question: "How much education loan can I get for the UK?",
        answer:
            "You can get funding of up to 1.5 CR with a secured education loan from public or private banks at a low interest rate.",
    },
    {
        question: "What is the maximum amount that I can get from a loan with collateral for UK?",
        answer:
            "The maximum amount you can get for an education loan to the UK is 1.5 cr from public sector banks like SBI and UBI. The loan amount may vary depending on your collateral.",
    },
    {
        question: "What are the repayment criteria for education loans to study in UK?",
        answer:
            "According to the type of loan you have opted for, repayment policies can differ. With a secured loan you do not need to pay anything during the moratorium period.",
    },
    {
        question: "Can I get a 100% education loan to the UK?",
        answer:
            <><span className='font-semibold'>Yes</span>, you can! It is possible to get a 100% education loan to the UK which covers all your required expenses.</>,
    },
    {
        question: "Can I get an education loan without collateral for UK?",
        answer:
            <><span className='font-semibold'>Yes</span> Applicants can get an unsecured education loan that does not require them to provide any security or collateral to the lenders.</>,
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
