import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const GetInternationalSim = () => {
  const loanTypes = [
    {
      title: "Explore the Best International SIM Card Providers",
      description: "Explore our vast range of trusted International SIM Card providers. Our global partner brands offer reliable coverage, affordable rates, and flexible plans.",
    },
    {
      title: "Choose your SIM Card",
      description: "Compare providers and choose the best one tailored to your unique needs based on factors such as data limits, call minutes, and roaming charges. With our partner, you never need to worry about extra roaming charges.",
    },
    {
      title: "Receive your International SIM Card",
      description: "Place an order for your chosen SIM Card and get it delivered in no time. Receive your SIM Card before you move abroad. EpiCred strikes to make your move abroad a seamless and stress-free experience.",
    },
    {
      title: "Activate Your Plan",
      description: "Activate your International SIM Card in just a few steps. Our partners provide a user-friendly guide that helps you activate your SIM Card in just a matter of a few minutes.",
    },
    {
      title: "Enjoy Seamless Connectivity Across the Globe",
      description: "Once you have activated your International SIM Card you can enjoy seamless connectivity from anywhere in the world. Stay connected through call, text and data with your friends and family.",
    }
  ];

  return (
    <div className='mt-12'>
      <h2 className='lg:text-2xl md:text-xl text-base font-bold text-center'>
        How To Get Your  <span className='text-gradient'>International SIM Card With Epicred</span>
      </h2>

      <div className="flex flex-col gap-5 md:gap-6 lg:px-20 md:px-10 px-4 py-6">
        <p className='md:text-sm  text-xs font-light'>If you are struggling with the huge financial burden of a study loan here are a couple of listed benefits you can avail of by refinancing your education loan:</p>
        {loanTypes.map((item, index) => (
          <div key={index} className="flex items-start justify-start gap-4">
            <SendIcon className="text-[#1F3F77] mt-0.5  w-5 h-5" />
            <div>
              <p className="md:text-sm  text-xs  font-medium">{item.title}</p>
              <p className="md:text-sm  text-xs   mt-1 font-light">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GetInternationalSim;
