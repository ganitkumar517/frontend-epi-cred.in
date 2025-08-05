import Head from 'next/head';
import FaqAccordion from '@/components/services/common/FaqServices';

const faqDataEducationLoan = [
    {
        question: "What is an ROI calculator for education? ",
        answer:
            "It’s a tool that helps you estimate whether your investment in a degree will be financially worthwhile based on your costs and expected earnings.",
    },
    {
        question: "Can I use this tool for any country or course?",
        answer:
            <><span className='font-bold'>Yes,</span> the calculator is designed to work globally. Just enter tuition fees, loan terms, and expected salaries according to your destination.</>
    },
    {
        question: "How can I estimate my future salary after graduation?",
        answer:
            "Research industry salary reports, connect with alumni, and check platforms like Glassdoor or Payscale. Use average salaries from your country of study or job sector to make realistic projections.",
    },
    {
        question: "Which degrees generally have the highest ROI?",
        answer:
            "STEM fields, finance, medicine, and business degrees tend to generate high ROI because of high demand and pay increases. But personal interest and aptitude also play a role in long-term success.",
    },
    {
        question: "How do scholarships impact my education ROI?",
        answer:
            "Scholarships directly reduce your investment, leading to a quicker break-even point and a higher ROI. Even partial scholarships can significantly improve your financial outcomes.",
    },
    {
        question: "Does the country of study impact ROI?",
        answer:
            "In fact, studying in nations that have good post-study work prospects, high median incomes, and relatively lower education costs can make a big difference to your return on investment. The US, Canada, and Germany are popular for the same reason.",
    },
    {
        question: "Is it better to work before pursuing higher education?",
        answer:
            "Well, gaining work experience can help clarify your goals and improve your ROI by qualifying you for better roles or scholarships. It will also reduce opportunity cost during your study period.",
    },
    {
        question: "Is ROI higher for undergraduate or postgraduate programs?",
        answer:
            "Postgrad degrees typically earn greater pay, but come at a higher price. ROI varies based on your field, program prestige, and how closely the degree aligns with your career goals.",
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
