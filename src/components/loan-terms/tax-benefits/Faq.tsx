import FaqAccordion from '../../services/common/FaqServices';

const faqProdigy = [
    {
        question: "What is Section 80E of the Income Tax Act?",
        answer:
            "In simple words, under Section 80E of the income tax you can claim a deduction on interest paid on an education loan that was taken by you for higher studies. This section is to help reduce the burden of loan and tax liability. ",
    },
    {
        question: "What is the maximum benefit of 80E?",
        answer:
            "There is no maximum limit. All the interest paid on education loan can be claimed under Section 80E.",
    },
    {
        question: "Can I claim deduction on the principal amount of the education loan?",
        answer:
            <><span className='font-bold'>No</span>, under Section 80E, only the interest portion of the education loan EMI is eligible for tax deduction. The principal amount is not covered under this section."</>,
    },
    {
        question: "Can 80E be claimed in the new tax regime?",
        answer:
            "Please note that 80E benefits can only be claimed when you opt for the old tax regime. It cannot be claimed under the new tax regime.",
    },
    {
        question: "How long can I claim tax benefits on education loan interest?",
        answer:
            "You can claim deductions for a maximum of 8 consecutive financial years, starting from the year you begin repaying the loan, or until the interest is fully paid, whichever is earlier.",
    },
    {
        question: "What type of courses qualify for Section 80E tax benefits?",
        answer:
            "So whatever education loan you take for higher studies in India or even abroad, it will give you Section 80E tax benefit. You can avail this benefit for full-time or part-time postgrad, grad, professional, and vocational courses.",
    },
    {
        question: "Can NRIs claim education loan income tax benefit?",
        answer:
            <><span className='font-bold'>Yes</span>, indeed, NRIs who are paying taxes in India and have taken an education loan from an approved Indian financial institution can claim benefits under Section 80E.</>,
    },
    {
        question: "Is the education loan tax benefit available for studies in India only?",
        answer:
            <><span className='font-bold'>No</span>, this benefit is not limited only to India. You can claim benefits for an education loan for studies abroad as well.</>,
    },
    {
        question: "Can I claim 80E for an education loan taken from a friend or family member?",
        answer:
            <><span className='font-bold'>No</span>, the loan must be from a recognized bank, NBFC, or approved charitable institution to qualify for tax benefits under Section 80E.</>,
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
