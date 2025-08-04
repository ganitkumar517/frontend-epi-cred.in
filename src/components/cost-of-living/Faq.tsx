import Head from 'next/head';
import FaqAccordion from '@/components/services/common/FaqServices';

const faqDataEducationLoan = [
    {
        question: "Is EpiCred’s cost-of-living comparison tool free to use?",
        answer: <><span className='font-bold'>Yes,</span> EpiCred offers a free version with all basic comparison features. Premium plans provide additional features like export reports and personalized recommendations.</>
    },
    {
        question: "What is the process to find out the cost-of-living comparison tool?",
        answer: (
            <>
                <p>
                    A simple 6-step process makes your life easy. Try this cost-of-living comparison tool for your budget estimation.
                </p>
                <p className='mt-6'>
                    Step 1: Go to the tool and select the living calculator, and add basic details like Name, Email, and Phone.
                </p>
                <p>
                    Step 2: Select the Country and select the city of your choice.
                </p>
                <p>
                    Step 3: Choose the accommodation from the given options, like- On campus, Shared Apartment with roommates, Private Apartment, etc. Other than this, you may also answer where would you like to live etc.
                </p>
                <p>
                    Step 4: In this step, you must give an answer related to your lifestyle, like what type of restaurant you visit & how frequently you eat out each week.
                </p>
                <p>
                    Step 5: Select the most suitable option for the mode of commute to your university.
                </p>
                <p>
                    Step 6: Answer the miscellaneous questions, and you will get the cost of living in any country.
                </p>
                <p>
                    The tool answers not only in the Indian currency but also easily interchange to different currencies
                </p>
            </>
        ),
    },
    {
        question: "How accurate is EpiCred’s cost-of-living comparison tool?",
        answer: "EpiCred uses real-time verified data from authentic local sources and combines it with machine learning algorithms to maintain high accuracy. It’s one of the most trusted tools for financial planning globally.",
    },
    {
        question: "Can I compare more than two countries in this tool?",
        answer: <><p><span className='font-bold'>Yes!</span> You can compare multiple cities and countries simultaneously. EpiCred also provides a ranking chart of the cost of living by country.</p></>,
    },
    {
        question: "Can I compare the different colleges' fees in this tool?",
        answer: <><span className='font-bold'>Absolutely.</span> EpiCred relies on verified data, and you can easily compare different costs of living. This is the reason the tool is more reliable for financial decisions.</>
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
