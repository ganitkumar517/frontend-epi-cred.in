import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        "question": "I got admission to a college in Canada from Pune. Can I get an education loan without property?",
        "answer": "You should start the process as soon as you get your admission letter. You can start even slightly before that because some lenders also start the process before the admission letter, and then they sanction it once you have received the letter."
    },
    {
        "question": "Can I get a 100% loan for my education?",
        "answer": "Yes, it is possible. There are many NBFCs in Bengaluru that provide 100% financing. This means you can get an education loan that will cover tuition, living, travel-related expenses. Banks do not provide 100% financing. They provide around 80-90% and the rest will be margin money."
    },
    {
        "question": "I don't have any collateral. Can I still get a loan for studying abroad?",
        "answer": "There are many students who do not have collateral or just do not want to pledge it. But do not worry, there are no-collateral education loan options available. You just need to have a co-applicant."
    },
    {
        "question": "I have already paid part of my tuition fees. Can I still apply for an education loan now?",
        "answer": "Do not worry, you can still apply. The loan amount can be adjusted accordingly. It's better to apply as early as possible, but if you've already paid, you can still get an education loan for the remaining amount."
    },
    {
        "question": "Is it better to take a loan from a bank or an NBFC in Bengaluru?",
        "answer": "It depends. Banks have lower interest rates, but the process is a bit lengthy, and for a high amount, you may have to pledge something as collateral. On the other hand, NBFCs are more flexible, they provide higher amounts without any collateral. The catch is that they have slightly higher interest rates."
    },
    {
        "question": "What if my admission letter is conditional? Can I still apply for a loan?",
        "answer": "You can start the loan process with a conditional offer. Final sanction happens after you submit the unconditional offer or final admission letter. EpiCred helps track this and ensures timely document updates to the lender."
    }
]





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
