import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const StudentsNeed = () => {
  const loanTypes = [
    {
      title: "Quick Access to Medical Care",
      description: "Students with an existing health insurance plan can get quick access to medical care within their network hospitals without having to wait for days or even months. ",
    },
    {
      title: "Financial Protection",
      description: "Medical costs in a foreign country can run high without health insurance coverage. The lender covers the cost of medical expenses according to the terms of the plan freeing students of financial burden. ",
    },
    {
      title: "Compliance with Visa Requirements",
      description: "Students might be mandated to opt for a health insurance plan according to the law of their desired country. It might be required for visa procedures. ",
    },
    {
      title: "Preventive Health Checkups",
      description: "Medical costs can also include preventive health checkups like annual medical exams, vaccinations, and screenings.",
    },
    {
        title: "University Requirement",
        description: "In compliance with country laws universities also require international students to be on some health insurance plan to pursue their higher studies.",
      },
      {
        title: "Emergency Situations",
        description: "Emergency room visits can cost thousands in many countries. Scrambling up those funds might prove to be difficult for international students away from their families and already restricted by a budget. Get yourself a comprehensive health insurance plan today to safeguard your future.",
      },
      {
        title: "Peace of Mind",
        description: "Our loved ones also deserve peace of mind when we move thousands of kilometers away from our homes to another corner of the world. Your family can’t control unforeseen situations but they can relax knowing you will be taken care of.",
      },
  ];

  return (
    <div className='mt-16'>
      <h2 className='text-2xl md:text-3xl font-bold text-center'>
      Why Do Students  <span className='text-gradient'>Need Health Insurance?</span>
      </h2>

      <div className="flex flex-col gap-10 xl:px-24 px-4 mt-10">
        <p className='md:text-base lg:text-xl text-sm font-light'>Now that you understand what is a health insurance plan let's look at the benefits of having a health insurance plan.  </p>

        {loanTypes.map((item, index) => (
          <div key={index} className="flex items-start gap-4">
            <SendIcon className="text-[#1F3F77] mt-1" />
            <div>
              <p className="md:text-base lg:text-xl text-sm font-medium">{item.title}</p>
              <p className="text-sm md:text-base text-[#555] mt-1">{item.description}</p>
            </div>
          </div>
        ))}
        <p className='md:text-base lg:text-xl text-sm font-light'>Here at EpiCred, we understand that moving away from your friends and family is like moving away from your support system. No need to worry anymore! Our health insurance plans take care of your future.  </p>
      </div>
    </div>
  );
};

export default StudentsNeed;
