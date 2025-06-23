import React from 'react'
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper
} from '@mui/material';

const TypeEducation = () => {
  const tableData = [
    {
      bank: 'Education Loan for Abroad Studies',
      amount: 'Higher education abroad (e.g., Canada, USA, UK, Australia) ',
      rate: 'Course duration + 6–12 months grace period ',
      tenure: 'Up to 60 lakhs (non-collateral) or 100% of education cost (collateral-based) ',
      collateral: 'Up to 15 years',
    },
    {
      bank: 'Education Loan for Studies in India',
      amount: 'Higher education within India (UG, PG, diplomas)',
      rate: 'Course duration + 6–12 months grace period ',
      tenure: 'Up to 60 lakhs',
      collateral: 'Up to 10 years',
    },
    {
      bank: 'Specialized Loan Schemes',
      amount: 'Tailored schemes for specific courses/countries (e.g., US Masters, Canada Masters) ',
      rate: 'Course duration + grace period ',
      tenure: '45–80 lakhs ',
      collateral: 'Up to 15 years',
    },
    {
      bank: 'Open Scheme',
      amount: 'For profiles outside predefined categories ',
      rate: 'Custom moratorium terms ',
      tenure: 'Custom loan amount',
      collateral: 'Custom repayment terms',
    },
  ]
  return (
    <div className='flex flex-col justify-center lg:px-20 md:px-10 px-4  mt-12 '>
      <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
        Types of Education Loans
        <span className='text-gradient'> Offered by InCred Finance</span>
      </h2>
      <p className=' text-justify py-6 md:text-sm text-xs  font-light'>
        InCred Finance provides education loans specifically designed to finance individuals seeking higher education in India and abroad. You get both options whether you want to take secured or an unsecured education loan.
      </p>
      <p className=' py-2 md:text-sm text-xs text-start  font-light '>Let’s break down some basic features: </p>
      <div className="overflow-auto w-full   max-w-[1280px] py-3  mx-auto">
        <TableContainer component={Paper} className='!rounded-none'>
          <Table sx={{ border: '1px solid black' }} >
            <TableHead>
              <TableRow sx={{ backgroundColor: '#640075' }}>
                {['Type of Loan', 'Purpose', 'Moratorium Period', 'Loan Amount (INR)', 'Repayment Tenure'].map(
                  (header, index) => (
                    <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className=' text-[12px] sm:text-[14px]'>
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
                  <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='text-[12px] sm:text-[14px]'>{row.bank}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }} className='text-[12px] sm:text-[14px]'>{row.amount}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }} className='text-[12px] sm:text-[14px]'>{row.rate}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }} className='text-[12px] sm:text-[14px]'>{row.tenure}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }} className='text-[12px] sm:text-[14px]'>{row.collateral}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </div>
  )
}

export default TypeEducation

