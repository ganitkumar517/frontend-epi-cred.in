import Head from 'next/head';
import FaqAccordion from '@/components/services/common/FaqServices';

const faqDataEducationLoan = [
    {
        question: "So, how much money do I actually need to study abroad from India?",
        answer:
            "Honestly, there's no single price tag. You could be looking at anywhere from ₹10 lakh to over ₹50 lakh for a single year. It is a huge range because it really depends on big choices, like the country you pick, the specific university, and your day-to-day lifestyle. That budget has to cover everything: your tuition fees, rent, food, flights, and all the other personal expenses.",
    },
    {
        question: "What factors influence the total cost of studying abroad?",
        answer:
            "The most crucial variables that will influence the total cost of studying abroad are the chosen city and country, tuition fees in university, length of the course, accommodation type, diet, transportation, and personal lifestyle preference.",
    },
    {
        question: "Are tuition fees the biggest component of study abroad expenses?",
        answer:
            <><span className='font-bold'>Yes</span>, this is true. Tuition fees are a large part of expenses in total cost of studying abroad. This is evident in countries like the US, UK, and Australia.</>,
    },
    {
        question: "How can a cost of studying abroad calculator help me?",
        answer:
            "A cost calculator helps you estimate your total expenses based on your inputs like university, program, location, housing, food, commute habits, and more. This gives you a realistic budget upfront.",
    },
    {
        question: "Is the average cost of studying abroad the same for all countries?",
        answer:
            <><span className='font-bold'>No</span>. the cost is quite different on average. For instance, it can be much less expensive to study in Germany compared to the US or UK because of subsidized education and lower living expenses in certain cities.</>
    },
    {
        question: "Do I need to include visa and travel costs in my budget?",
        answer:
            <><span className='font-bold'>Absolutely</span>. Visa application fees, flight tickets, and sometimes travel insurance are essential expenses and should be added to your total study abroad cost estimate.</>
    },
    {
        question: "Which country has no fees for international students?",
        answer:
            "Germany, Norway, Austria, Finland, and Sweden provide Indians with free education. Although tuition fees are waived, students are sometimes asked to pay administrative charges and living costs in the form of scholarships or part-time jobs.",
    },
    {
        question: "Can I study abroad with 1 lakh?",
        answer:
            "Students should know that no foreign universities have such low fees of 1 lakh per year. However, in 2025, many universities in top study-abroad countries like Germany provide free courses to foreign students.",
    },
];



const FaqPage = () => {
    return (
        <div className="mt-16">
            <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-2xl md:text-xl  text-base relative">
                Frequently Asked
                <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
            </h2>

            <FaqAccordion data={faqDataEducationLoan} />
        </div>
    );
};

export default FaqPage;
