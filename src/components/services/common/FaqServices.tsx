'use client';

import React from 'react';

type FAQItem = {
  question: string;
  answer: string | JSX.Element;
};

type FaqAccordionProps = {
  data: FAQItem[];
};

const FaqServices: React.FC<FaqAccordionProps> = ({ data }) => {
  return (
    <div className="space-y-8 lg:px-20 md:px-10 px-4">
      {data.map((faq, index) => {
        const bgColor = index % 2 === 0 ? 'bg-[#FDEFFF]' : 'bg-[#EDF4FF]';
        const borderColor = index % 2 === 0 ? 'border-[#FDEFFF]' : 'border-[#EDF4FF]';

        return (
          <div
            key={index}
            className={` overflow-hidden rounded-md min-w-full ${bgColor} transition-all duration-300`}
          >
            <h3
              className="text-[#02347d] font-bold w-full text-left px-4 py-5 md:text-sm text-xs  flex justify-between items-center rounded-md "
            >
              {faq.question}
            </h3>
            <div
              className={`transition-all duration-500 ease-in-out overflow-hidden max-h-full opacity-100 py-5
                bg-white md:text-sm text-xs whitespace-pre-line px-4 border ${borderColor} border-t-0 rounded-md rounded-t-none`}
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
