import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        question: "Can I get an education loan without a co-applicant for studying in the USA or Canada?",
        answer:
            <><span className='font-bold'>Yes</span>, many international lenders like MPower Financing and Prodigy Finance offer education loans without a co-applicant specifically for students studying in the USA, Canada, or other major study destinations.</>,
    },
    {
        question: "Do I need collateral if I don’t have a co-applicant?",
        answer:
            "It depends on the lender. Some Indian lenders may ask for collateral if there’s no co-applicant, but international NBFCs like Prodigy or MPower do not require either.",
    },
    {
        question: "Which courses or programs increase my chances of loan approval without a co-applicant?",
        answer:
            "STEM courses, MBA, and programs at top-tier universities generally improve approval chances because they promise higher employability and salary potential.",
    },
    {
        question: "Is it possible to get a loan without a co-applicant if I’ve chosen a Tier-2 university?",
        answer:
            "It’s more difficult, but still possible. Your academic record, entrance test scores (like GRE/GMAT), and Statement of Purpose (SOP) will play a key role.",
    },
    {
        question: "Can students with gap years still get loans without a co-applicant?",
        answer:
            <><span className='font-bold'>Yes</span>, if the gap is justified with valid reasons (like work experience, medical, or preparation), and the overall profile remains strong.</>,
    },
    {
        question: "Will I need to show my I-20 or admission letter before applying?",
        answer:
            <><span className='font-bold'>Yes</span>, for most international lenders, an unconditional offer letter or I-20 is mandatory before they process your loan application.</>,
    },
    {
        question: "How do lenders evaluate my future earning potential without a co-applicant?",
        answer:
            "They assess your university’s ranking, course ROI, past employment data of graduates, your work experience (if any), and entrance test scores.",
    },
    {
        question: "Can I apply for a loan before my visa is approved?",
        answer:
            <><span className='font-bold'>Yes</span>, and in most cases, the loan sanction letter is needed to apply for a visa, especially for the USA, UK, and Canada.</>,
    },
];





const FaqPage = () => {
    return (
        <div className="mt-12">
            <h2 className=" text-center py-10 font-bold lg:text-2xl md:text-xl text-base relative">
                Frequently Asked
                <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
            </h2>
            <FaqAccordion data={faqProdigy} />
        </div>
    );
};

export default FaqPage;
