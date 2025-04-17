'use client';
import React from 'react';
import Approval from '../../../../public/services/approval.svg';
import Hassle from '../../../../public/services/hassle.svg';
import Expert from '../../../../public/services/expert.svg';
import Simplified from '../../../../public/services/simplified.svg';
import ChooseLoan from './ChooseLoan';
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper
} from '@mui/material';

const cardData = [
  {
    title: 'Multiple Lender',
    imageSrc: Simplified,
    description: 'No need to visit multiple websites. Get access to banks, NBFCs, and private lenders in one click.',
  },
  {
    title: 'Tailored Loan Options',
    imageSrc: Hassle,
    description: 'Compare and select loans based on your course, country, and financial preferences.',
  },
  {
    title: 'Expert Guidance',
    imageSrc: Expert,
    description: 'Our loan experts assist you in understanding the nuances of each offer.',
  },
];

const contentData = [
  {
    heading: 'Where to Get the Best Education Loan for Studying Abroad?',
    paragraph: `As we have discussed all the benefits and types of loans that will help you fund your study abroad dream, now let’s discuss how you can choose the best option for you. At EpiCred, we make the process of obtaining a study abroad loan completely hassle-free. We know that funding an international education can be a big task for you, and that is why we assist students in securing the most suitable loan. From comparing lenders' interest rates to knowing the eligibility criteria and repayment conditions, our professionals help you every step of the way.`,
  },
  {
    paragraph: `Adding to that, we also collaborate with reputable financial institutions that provide affordable and uncomplicated loans without stress. We are always willing to assist, regardless of whether documentation, loan approval or disbursement is needed, so that the you are left with the most important thing which is studying.`,
  },
  {
    heading: 'We are partnered with multiple reputable and popular lenders. Here is the list:',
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
    amount: 'up to 65 lakhs without collateral',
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
    <div className="md:p-4 p-2">
      <ChooseLoan
        heading="Why Choose"
        highlight="Us?"
        paragraph=""
        cardData={cardData}
      />

      <div className='flex flex-col  xl:px-32 lg:px-12 '>

      {contentData.map((section, idx) => (
  <div key={idx} className="my-6">
    {section.heading && (
      <h1 className="text-[#4479CE] md:text-2xl text-base mb-2 font-semibold">
        {section.heading}
      </h1>
    )}

    {section.paragraph && (
      <p className="md:text-base text-xs text-gray-700">{section.paragraph}</p>
    )}

    {section.list && (
      <ul className="list-disc list-inside md:text-base text-xs text-gray-700 space-y-1 mt-2 font-bold">
        {section.list.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    )}
  </div>
))}

      <div className="mt-10">
        <h1 className="text-[#4479CE] md:text-2xl text-base mb-4 font-semibold">
          Compare Popular Lenders:
        </h1>
        <div className="overflow-auto">
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
              <TableHead>
                <TableRow sx={{ backgroundColor: '#640075' }}>
                  {['Bank Name', 'Max Loan Amount', 'Interest Rate', 'Repayment Tenure', 'Collateral Requirement'].map(
                    (header, index) => (
                      <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold' }}>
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
                    <TableCell sx={{ fontWeight: 'bold' }}>{row.bank}</TableCell>
                    <TableCell>{row.amount}</TableCell>
                    <TableCell>{row.rate}</TableCell>
                    <TableCell>{row.tenure}</TableCell>
                    <TableCell>{row.collateral}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
      </div>
      </div>
    </div>
  );
};

export default ChooseLoanAbroad;
