'use client';
import React from 'react';

import ChooseLoan from './ChooseLoan';
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper
} from '@mui/material';
import ChooseEpicred from './ChooseEpicred';



const contentData = [
  {
    heading: 'Where to Get the Best Education Loan for Studying Abroad?',

  },
  {
    paragraphs: [
      `As we have discussed all the benefits and types of loans that will help you fund your study abroad dream, now let's discuss how you can choose the best option for you. At EpiCred, we make the process of obtaining a study abroad loan completely hassle-free. We know that funding an international education can be a big task for you, and that is why we assist students in securing the most suitable loan. From comparing lenders' interest rates to knowing the eligibility criteria and repayment conditions, our professionals help you every step of the way.`,
      `Adding to that, we also collaborate with reputable financial institutions that provide affordable and uncomplicated loans without stress. We are always willing to assist, regardless of whether documentation, loan approval or disbursement is needed, so that the you are left with the most important thing which is studying.`
    ]
  },
  {
    paragraph: 'We are partnered with multiple reputable and popular lenders. Here is the list:',
    list: [
      'Avanse Education Loan',
      'Incred Education Loan',
      'Credila Education Loan (By HDFC)',
      'Axis Bank Education Loan',
      'Auxilo Education Loan',
      'Leap Finance Education Loan',
      'ICICI Bank Study Abroad Loan',
      'Bank of Baroda Education Loan',
    ],
  },
];

const tableData = [
  {
    bank: 'Credila',
    amount: 'up to 45 lakhs without collateral',
    rate: 'Floating rate of interest',
    tenure: 'Up to 15 years',
    collateral: 'Movable + Fixed Deposit with HDFC Bank or HL with HDFC Ltd',
  },
  {
    bank: 'Avanse',
    amount: 'Up to 1.25 Cr',
    rate: '14.5%',
    tenure: 'Up to 15 years',
    collateral: 'Residential property (apartment/house) and other assets',
  },
  {
    bank: 'ICICI',
    amount: 'Up to 1.5CR (unsecured 1 CR)',
    rate: '[BR+0% + 3.75% spread] onwards',
    tenure: 'Up to 15 years',
    collateral: 'Residential property (apartment/house) and other assets',
  },
  {
    bank: 'Axis Bank',
    amount: 'Up to 1 Cr',
    rate: '13.70%',
    tenure: 'Up to 15 years',
    collateral: 'All types of collaterals',
  },
  {
    bank: 'Incred Ed. Loan',
    amount: 'Up to 80 lakhs (collateral free)',
    rate: 'Varies',
    tenure: 'Up to 15 years',
    collateral: '-',
  },
  {
    bank: 'Bank Of Baroda',
    amount: 'Up to 1 Cr',
    rate: '15%',
    tenure: 'Up to 15 years',
    collateral: 'Collateral security equivalent to 100-125% of the loan amount is required for loan',
  },
];

const ChooseLoanAbroad = () => {
  return (
    <div className=" ">
      <div className='flex flex-col justify-center'>
        <ChooseEpicred />
      </div>


      <div className='flex flex-col   lg:px-8  '>

        {contentData.map((section, idx) => (
          <div key={idx} className="my-2">
            {section.heading && (
              <h2 className="text-[#4479CE] md:text-xl lg:text-2xl text-base mb-2 font-bold">
                {section.heading}
              </h2>
            )}

            {section.paragraphs && (
              <div className="md:text-sm text-xs mt-5 space-y-4">
                {Array.isArray(section.paragraphs) ? (
                  section.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))
                ) : (
                  <p>{section.paragraphs}</p>
                )}
              </div>
            )}

            {section.list && (
              <ul className="list-disc list-inside md:text-sm text-xs  space-y-4 mt-2 font-bold">
                {section.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        ))}

        <div className="mt-10">
          <h2 className="text-[#4479CE] lg:text-2xl md:text-xl text-base mb-4 font-bold">
            Compare Popular Lenders:
          </h2>
          <div className="overflow-auto max-w-[1280px]">
            <TableContainer component={Paper} className='!rounded-none'>
              <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#640075', fontSize: 14 }}>
                    {['Bank Name', 'Max Loan Amount', 'Interest Rate', 'Repayment Tenure', 'Collateral Requirement'].map(
                      (header, index) => (
                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/5 md:text-sm text-xs'>
                          {header}
                        </TableCell>
                      )
                    )}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {tableData.map((row, index) => (
                    <TableRow
                      key={index}
                      sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                    >
                      <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.bank}</TableCell>
                      <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amount}</TableCell>
                      <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.rate}</TableCell>
                      <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.tenure}</TableCell>
                      <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.collateral}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <style>{`
        .MuiTableCell-root {
          font-family: Sarabun, sans-serif !important;
        }
      `}</style>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChooseLoanAbroad;
