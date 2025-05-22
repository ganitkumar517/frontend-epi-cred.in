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
        {
          bank: 'SBI Canada Bank',
          amount: '20,635 - 50,000',
          rate: 'Not explicitly stated',
          tenure: '1-2 days',
          collateral: '150 CAD (GIC Program Fee)',
        },
        {
          bank: 'Simplii Financial',
          amount: '20,635 - 72,000',
          rate: '0.5%',
          tenure: '1-2 days',
          collateral: '196 CAD (GIC Program Fee)',
        },
      ]
  return (
    <div className='flex flex-col justify-center items-center gap-8 mt-12 '>
      <h2 className='md:text-3xl mxs:text-2xl text-xl text-[#3A3A3A] py-4 font-bold text-center'>
      Top Banks That Offer 
        <span className='text-gradient'> GIC Canada For Indian Students</span>
      </h2>
      <p className='text-[#3A3A3A] text-justify py-2 lg:text-xl mxs:text-base text-sm lg:px-20 md:px-10 px-4'>
      Below is a compact table of the banks from which Indian students can obtain a Guaranteed Investment Certificate account, with some relevant information for each of the listed institutions: 
      </p>
      <div className="w-full overflow-x-auto px-4 lg:px-20">
  <TableContainer component={Paper}>
    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
      <TableHead>
        <TableRow sx={{ backgroundColor: '#640075' }}>
          {['Type of Loan', 'Purpose', 'Moratorium Period', 'Loan Amount (INR)', 'Repayment Tenure'].map(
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
  )
}

export default TypeEducation

