import FaqAccordion from '../common/FaqServices';
import Script from 'next/script';

const healthInsuranceFaqs = [
  {
    question: "What type of Health Insurance is available for international students?",
    answer:
      "EpiCred has partnered with globally recognized health insurance providers to customize the perfect health insurance plan for students, offering coverage for a variety of medical services depending on their unique needs and destinations.",
  },
  {
    question: "What does health insurance for international students typically cover?",
    answer:
      "EpiCred offers comprehensive plans that may cover doctor visits, emergency treatments, hospitalization, surgery, prescription medications, and mental health services—depending on the country and provider.",
  },
  {
    question: "Is mental health care included in international student health insurance?",
    answer:
      "Yes! Many of EpiCred’s partner plans include mental health services such as counseling and therapy to help students transition and thrive abroad.",
  },
  {
    question: "Does EpiCred offer coverage for pre-existing conditions?",
    answer:
      "Yes, coverage for pre-existing conditions is available based on individual circumstances. Contact EpiCred to create a personalized plan that fits your needs.",
  },
  {
    question: "Can I use my health insurance abroad if I travel outside my host country?",
    answer:
      "Yes! Many of EpiCred’s partners provide worldwide coverage so you're protected even when traveling outside your study destination.",
  },
  {
    question: "Can I opt for a health insurance plan after moving abroad?",
    answer:
      "Yes, even if your program doesn’t include insurance or you’ve already moved, EpiCred can still provide you with a suitable and comprehensive plan.",
  },
  {
    question: "Is health insurance for international students mandatory?",
    answer:
      "Yes, many countries including Australia, Canada, and Germany mandate health insurance for international students. EpiCred helps ensure you meet these requirements.",
  },
  {
    question: "How can EpiCred help me with my health insurance needs?",
    answer:
      "EpiCred partners with global insurance providers to offer students affordable and comprehensive coverage. Compare plans and choose the best one for your healthcare needs.",
  },
];

// Transform to JSON-LD format
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
"mainEntity": [
    {
      "@type": "Question",
      "name": "What Is A Health Insurance Plan For International Students?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A comprehensive health insurance plan is the first step towards safeguarding your well-being in a foreign country. It provides financial protection against unexpected medical costs when students are studying abroad. Think of it like a membership where you pay a premium fee (a fixed amount) to the lender and they provide you with a financial safety net."
      }
    },
    {
      "@type": "Question",
      "name": "Why Do Students Need Health Insurance?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Now that you understand what is a health insurance plan, let's look at the benefits of having one.\n\nQuick Access to Medical Care\nStudents with an existing health insurance plan can get quick access to medical care within their network hospitals without waiting for days or even months.\n\nFinancial Protection\nMedical costs in a foreign country can be high. The lender covers these expenses according to the plan, reducing the financial burden.\n\nCompliance with Visa Requirements\nHealth insurance might be required for visa applications in some countries.\n\nPreventive Health Checkups\nIncludes annual medical exams, vaccinations, and screenings.\n\nUniversity Requirement\nMany universities mandate health insurance for international students.\n\nEmergency Situations\nEmergency room visits can be very costly. Health insurance provides essential support in such cases.\n\nPeace of Mind\nYour family can relax knowing that you're protected. EpiCred understands that moving away from your support system is tough—that’s why we’re here for you."
      }
    },
    {
      "@type": "Question",
      "name": "What Expenses Does Student Healthcare Insurance Cover?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Choose a plan that provides extensive coverage. Depending on your lender and plan, the coverage may include:\n\nMedical Evacuation – Emergency transport to a qualified medical facility or home country.\n\nRepatriation of Remains – Cost to return mortal remains to home country in case of death.\n\nEmergency Dental Treatment – Relief for pain or accidental injury to natural teeth.\n\nMental Health Support – Therapy sessions and psychiatric care.\n\nPersonal Accident Coverage – Coverage for accidental death or permanent disability.\n\nPrescription Medications – Drugs prescribed by physicians for illness or chronic conditions."
      }
    },
    {
      "@type": "Question",
      "name": "Why Choose EpiCred for Health Insurance?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Comprehensive Coverage – Tailored plans for your needs.\n\nPremium Affordability – Student-friendly pricing.\n\nExpert Advice – Trusted partners worldwide. Get industry-specific guidance.\n\nTailored Insurance Plan – Including coverage for pre-existing conditions.\n\nSupport throughout the years – Round-the-clock customer support even after you move abroad."
      }
    },
    {
      "@type": "Question",
      "name": "What type of Health Insurance is available for international students?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "EpiCred partners with globally recognized providers to create customized health insurance plans offering coverage based on your unique needs and destination."
      }
    },
    {
      "@type": "Question",
      "name": "What does health insurance for international students typically cover?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "EpiCred offers comprehensive plans that may cover doctor visits, emergency treatments, hospitalization, surgery, prescription medications, and mental health services—depending on the country and provider."
      }
    },
    {
      "@type": "Question",
      "name": "Is mental health care included in international student health insurance?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! Many of EpiCred’s partner plans include mental health services such as counseling and therapy to help students transition and thrive abroad."
      }
    },
    {
      "@type": "Question",
      "name": "Does EpiCred offer coverage for pre-existing conditions?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, coverage for pre-existing conditions is available based on individual circumstances. Contact EpiCred to create a personalized plan that fits your needs."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use my health insurance abroad if I travel outside my host country?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! Many of EpiCred’s partners provide worldwide coverage so you're protected even when traveling outside your study destination."
      }
    },
    {
      "@type": "Question",
      "name": "Can I opt for a health insurance plan after moving abroad?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, even if your program doesn’t include insurance or you’ve already moved, EpiCred can still provide you with a suitable and comprehensive plan."
      }
    },
    {
      "@type": "Question",
      "name": "Is health insurance for international students mandatory?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, many countries including Australia, Canada, and Germany mandate health insurance for international students. EpiCred helps ensure you meet these requirements."
      }
    },
    {
      "@type": "Question",
      "name": "How can EpiCred help me with my health insurance needs?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "EpiCred partners with global insurance providers to offer students affordable and comprehensive coverage. Compare plans and choose the best one for your healthcare needs."
      }
    }
  ]
};

const FaqPage = () => {
  return (
    <div className="mt-16">
      <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
        Frequently Asked{" "}
        <span className="text-gradient ml-2 inline">Questions</span>
      </h2>

      {/* JSON-LD Structured Data */}
      <script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <FaqAccordion data={healthInsuranceFaqs} />
    </div>
  );
};

export default FaqPage;
