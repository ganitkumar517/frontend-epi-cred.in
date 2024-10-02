'use client';

import React, { useState } from 'react'
import { OrbitPath, OrbitItem } from 'react-orbit-component';

const SHARED_CLASSNAME = 'w-10 h-10 bg-zinc-800 border-white/50 border-2 rounded-full flex items-center justify-center text-lg';

const OrbitDocuments = () => {
  const [isFreeze, setIsFreeze] = useState(true);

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
      <h1 className='flex justify-center items-center text-[36px] font-semibold pb-32'>Documents Required for Studying Abroad Loan</h1>
      <div className="scale-[80%] flex items-center justify-center min-h-screen ">
        <OrbitPath
          type="circle"
          className="absolute w-[30rem] h-[30rem] bg-transparent rounded-full border border-dashed border-[#4479CE]"
        >
          <OrbitItemFreezeOnMouseOver><div style={{ boxShadow: '0px 4px 48px 0px #DA00FF1F inset' }} className="rounded-full bg-white shadow-inner-custom px-8 py-8 text-[#02347D]">
            <div className=' text-center'>
              <p className='text-[16px] whitespace-nowrap font-bold'>Photographs</p>
              <li className='text-xs list-disc'>Passport size photographs of the applicant and co-applicant (if any).</li>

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
                <li className='text-xs list-disc'>Mark sheets and certificates of qualifying exams.</li>
                <li className='text-xs list-disc'> Admission letter.</li>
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
                <li className='text-xs list-disc'>For the last 6 months (both applicant and co-applicant).</li>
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
                <li className='text-xs list-disc list-outside'>If applicable as collateral, documents related to the property being pledged.</li>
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
                <li className='text-xs list-disc'>PAN card (Permanent Account Number)</li>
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
                <li className='text-xs list-disc'>Completed and signed application form.</li>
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
                <li className='text-xs list-none'>Anyone of the following</li>
                <li className='text-xs list-disc'>Passport</li>
                <li className='text-xs list-disc'>Adhaar</li>
                <li className='text-xs list-disc'>Voter ID</li>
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
                <li className='text-xs list-none'>Anyone of the following</li>
                <li className='text-xs list-disc'>Passport</li>
                <li className='text-xs list-disc'>Adhaar</li>
                <li className='text-xs list-disc'>Voter ID</li>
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
                <li className='text-xs list-disc'>If required, duly filled and signed.</li>
              </div>
            </div>
          </OrbitItem>
        </OrbitPath>

        <div className="relative ">
          <div style={{ boxShadow: '0px 4px 48px 0px #DA00FF1F inset' }} className="absolute inset-0 flex flex-col items-center justify-center  text-center p-3  text-[#02347D] w-55 h-55 rounded-full shadow-inner-custom bg-white">
            <h1 className=" text-lg font-semibold">Income Proof</h1>
            <li className='text-xs list-disc'>For salaried individuals: Salary slips of the last 3 months, Form 16, and/or Income Tax Returns (ITR)</li>
            <li className='text-xs list-disc'>For self-employed individuals: ITR, Profit & Loss account, Balance Sheet, and/or Business Proof</li>
          </div>
          <div className="w-56 h-56  rounded-full blur-3xl"></div>
        </div>
      </div>


    </div>
  )
}

export default OrbitDocuments
