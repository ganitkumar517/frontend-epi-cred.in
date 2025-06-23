import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        question: "What is margin money in education loans?",
        answer:
            "Margin money in education loans refers to the percentage of the total education cost that the student or their family must fund themselves. The rest is financed by the lender.",
    },
    {
        question: "Is margin money required for all education loans?",
        answer:
            <><span className='font-bold'>No,</span> margin money is not required for all the education loans. Public banks and private banks often require margin money. But, if you do not want to pay margin money, NBFCs should be your option. NBFCs do not require margin money.</>,
    },
    {
        question: "How much margin money do public banks usually require?",
        answer:
            "Public banks typically require 10% to 15% margin money, particularly for overseas education loans. This means you will need to contribute this percentage from your own funds toward the total cost.",
    },
    {
        question: "Why do some lenders ask for 0% margin money?",
        answer:
            "Some lenders provide 0% margin money to entice more students and make the loan process easier. This implies that they pay the full cost of education, lessening initial financial burden on families.",
    },
    {
        question: "Do I have to arrange my margin money immediately?",
        answer:
            "Well, you can deposit the margin money when the loan is granted. There are several banks that also provide an option of paying margin money per semester.",
    },
    {
        question: "Are there government schemes that reduce margin money?",
        answer:
            <><span className='font-bold'>Yes,</span> schemes like the Padho Pardesh and Dr. Ambedkar Subsidy Scheme may reduce or cover margin money for eligible students from economically weaker or minority backgrounds.</>,
    },
    {
        question: "How can I calculate the margin money required?",
        answer:
            "In Margin money is calculated by subtracting the sanctioned loan amount from the total cost of education. The remainder is the amount you need to fund on your own.",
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
