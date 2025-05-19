import FaqAccordion from '../common/FaqServices';

const simFaqs = [
  {
    question: "Which is the best International SIM Card?",
    answer:
      "It depends on your destination and needs. For example, Ubigi offers plans starting at just 4 Euros in Europe, while Tello begins at $10/month. EpiCred helps you choose the best plan based on your study destination.",
  },
  {
    question: "Can I use an International SIM Card in any country?",
    answer:
      "Yes, International SIM Cards work across multiple countries. With EpiCred, you don’t need to worry about buying a separate SIM card for each country.",
  },
  {
    question: "Are there any hidden charges with an International SIM Card?",
    answer:
      "No. EpiCred works with trusted global SIM providers and ensures complete transparency—no hidden charges, just the right advice.",
  },
  {
    question: "Can I keep my existing number while using an International SIM Card?",
    answer:
      "Yes, many international SIM providers allow you to keep your current number. Contact EpiCred to confirm if your provider supports number retention.",
  },
  {
    question: "How does EpiCred’s SIM Card differ from local SIM cards in other countries?",
    answer:
      "Local SIMs may lead to high roaming charges. EpiCred’s SIM offers borderless connectivity with affordable plans tailored for international students.",
  },
  {
    question: "How does using an International SIM Card save money for students?",
    answer:
      "It avoids costly roaming fees. EpiCred helps students find budget-friendly international plans with enough data and call minutes for their needs.",
  },
  {
    question: "What data plans are available with an International SIM Card?",
    answer:
      "EpiCred partners with brands that offer a range of plans—from high-data packages to long-call bundles—based on your lifestyle.",
  },
  {
    question: "What happens if I need help while using my EpiCred SIM abroad?",
    answer:
      "You’ll get 24/7 customer support from EpiCred’s team to solve any technical or connection issues quickly and efficiently.",
  },
  {
    question: "Can international students use an E-SIM?",
    answer:
      "Yes. Many students prefer E-SIMs for convenience. EpiCred can help you select the best E-SIM provider for your needs.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What Is An International SIM Card?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text":
          "An International SIM card allows international students abroad to switch between domestic and foreign numbers. This SIM Card lets you use your phone in over 150 countries while you avoid a hefty roaming fee. They typically offer affordable data, call minutes, and text messaging plans making it a perfect tool for students.",
      },
    },
    {
      "@type": "Question",
      "name": "How Epicred Make International SIM Cards A Seamless Experience?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text":
          "Top Brands\n\nEpiCred partners with top global international SIM providers. Students can access extensive coverage, competitive pricing, and around-the-clock support from our dedicated team.\n\nGlobal Coverage\n\nOur extensive coverage allows you a seamless digital experience in over 100 countries. Move anywhere your dreams take you EpiCred is there for you.\n\nFlexible Plans\n\nOur wide range of affordable plans benefits everyone. Choose from various packages tailored to your unique traveling needs.\n\nSeamless Activation\n\nWith the help of our user-friendly setup videos, you only need a few minutes to activate your International SIM cards.\n\n24/7 Support\n\nWorried about facing issues once you move abroad? Our team is there to assist you with any questions or problems. You can reach us anytime.",
      },
    },
    {
      "@type": "Question",
      "name": "How To Get Your International SIM Card With Epicred",
      "acceptedAnswer": {
        "@type": "Answer",
        "text":
          "Explore the Best International SIM Card Providers\n\nExplore our vast range of trusted International SIM Card providers. Our global partner brands offer reliable coverage, affordable rates, and flexible plans.\n\nChoose your SIM Card\n\nCompare providers and choose the best one tailored to your unique needs based on factors such as data limits, call minutes, and roaming charges. With our partner, you never need to worry about extra roaming charges.\n\nReceive your International SIM Card\n\nPlace an order for your chosen SIM Card and get it delivered in no time. Receive your SIM Card before you move abroad. EpiCred strikes to make your move abroad a seamless and stress-free experience.\n\nActivate Your Plan\n\nActivate your International SIM Card in just a few steps. Our partners provide a user-friendly guide that helps you activate your SIM Card in just a matter of a few minutes.\n\nEnjoy Seamless Connectivity Across the Globe\n\nOnce you have activated your International SIM Card you can enjoy seamless connectivity from anywhere in the world. Stay connected through call, text and data with your friends and family.",
      },
    },
    ...simFaqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  ],
};

const FaqPage = () => {
  return (
    <div className="mt-16">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />

      <h2 className="text-[#3A3A3A] text-center py-10 font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
        Frequently Asked{' '}
        <span className="text-gradient ml-2 lg:inline xl:inline md:inline">Questions</span>
      </h2>

      <FaqAccordion data={simFaqs} />
    </div>
  );
};

export default FaqPage;
