import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        question: "How much student loan can I get to study in the USA?",
        answer:
            "This completely depends on various factors like from where you are applying for your loan, your academic background, collateral you can provide, etc. If everything is good, you can get maximum 3 Cr as well.",
    },
    {
        question: "WhicCan I get a 100% loan to study in the USA?",
        answer:
            <><span className='font-semibold'>Yes</span>, this is possible. There are many private banks and NBFCs that provide 100% education loan. In order to get 100% education loan, they will evaluate your academic history and the prestige of the university you are applying to.</>,
    },
    {
        question: "Who is eligible for study loan for the USA?",
        answer:
            "To be eligible for an education loan for the USA, you need to between 16 to 35 years. With that, you need to be an Indian citizen and should have received an offer letter from a recognized university.",
    },
    {
        question: "Should I take an international student loan in the USA or from my home country?",
        answer:
            "If you avail of a student loan in America, interest is as low as 8% or as much as 19%. But better go for one back home, because interest over there is close to 10.25%.",
    },
    {
        question: "Is USA a good option for Indian students?",
        answer:
            "USA has remained the most desired destination for foreign students pursuing higher studies. US Citizenship and Immigration Services (USCIS) reports that 337,630 Indian students travelled to the USA for higher studies in 2024. Indian students in the US increased by 141.2% in 2024.",
    },
    {
        question: "Can I get a 100% scholarship in the USA?",
        answer:
            "So, like, some colleges fully have a 100% tuition fee waiver, but others give you only a partial one. And then there are these groups that let you spend money on certain things only. And when it comes to scholarships, some only cover tuition and fees, but some cover airfare and other expenses as well.",
    },
    {
        question: "How much Indian money is required to study in USA?",
        answer:
            "Education in the USA can be very variable in terms of cost based on the university, location, and course of study. Generally, undergraduate programs can cost between around ₹20 lakhs to ₹1 crore annually for tuition and living costs. For master's programs, the cost can be between ₹15 lakhs to ₹80 lakhs annually, based on the type of degree and institution. Other costs like accommodation, food, travel, and medical insurance also need to be added.",
    },
    {
        question: "Which state is better in USA for Indian students?",
        answer:
            "The best state in the USA for Indian students is based on the quality of education, job market, and affordability. California is good for tech and startups but costly, whereas Texas is cheap in tuition fees and has a good job market. New York is good in universities and career opportunities but very costly to live. Massachusetts is for research work with Harvard and MIT but may be costly. Illinois and Georgia are for quality education at a reasonable price and expanding job markets. The best state is subjective based on your field of study, affordability, and career aspiration.",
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
