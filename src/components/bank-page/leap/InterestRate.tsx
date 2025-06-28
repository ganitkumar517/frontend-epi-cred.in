import React from 'react'
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper
} from '@mui/material';

const InterestRate = () => {
  const tableData = [
    {
      bank: 'Interest Rate (India)',
      amount: 'Not mentioned ',
    },
    {
      bank: 'Interest Rate (Abroad)',
      amount: '8.45% - 9.49%',
    },
    {
      bank: 'Processing Fees',
      amount: '100% Coverage ',
    },
    {
      bank: 'Maximum Loan Amount',
      amount: '4%',
    },
  ]
  return (
    <div className='flex flex-col justify-center items-center gap-6 '>
      <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center'>

        <span className='text-gradient'> Leap Finance Education Loan</span> Interest Rate Breakdown
      </h2>
      <div className='lg:px-20 md:px-10 px-4'>
        <p className='text-[#3A3A3A] text-justify  md:text-sm text-xs  font-light'>
          Leap Finance is super flexible in terms of interest rates, and each applicant gets a personalized education loan offer and interest rate. Interest rates for Leap Finance education loans start from 8.45%.
        </p>
        <p className='text-[#3A3A3A]  py-2 md:text-sm text-xs text-start   font-light'>So, there are no fixed interest rates for your education loan, and this will change depending on your academic history and the university you are going to. Leap Finance primarily focuses on providing education loans to students who are willing to study abroad, especially in the USA or Canada. </p>

      </div>
      <div className="w-full overflow-x-auto px-4 max-w-[1280px]  lg:px-20">
        <TableContainer component={Paper} className='!rounded-none'>
          <Table sx={{ border: '1px solid black' }} aria-label="loan comparison table">
            <TableHead>
              <TableRow sx={{ backgroundColor: '#640075' }}>
                {['Key', 'Value'].map(
                  (header, index) => (
                    <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='text-xs md:text-sm'>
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
                  <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='text-xs md:text-sm'>{row.bank}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm'>{row.amount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </div>
  )
}

export default InterestRate

