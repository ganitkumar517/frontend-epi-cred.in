import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        question: "How much do you need to loan to study in Germany?",
        answer:
            "The loan amount depends on the course you will pursue in Germany. You can get an education loan of up to 1.5cr from public and private banks for an education loan to Germany.",
    },
    {
        question: "Are Blocked Accounts required to study in Germany?",
        answer:
            <><span className='font-semibold'>Yes!</span> Blocked Accounts are one of the ways by which you can prove to German authorities that you have enough financial resources to bear your living expenses in Germany.</>,
    },
    {
        question: "Can I get an education loan to Germany without collateral? ",
        answer:
            <><span className='font-semibold'>Yes!</span> You can get an education loan to Germany without any collateral with an unsecured loan. Some private banks and NBFCs offer unsecured loans to students who can not put up any security or collateral.</>,
    },
    {
        question: "Is Germany costly for Indians?",
        answer:
            "Depends on a variety of factors. Germany has many scholarships, especially for international students and they also offer free courses.",
    },
    {
        question: "How much proof of funds is required for studying in Germany?",
        answer:
            "You need to prove your financial standing to German authorities by depositing a minimum amount of €11,904 in your Blocked Account before you apply for a visa. Even to secure an education loan, you need to disclose your financial resources to lenders. ",
    },
    {
        question: "Can I get a 100% education loan to Germany?",
        answer:
            <><span className='font-semibold'>Yes!</span> It is possible to get a 100% education loan for Germany. You need to check with your lender to see the listed expenses they cover with an education loan.</>,
    },
    {
        question: "Is it worth to study in Germany?  ",
        answer:
            "Germany is one of the top favourite destinations of Indian international students. Comparatively less tuition fees and vast employment options attract a large number of Indian students every year.",
    },
    {
        question: "When do I need start repaying my education loan?",
        answer:
            "Lenders do not usually require any repayments during the moratorium period (duration of studies + 6 months to 1 Year after graduation). Though you might be required to pay a simple interest rate amount with some lenders. Make sure to check repayment policies before applying for an education loan.",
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
