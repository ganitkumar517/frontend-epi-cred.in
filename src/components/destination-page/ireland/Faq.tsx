import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        question: "Is Ireland a good option for Indian students?",
        answer:
            <><span className='font-semibold'>Yes</span>, indeed. Ireland is a good option for Indian students as there are many universities in Ireland that rank one of the top universities in the world.</>,
    },
    {
        question: "How much student loan can I get to study in Ireland?",
        answer:
            "This is not fixed. The amount you will get as an education loan completely depends on your profile and the terms of the lender.",
    },
    {
        question: "Should I take an international student loan in Ireland or from my home country?",
        answer:
            "It is good to take an education loan from your home country because an international loan will cost more and has a higher interest rate.",
    },
    {
        question: "Can I get a 100% scholarship in Ireland?",
        answer:
            "An excellent academic record and relevant work experience significantly enhance scholarship eligibility.",
    },
    {
        question: "How much Indian money is required to study in Ireland?",
        answer:
            "To study in Ireland, you will need at least 22,00,000 Indian rupees a year. This amount includes tuition fees, living expenses and other expenses. But this is not a set figure and will change how you maintain your lifestyle, which university you are in and the city you live in.",
    },
    {
        question: "Can I get a 20 lakhs education loan for Ireland without collateral?",
        answer:
            <><span className='font-semibold'>Yes</span>, you can. There are many NMFCs that provide loans without collateral and can give 20 Lakhs easily.</>,
    },
    {
        question: "What is the maximum amount of student loans you can get?",
        answer:
            "If you are a student going to Ireland for your studies, you can get a maximum of 1.5 CR.",
    },
    {
        question: "Can I get an education loan to study in Ireland if my CIBIL score is low?",
        answer:
            <><span className='font-semibold'>Yes</span>, this is possible. You can get an education loan even if your CIBIL score is low. But you will have to provide something as collateral that has good value in monetary terms.</>,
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
