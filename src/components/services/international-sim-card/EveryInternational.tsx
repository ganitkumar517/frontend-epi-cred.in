import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const EveryInternational = () => {
  const loanTypes = [
    {
      title: "Cheaper Alternative",
      description: "Yes, International SIM cards typically have more affordable plans which means students can save money. ",
    },
    {
      title: "World - Wide Coverage",
      description: "While a local SIM Card would allow one to make calls within a specific geographic boundary an International SIM card offers a seamless transition from the border of one country to the other.",
    },
    {
      title: "Easy Setup",
      description: "It can be activated in a few minutes by following a few simple steps. ",
    },
  ];

  return (
    <div className='mt-16'>
      <h2 className='lg:text-2xl md:text-xl text-base font-bold text-center'>
      Why Every Student Needs  <span className='text-gradient'>An International SIM Card</span>
      </h2>

      <div className="flex flex-col gap-10 xl:px-24 px-4 mt-10">
        <p className='md:text-sm  text-xs font-light'>You might be tempted to keep using your regular SIM card to escape the hassle of buying a new international SIM. With EpiCred the process the seamless.</p>
         <p className='md:text-sm  text-xsfont-light'>Here we have highlighted all the benefits of using an International SIM Card.  </p>
        {loanTypes.map((item, index) => (
          <div key={index} className="flex items-start gap-4">
            <SendIcon className="text-[#1F3F77] mt-1" />
            <div>
              <p className="md:text-sm  text-xs font-medium">{item.title}</p>
              <p className="md:text-sm  text-xs text-[#555] mt-1">{item.description}</p>
            </div>
          </div>
        ))}
        <p className='md:text-sm  text-xs font-light'>With EpiCred Stay Connected Anywhere, Anytime with Student-Friendly Plans</p>
      </div>
    </div>
  );
};

export default EveryInternational;
