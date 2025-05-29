import React from 'react'
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper
} from '@mui/material';

const TypesLoan = () => {
  const tableData = [
    {
      bank: 'This type of education loan will require you to provide collateral to borrow money. The collateral works as a guarantee for the lender, and the lender can sell the collateral in case you are not able to repay the loan. Some common examples of collateral are Real Estate, Vehicles, FDs, Stocks and Bonds, Insurance Policies, etc.',
      amount: 'Unsecured education loans do not require collateral. So, this is instead focused on your creditworthiness and financial background. This type of education loan can be a good option when you do not have something substantial to provide as collateral.',
    },
  ];

  const tablesData = [
    {
      bank: 'Collateral Requirement',
      amount: 'Required',
      rate: 'Not needed',
    },
    {
      bank: 'Loan Amount',
      amount: 'Around ₹1.5 crore for abroad studies and ₹1 crore for domestic studies',
      rate: 'Can be around ₹50 lakh for domestic studies and ₹15 lakh for abroad studies ',
    },
    {
      bank: 'Processing Time',
      amount: '15-20 days',
      rate: '3-4 days',
    },
    {
      bank: 'Interest Rates',
      amount: 'Start from 8.15%',
      rate: 'Ranges from 10.5% to 12.5%',
    },
    {
      bank: 'Repayment Duration',
      amount: 'Typically,15-20 years',
      rate: 'Typically,10-15 years',
    },
    {
      bank: 'Moratorium Period',
      amount: 'Course duration plus 6 months',
      rate: 'Course duration plus 12 months',
    },
    {
      bank: 'Documentation Required',
      amount: 'More extensive paperwork required',
      rate: 'Relatively less paperwork',
    }
  ];

  return (
    <div>
      <div className='flex flex-col justify-center items-center pt-16 px-4'>
        <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] font-bold text-center'>
          Types of <span className='text-gradient'> Student Loan</span>
        </h2>
        <p className='lg:px-20 md:px-10 md:text-sm text-xs px-4 py-6 text-left w-full'>
          There are two types of loans that you can choose to finance your education. Let's understand these:
        </p>

        {/* Cards instead of table */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 w-full px-4 lg:px-20">
          {tableData.map((item, index) => (
            <div
              key={index}
              className="bg-[#EFE5FF] rounded-xl shadow-md p-6 text-sm text-[#3A3A3A]"
            >
              <h3 className="text-sm font-semibold text-[#640075] mb-2">
                {index === 0 ? 'Secured Education Loan' : 'Unsecured Education Loan'}
              </h3>
              <p>{item.bank}</p>
            </div>
          ))}
          {tableData.map((item, index) => (
            <div
              key={index + 1}
              className="bg-[#EFE5FF] rounded-xl shadow-md p-6 text-sm text-[#3A3A3A]"
            >
              <h3 className="text-sm font-semibold text-[#640075] mb-2">
                {index === 0 ? 'Unsecured Education Loan' : 'Secured Education Loan'}
              </h3>
              <p>{item.amount}</p>
            </div>
          ))}
        </div>
      </div>

      <div className='mt-16 flex flex-col justify-center items-center px-4'>
        <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] font-bold text-center'>
          Secured Vs Unsecured <span className='text-gradient'> Education Loan</span>
        </h2>
        <p className='lg:px-20 md:px-10 md:text-sm text-xs px-4 py-6 w-full text-left'>
          Now, let's understand the major differences between these.
        </p>
        <div className="overflow-auto w-full px-4 lg:px-20 mt-6">
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
              <TableHead>
                <TableRow sx={{ backgroundColor: '#640075' }}>
                  {['Feature', 'Secured Education Loan', 'UnSecured Education Loan'].map(
                    (header, index) => (
                      <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }}>
                        {header}
                      </TableCell>
                    )
                  )}
                </TableRow>
              </TableHead>
              <TableBody>
                {tablesData.map((row, index) => (
                  <TableRow
                    key={index}
                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                  >
                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.bank}</TableCell>
                    <TableCell sx={{ border: '1px solid black' }}>{row.amount}</TableCell>
                    <TableCell sx={{ border: '1px solid black' }}>{row.rate}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
      </div>
    </div>
  )
}

export default TypesLoan;
