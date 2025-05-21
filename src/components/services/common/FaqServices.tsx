'use client';

import React, { useEffect, useState } from 'react';

type FAQItem = {
  question: string;
  answer: string | JSX.Element;
};

type FaqAccordionProps = {
  data: FAQItem[];
};

const FaqServices: React.FC<FaqAccordionProps> = ({ data }) => {
  const [openStates, setOpenStates] = useState<boolean[]>([]);

  // Open all by default on first render
  useEffect(() => {
    setOpenStates(new Array(data.length).fill(true));
  }, [data]);

  const toggleAccordion = (index: number) => {
    setOpenStates((prev) =>
      prev.map((isOpen, i) => (i === index ? !isOpen : isOpen))
    );
  };

  return (
    <div className="space-y-8 xl:px-44 lg:px-28 md:px-10 px-4">
      {data.map((faq, index) => {
        const isOpen = openStates[index];
        const bgColor = index % 2 === 0 ? 'bg-[#FDEFFF]' : 'bg-[#EDF4FF]';
        const borderColor = index % 2 === 0 ? 'border-[#FDEFFF]' : 'border-[#EDF4FF]';

        return (
          <div
            key={index}
            className={` overflow-hidden rounded-md min-w-full ${bgColor} transition-all duration-300`}
          >
            <h3
              onClick={() => toggleAccordion(index)}
              className="w-full text-left px-4 py-5 md:text-base text-sm font-semibold flex justify-between items-center rounded-md "
            >
              {faq.question}
              <span>{isOpen ? '−' : '+'}</span>
            </h3>
            <div
              className={`transition-all duration-500 ease-in-out overflow-hidden ${
                isOpen ? 'max-h-96 opacity-100 py-5' : 'max-h-0 opacity-0 py-0'
              } bg-white md:text-sm text-xs whitespace-pre-line px-4 border ${borderColor} border-t-0 rounded-md rounded-t-none`}
            >
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FaqServices;
