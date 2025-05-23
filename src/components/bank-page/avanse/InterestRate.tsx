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
    <div className='flex flex-col justify-center items-center gap-8 mt-10'>
      <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center'>
      Interest Rate of 
        <span className='text-gradient'> Education Loan by Avanse</span>
      </h2>
      <div className="overflow-auto w-full px-4 lg:px-20 max-w-[950px]">
                <TableContainer component={Paper}>
                  <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                    <TableHead>
                      <TableRow sx={{ backgroundColor: '#640075' , border: '1px solid black' }}>
                        {['Parameter ', 'Domestic Education ', 'International Education'].map(
                          (header, index) => (
                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold' }} className='w-1/3'>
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
                          <TableCell sx={{ fontWeight: 'bold'  , border: '1px solid black' }}>{row.bank}</TableCell>
                          <TableCell sx={{  border: '1px solid black' }}>{row.amount}</TableCell>
                          <TableCell sx={{  border: '1px solid black' }}>{row.rate}</TableCell>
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
