import FaqAccordion from '../../../common/FaqServices';



const faqLeap = [
  {
    question: " What are the Top 3 Government scholarship in Germany for international students?",
    answer:
      <div>
        Here is the list of top 3 government scholarship in Germany for international students: <br />
        1. DAAD <br />
        2. Deutschland stipendium <br />
        3. Erasmus+
      </div >
    ,
  },
  {
    question: "Do I have to know German to get a scholarship?",
    answer: "Not always. A lot of programs are in English, especially Master’s ones. But some scholarships (like DAAD) or courses might expect you to know German, usually B2 level. It depends on the program requirements. Knowing a bit of German is never a bad idea, though. ",
  },
  {
    question: "Are there any scholarships for undergrad students?",
    answer:
      "Yes, there are not as many postgrads as postgrads, but you still have options. Things like Erasmus+, Deutschland stipendium, and some private ones do cover bachelor's students too.",
  },
  {
    question: "What are some tips for selecting in German Scholarships? ",
    answer: <div>
      Here are some useful tips to keep in mind before applying the scholarships in Germany: <br />
      → Early apply before the deadlines. <br />
      → Highlight leadership, volunteering, and work experience. <br />
      → Make your SOPs/ LORs letter personal and goal oriented. <br />
      → Practice interviews if required.
    </div>,
  },
  {
    question: "Are these scholarships hard to get?",
    answer:
      "Some of them are hard to get, the fully funded ones especially. But if your grades are good, your application is solid, and you’ve got a strong motivation letter, you stand a fair chance. Just don’t leave it to the last minute and try to showcase your skills and potential.",
  },
  {
    question: "Can I get a scholarship without work experience? ",
    answer: 'Yes, especially at the undergraduate level. But for master’s and PhD, some scholarships prefer applicants with 2+ years of experience.',
  },

  {
    question: "Can I work while studying in Germany?",
    answer:
      " Yes, you can, international students in Germany are allowed to work while studying. You can work 120 full days or 240 half days per year without needing a work permit.",
  },
  {
    question: "Are scholarships in Germany fully funded or do they only cover tuition?",
    answer: "Some scholarships, like DAAD and Erasmus+, are fully funded, while others may not be fully funded but offer a monthly stipend. For more information, you can visit the official scholarship website.",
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
