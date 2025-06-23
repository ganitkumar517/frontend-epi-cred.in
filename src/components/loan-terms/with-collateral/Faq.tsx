import FaqAccordion from '../../services/common/FaqServices';

const faqWithoutCollateral = [

    {
        question: "What types of assets can be used as collateral?  ",
        answer:
            "Residential/commercial property, FDs, insurance policies, and government bonds.  "
    },
    {
        question: "What happens if I default on the loan? ",
        answer:
            "The lender can sell your collateral to recover the pending dues. ",
    },
    {
        question: "Can NRIs apply for education loans with collateral? ",
        answer:
            <><span className='font-bold'>Yes</span>, if they hold an Indian passport. OCIs cannot apply for foreign study loans.</>,
    },
    {
        question: "Can I use my relative’s property as collateral? ",
        answer:
            <><span className='font-bold'>Yes</span>, third-party collateral is accepted by many lenders. </>,
    },
    {
        question: "Are tax benefits available on secured loans? ",
        answer:
            <><span className='font-bold'>Yes</span>, under Section 80E for the interest paid on education loans.  </>,
    },
    {
        question: "What are the pros and cons of education loans with collateral? ",
        answer:
            "The pros and cons of the education loan with collateral are listed here:\n " +
            "Pros: \n" +
            "→ Higher loan amount   \n" +
            "→ Lower interest \n" +
            "→ Better chances of approval   \n" +
            "Cons:  \n" +
            "→ Risk of asset seizure on non-repayment \n" +
            "→ Longer processing time \n" +
            "→ Heavy documentation "
    },
    {
        question: "What are the documents required for the education loan with collateral?  ",
        answer:
            "Here is the list of General documents required for the education loan for collateral: " +
            "General Documents: \n" +
            "→ Registered sale deed   \n" +
            "→ Approved construction plan \n" +
            "→ Chain of ownership documents (last 30 years)   \n" +
            "→ Latest property tax receipt     \n" +
            "→ Occupancy proof   \n" +
            "Apart from these, some additional documents may be required depending on the lender. Before applying for an education loan, make sure to read all the terms and conditions carefully and compare different banks or lenders to find the one that offers the best loan option for you. "

    },

];





const FaqPage = () => {
    return (
        <div className="">
            <h2 className=" text-center py-10 font-bold lg:text-2xl md:text-xl text-base relative">
                Frequently Asked
                <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
            </h2>
            <FaqAccordion data={faqWithoutCollateral} />
        </div>
    );
};

export default FaqPage;
