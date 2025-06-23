import React from 'react'
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper
} from '@mui/material';

const InterestCard = () => {

  const tableData = [
    {
      bank: 'Type of Interest Rate ',
      amount: 'Variable rate that adjusts with the market ',
      rate: 'Floating rate to ensure competitive pricing globally',
    },
    {
      bank: 'Interest Formula',
      amount: 'Interest = Base Rate (14.55%) + Spread based on applicant profile',
      rate: 'Interest = Base Rate (14.55%) + Spread based on credit and course profile',
    },
    {
      bank: 'Avanse Base Rate',
      amount: 'Fixed base rate of 14.55% ',
      rate: 'Fixed base rate of 14.55%',
    },
    {
      bank: 'Spread ',
      amount: 'Varies by course, credit score, and security provided',
      rate: 'Varies by course profile, creditworthiness, and collateral availability',
    },
  ];

  return (
    <div className='flex flex-col justify-center items-center gap-6 mt-16 px-4 lg:px-20'>
      <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center'>
        Interest Rate of
        <span className='text-gradient'> Education Loan by Avanse</span>
      </h2>
      <div className="overflow-auto w-full  max-w-[1280px]">
        <TableContainer component={Paper} className='!rounded-none'>
          <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
            <TableHead>
              <TableRow sx={{ backgroundColor: '#640075', border: '1px solid black' }}>
                {['Parameter ', 'Domestic Education ', 'International Education'].map(
                  (header, index) => (
                    <TableCell
                      key={index}
                      sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }}
                      className='w-1/3 text-[12px] sm:text-[14px]'
                    >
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
                  <TableCell
                    sx={{ fontWeight: 'bold', border: '1px solid black' }}
                    className=' !text-[12px] !sm:text-[14px]'
                  >
                    {row.bank}
                  </TableCell>
                  <TableCell sx={{ border: '1px solid black' }} className=' text-[12px] sm:text-[14px]'>{row.amount}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }} className=' text-[12px] sm:text-[14px]'>{row.rate}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </div>
  )
}

export default InterestCard
