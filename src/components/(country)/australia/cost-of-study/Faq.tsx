import FaqAccordion from '../../../services/common/FaqServices';

const faqLeap = [
  {
    question: "Can I really manage my living expenses in Australia without working part-time?",
    answer:
      "It depends on your lifestyle, city, and scholarship status. Cities like Sydney and Melbourne are more expensive, while Adelaide and Hobart offer lower living costs. If you’re receiving a scholarship that includes a living allowance (e.g., AUD $37,207/year), you can manage comfortably. Otherwise, part-time work can help ease expenses, especially for rent and groceries."
  },
  {
    question: "Are tuition fees higher for certain courses or only based on the university?",
    answer:
      "See, both things matter. If you are going for a course like medicine or dentistry, the fees will be higher regardless of university. On the other hand, humanities and business programs are generally more affordable. Some universities also charge international students more for access to additional support services.",
  },
  {
    question: "How much should I budget monthly if I live outside major cities like Sydney or Melbourne?",
    answer:
      "In smaller cities such as Adelaide, Perth, or Brisbane, monthly living costs for a student range between AUD $1,200 to $1,500, including shared accommodation, groceries, transport, and occasional leisure. That’s 20–30% cheaper than living in Australia’s biggest cities.",
  },
  {
    question: "Are there hidden costs international students often overlook?",
    answer: "Yes, there are certain expenses that students overlook. To study in Australia, you also need Overseas Student Health Cover (OSHC), textbooks and course materials, public transport cards, and bond payments for rent (usually 4 weeks' rent upfront). These can easily add up in your first month."
  },
  {
    question: "Do scholarships also cover living costs, or just tuition?",
    answer:
      "It depends. Some scholarships cover partial expenses and some are fully funded.",
  },
  {
    question: "Is it cheaper to live on-campus or off-campus?",
    answer:
      "On-campus housing can be more convenient but is often pricier than renting a room in a shared flat off-campus. However, it includes utilities and sometimes meals. In contrast, off-campus living gives more flexibility and may be cheaper in suburban areas, though you'll pay extra for utilities and transport.",
  },
  {
    question: "Can I pay my tuition fees in installments, or is full payment required upfront?",
    answer:
      "Most universities allow tuition payments per semester or trimester, not for the full year upfront. Some institutions even offer monthly installment plans, especially for self-funded students. Always check with the university’s finance office in advance to avoid any last-minute financial stress.",
  },
  {
    question: "How does the cost of studying in Australia compare to other top study destinations like the US, UK, or Canada?",
    answer:
      "Australia offers a competitive balance between tuition fees, living standards, and post-study work opportunities. While tuition fees are similar to those in the UK, Canada and US, living costs in Australia can be lower, especially outside major cities. Plus, Australia allows international students to work 24 hours/week during term and unlimited hours during breaks, making it easier to manage expenses.",
  },
];





const FaqPage = () => {
  return (
    <div className="my-16">
      <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
        Frequently Asked
        <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</h2>
      </h2>
      <FaqAccordion data={faqLeap} />
    </div>
  );
};

export default FaqPage;
