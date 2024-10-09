"use client"

import React, { useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import { ExpandLess, ExpandMore } from '@mui/icons-material';
import Image from 'next/image';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import Allianz from '../../../../public/services/allianz-logo.svg'
import Bupa from '../../../../public/services/bupa.svg'
import MediBank from '../../../../public/services/medi-bank.svg'
import NIB from '../../../../public/services/nib.svg'
import AHS from '../../../../public/services/ahs-logo.svg'

const InsuranceComparisonTable = () => {
  const [expanded, setExpanded] = useState<string | false>(false);

  const handleChange = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  const accordionData = [
    { id: 'panel1', title: '01 Student Health Cover' },
    { id: 'panel2', title: '02 Support Services' },
    { id: 'panel3', title: '03 Forex Card Benefits' },
    { id: 'panel4', title: '04 Travel Insurance' },
    { id: 'panel5', title: '05 Study Abroad Insurance' },
    { id: 'panel6', title: '06 Visa Assistance' },
    { id: 'panel7', title: '07 Accommodation Assistance' },
    { id: 'panel8', title: '08 Financial Services' },
  ];

  const renderDetails = () => {
    return (
      <div className="grid grid-rows-2 gap-2">
        <div className="grid grid-cols-6 gap-2">
          <div className="bg-[#FDEEFF] text-[#4479CE] text-sm p-2">Field 1</div>
          <div className="bg-[#F7FAFF] text-[#DA00FF] text-sm p-2">Field 2</div>
          <div className="bg-[#FDEEFF] text-[#4479CE] text-sm p-2">Field 3</div>
          <div className="bg-[#F7FAFF] text-[#DA00FF] text-sm p-2">Field 4</div>
          <div className="bg-[#FDEEFF] text-[#4479CE] text-sm p-2">Field 5</div>
          <div className="bg-[#F7FAFF] text-[#DA00FF] text-sm p-2">Field 6</div>
        </div>
        <div className="grid grid-cols-6 gap-2">
          <div className="bg-[#FDEEFF] text-[#4479CE] text-sm p-2">Field 7</div>
          <div className="bg-[#F7FAFF] text-[#DA00FF] text-sm p-2">Field 8</div>
          <div className="bg-[#FDEEFF] text-[#4479CE] text-sm p-2">Field 9</div>
          <div className="bg-[#F7FAFF] text-[#DA00FF] text-sm p-2">Field 10</div>
          <div className="bg-[#FDEEFF] text-[#4479CE] text-sm p-2">Field 11</div>
          <div className="bg-[#F7FAFF] text-[#DA00FF] text-sm p-2">Field 12</div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col justify-center items-center pt-8">
      <h1 className="text-3xl text-[#3A3A3A] py-10 font-bold">
        Our Trusted <span className="text-gradient"> Forex Card Partners</span>
      </h1>
      <div
        style={{
          width: '976px',
          margin: '0 auto',
          padding: '24px',
          boxShadow: '0px 4px 32px 0px #4479CE3D',
          borderRadius: '8px',
        }}
      >
        <div className='py-5'>

         <div className="grid grid-rows-2 gap-4 ">
        <div className="grid grid-cols-6 gap-2 font-bold text-xl">
          <div className="bg-[#FDEEFF] text-[#4479CE] font-semibold  p-4">Feature</div>
          <Image src={Allianz} className='bg-[#F7FAFF]  p-4' alt="" width={100} height={100} />
          <Image src={Bupa} className='bg-[#FDEEFF]  p-4' alt="" width={100} height={100} />
          <Image src={AHS} className='bg-[#F7FAFF]  p-4'  alt="" width={100} height={100} />
          <Image src={MediBank} className='bg-[#FDEEFF]  p-4' alt="" width={100} height={100} />
          <Image src={NIB} className='bg-[#F7FAFF]  p-4' alt="" width={100} height={100}/>
        </div>
        <div className="grid grid-cols-6 gap-4 font-bold ">
          <div className="bg-[#FDEEFF] text-[#4479CE] font-bold text-xl p-4">Prices</div>
          <div className="bg-[#F7FAFF] text-[#DA00FF] text-xl p-4">₹ 49.5K</div>
          <div className="bg-[#FDEEFF] text-[#4479CE] text-xl p-4">₹ 49.5K</div>
          <div className="bg-[#F7FAFF] text-[#DA00FF] text-xl p-4">₹ 49.5K</div>
          <div className="bg-[#FDEEFF] text-[#4479CE] text-xl p-4">₹ 49.5K</div>
          <div className="bg-[#F7FAFF] text-[#DA00FF] text-xl p-4">₹ 49.5K</div>
        </div>
      </div>
        </div>
        {accordionData.map((accordion) => (
          <Accordion
            key={accordion.id}
            expanded={expanded === accordion.id}
            onChange={handleChange(accordion.id)}
            style={{  marginBottom: '12px', border: '1px solid #E0E0E0', borderRadius: '8px' }} // Added border and radius
          >
            <AccordionSummary
              expandIcon={
                expanded === accordion.id ? (
                  <div className="bg-[#152329] text-white w-[80px] h-[70px] flex justify-center items-center" >
                    <RemoveIcon/>
                  </div>
                ) : (
                  <div className="bg-[#152329] text-white w-[80px] h-[70px]  flex justify-center items-center" >
                    <AddIcon/>
                  </div>
                )
              }
              aria-controls={`${accordion.id}-content`}
              id={`${accordion.id}-header`}
              className="border-b border-[#E0E0E0] p-4"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
            >
              <span className="text-xl font-semibold text-[#02347D]">{accordion.title}</span>
            </AccordionSummary>
            <AccordionDetails>{renderDetails()}</AccordionDetails>
          </Accordion>
        ))}
      </div>
    </div>
  );
};

export default InsuranceComparisonTable;
