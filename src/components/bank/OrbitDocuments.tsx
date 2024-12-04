'use client';

import React, { useState } from 'react'
import { OrbitPath, OrbitItem } from 'react-orbit-component';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  List,
  ListItem,
  ListItemText
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

interface DocumentItem {
  title: string;
  details: string[];
}

const documentsData: DocumentItem[] = [
  {
    title: "Photographs",
    details: ["Passport size photographs of the applicant and co-applicant (if any)."]
  },
  {
    title: "Academic Records",
    details: [
      "Mark sheets and certificates of qualifying exams.",
      "Admission letter."
    ]
  },
  {
    title: "Bank Statement",
    details: ["For the last 6 months (both applicant and co-applicant)."]
  },
  {
    title: "Properties Docs",
    details: [
      "If applicable as collateral, documents related to the property being pledged."
    ]
  },
  {
    title: "Additional Docs",
    details: ["PAN card (Permanent Account Number)."]
  },
  {
    title: "Application Form",
    details: ["Completed and signed application form."]
  },
  {
    title: "Identity Proof",
    details: ["Passport", "Adhaar", "Voter ID"]
  },
  {
    title: "Residence Proof",
    details: ["Passport", "Adhaar", "Voter ID"]
  },
  {
    title: "Guarantor Form",
    details: ["If required, duly filled and signed."]
  },
  {
    title: "Income Proof",
    details: [
      "For salaried individuals: Salary slips of the last 3 months, Form 16, and/or Income Tax Returns (ITR).",
      "For self-employed individuals: ITR, Profit & Loss account, Balance Sheet, and/or Business Proof."
    ]
  }
];
const SHARED_CLASSNAME = 'w-10 h-10 bg-zinc-800 border-white/50 border-2 rounded-full flex items-center justify-center text-lg';

const OrbitDocuments = () => {
  const [isFreeze, setIsFreeze] = useState(true);
  const [expanded, setExpanded] = React.useState<string | false>(false);
  const handleChange =
    (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  const OrbitItemFreezeOnMouseOver = ({ children, radius }: { children: React.ReactNode; radius?: number }) => (
    <OrbitItem
      className={`${SHARED_CLASSNAME} cursor-pointer hover:scale-110`}
      radius={radius}
      direction="clockwise"
      startAngle={270}
      anglePerStep={isFreeze ? 0.07 : 0.07}
      style={{ transition: 'transform ease-in-out' }}
      onMouseOver={() => setIsFreeze(true)}
      onMouseOut={() => setIsFreeze(false)}
    >
      {children}
    </OrbitItem>
  );
  return (
    <div className='py-16'>
      <h1 className='flex justify-center items-center sm:text-4xl text-2xl font-semibold md:pb-32 pb-10 text-center px-4'>Documents Required for Studying in Abroad </h1>
      <div className="hidden lg:scale-[80%] md:scale-[60%] md:flex items-center justify-center min-h-screen ">
        <OrbitPath
          type="circle"
          className="absolute w-[30rem] h-[30rem] bg-transparent rounded-full border border-dashed border-[#4479CE]"
        >
          <OrbitItemFreezeOnMouseOver><div style={{ boxShadow: '0px 4px 48px 0px #DA00FF1F inset' }} className="rounded-full bg-white shadow-inner-custom px-8 py-8 text-[#02347D]">
            <div className=' text-center'>
              <p className='text-[16px] whitespace-nowrap font-bold'>Photographs</p>
              <ul className="list-disc text-left">
                <li className='text-xs list-disc'>Passport size photographs of the applicant and co-applicant (if any).</li>
              </ul>
            </div>
          </div></OrbitItemFreezeOnMouseOver>
          <OrbitItem
            className={SHARED_CLASSNAME}
            direction="clockwise"
            startAngle={90}
            anglePerStep={0.07}
          >
            <div style={{ boxShadow: '0px 4px 48px 0px #DA00FF1F inset' }} className="rounded-full bg-white shadow-inner-custom px-6 py-12 text-[#02347D]">
              <div className=' text-center'>
                <p className='text-[16px] whitespace-nowrap font-bold'>Academic Records</p>
                <ul className="list-disc text-left">
                  <li className='text-xs list-disc'>Mark sheets and certificates of qualifying exams.</li>
                  <li className='text-xs list-disc'> Admission letter.</li>
                </ul>
              </div>
            </div>
          </OrbitItem>
          <OrbitItem
            className={SHARED_CLASSNAME}
            direction="clockwise"
            startAngle={180}
            anglePerStep={0.07}
          >
            <div style={{ boxShadow: '0px 4px 48px 0px #DA00FF1F inset' }} className="rounded-full bg-white shadow-inner-custom px-6 py-10 text-[#02347D]">
              <div className='text-center '>
                <p className='text-[16px] whitespace-nowrap font-bold'>Bank Statement</p>
                <ul className="list-disc text-left">
                  <li className='text-xs list-disc'>For the last 6 months (both applicant and co-applicant).</li>
                </ul>
              </div>
            </div>
          </OrbitItem>
          <OrbitItem
            className={SHARED_CLASSNAME}
            direction="clockwise"
            startAngle={0}
            anglePerStep={0.07}
          >
            <div style={{ boxShadow: '0px 4px 48px 0px #DA00FF1F inset' }} className="rounded-full bg-white shadow-inner-custom px-8 py-10 text-[#02347D]">
              <div className=' text-center'>
                <p className='text-[16px] whitespace-nowrap font-bold'>Properties Docs</p>
                <ul className="list-disc text-left">
                  <li className='text-xs list-disc list-outside'>If applicable as collateral, documents related to the property being pledged.</li>
                </ul>
              </div>
            </div>
          </OrbitItem>


        </OrbitPath>

        <OrbitPath
          type="circle"
          className="absolute md:w-[45rem] md:h-[45rem] w-[15rem] h-[15rem] bg-transparent rounded-full border border-dashed border-[#4479CE]"
        >
          <OrbitItem
            className={SHARED_CLASSNAME}
            direction="counter-clockwise"
            startAngle={45}
            anglePerStep={0.07}
          >
            <div style={{ boxShadow: '0px 4px 48px 0px #DA00FF1F inset' }} className="rounded-full bg-white shadow-inner-custom px-6 py-12 text-[#02347D]">
              <div className=' '>
                <p className='text-[16px] whitespace-nowrap font-bold'> Additional Docs</p>
                <ul className="list-disc text-left">
                  <li className='text-xs list-disc'>PAN card (Permanent Account Number)</li>
                </ul>
              </div>
            </div>


          </OrbitItem>

          <OrbitItem
            className={SHARED_CLASSNAME}
            direction="counter-clockwise"
            startAngle={120}
            anglePerStep={0.07}
          >
            <div style={{ boxShadow: '0px 4px 48px 0px #DA00FF1F inset' }} className="rounded-full bg-white shadow-inner-custom px-6 py-14 text-[#02347D]">
              <div className=' '>
                <p className='text-[16px] whitespace-nowrap font-bold'> Application Form</p>
                <ul className="list-disc text-left">
                  <li className='text-xs list-disc'>Completed and signed application form.</li>
                </ul>
              </div>
            </div>


          </OrbitItem>

          <OrbitItem
            className={SHARED_CLASSNAME}
            direction="counter-clockwise"
            startAngle={225}
            anglePerStep={0.07}
          >
            <div style={{ boxShadow: '0px 4px 48px 0px #DA00FF1F inset' }} className="rounded-full bg-white shadow-inner-custom px-8 py-8 text-[#02347D]">
              <div className=' '>
                <p className='text-[16px] whitespace-nowrap font-bold'> Identity Proof</p>
                <ul className="list-disc text-left">

                  <li className='text-xs list-none'>Anyone of the following</li>
                  <li className='text-xs list-disc'>Passport</li>
                  <li className='text-xs list-disc'>Adhaar</li>
                  <li className='text-xs list-disc'>Voter ID</li>
                </ul>
              </div>
            </div>
          </OrbitItem>
          <OrbitItem
            className={SHARED_CLASSNAME}
            direction="counter-clockwise"
            startAngle={315}
            anglePerStep={0.07}
          >
            <div style={{ boxShadow: '0px 4px 48px 0px #DA00FF1F inset' }} className="rounded-full bg-white shadow-inner-custom px-8 py-8 text-[#02347D]">
              <div className=' '>
                <p className='text-[16px] whitespace-nowrap font-bold'>ResidenceProof</p>
                <ul className="list-disc text-left">
                  <li className='text-xs list-none'>Anyone of the following</li>
                  <li className='text-xs list-disc'>Passport</li>
                  <li className='text-xs list-disc'>Adhaar</li>
                  <li className='text-xs list-disc'>Voter ID</li>
                </ul>
              </div>
            </div>
          </OrbitItem>
        </OrbitPath>

        <OrbitPath
          type="circle"
          className="absolute md:w-[60rem] md:h-[60rem] w-[20rem] h-[20rem] space-x-6 bg-transparent rounded-full border border-dashed border-[#4479CE]"
          style={{ margin: '10 10' }}
        >
          <OrbitItem
            className={SHARED_CLASSNAME}
            direction="clockwise"
            startAngle={240}
            anglePerStep={0.1}
          >
            <div style={{ boxShadow: '0px 4px 48px 0px #DA00FF1F inset' }} className="rounded-full bg-white shadow-inner-custom px-6 py-12 text-[#02347D]">
              <div className=' '>
                <p className='text-[16px] whitespace-nowrap font-bold'> Guarantor Form</p>
                <ul className="list-disc text-left">
                  <li className='text-xs list-disc'>If required, duly filled and signed.</li>
                </ul>
              </div>
            </div>
          </OrbitItem>
        </OrbitPath>

        <div className="relative ">
          <div style={{ boxShadow: '0px 4px 48px 0px #DA00FF1F inset' }} className="absolute inset-0 flex flex-col items-center justify-center  text-center p-3  text-[#02347D] w-55 h-55 rounded-full shadow-inner-custom bg-white">
            <h1 className=" text-lg font-semibold">Income Proof</h1>
            <ul className="list-disc text-left">
              <li className='text-xs list-disc'>For salaried individuals: Salary slips of the last 3 months, Form 16, and/or Income Tax Returns (ITR)</li>
              <li className='text-xs list-disc'>For self-employed individuals: ITR, Profit & Loss account, Balance Sheet, and/or Business Proof</li>
            </ul>
          </div>
          <div className="w-56 h-56  rounded-full blur-3xl"></div>
        </div>
      </div>
      <div className='md:hidden'>
        <div style={{ padding: '16px' }} className='flex flex-col gap-4'>
          {documentsData.map((item, index) => (
            <Accordion
              disableGutters
              elevation={0}
              style={{ transition: "all 1000ms ease" }}
              key={index}
              expanded={expanded === `panel${index}`}
              onChange={handleChange(`panel${index}`)}
              className={` rounded-lg py-[7px] border border-secondary-50 xl:w-[700px] lg:w-[700px] w-full`}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls={`panel${index}bh-content`}
                id={`panel${index}bh-header`}
                sx={{
                  borderBottom: expanded === `panel${index}` ? '1px solid #e6e6e6' : 'none'
                }}
                className='  '
              >
                <Typography
                  className={`${expanded === `panel${index}` ? "!font-bold" : "font-normal"} text-[#3A3A3A] !font-sarabun `}
                  sx={{ width: "100%", flexShrink: 0 }}
                >
                  {item.title}
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <ol className='list-disc mx-10'>
                  {item.details.map((detail, i) => (
                    <li className="text-[#3A3A3A] !font-sarabun" key={i}>{detail}</li>
                  ))}
                </ol>
              </AccordionDetails>
            </Accordion>
          ))}
        </div>
      </div>
    </div>
  )
}

export default OrbitDocuments
