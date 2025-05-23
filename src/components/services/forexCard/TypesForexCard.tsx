import React from 'react'
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper
} from '@mui/material';

const TypesForexCard = () => {

    const tableData = [
        {
          bank: 'Currency Supported',
          amount: 'One specific currency (often USD) ',
          rate: 'Multiple currencies (up to 15 or more)',
        },
        {
          bank: 'Best For',
          amount: 'Travelers visiting a single country or using USD widely',
          rate: 'Frequent travelers visiting multiple countries ',
        },
        {
          bank: 'Exchange Rates',
          amount: 'Better rates for the specific currency',
          rate: 'Competitive rates for multiple currencies',
        },
        {
          bank: 'Flexibility',
          amount: 'Limited to one currency',
          rate: 'High flexibility across different currencies ',
        },
        {
          bank: 'ATM Withdrawals',
          amount: 'Usually free in the loaded currency ',
          rate: 'May have fees depending on the currency used ',
        }
      ];

  return (
    <div className='flex flex-col justify-center items-center gap-8 mt-10'>
      <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center'>
      Types of
        <span className='text-gradient'> Forex Card</span>
      </h2>
      <div className="overflow-auto w-full px-4 lg:px-20">
                <TableContainer component={Paper}>
                  <Table sx={{ minWidth: 650 , border: '1px solid black'}} aria-label="loan comparison table">
                    <TableHead>
                      <TableRow sx={{ backgroundColor: '#640075' }}>
                        {['Feature', 'Single Currency Forex Card', 'Multi Currency Forex Card'].map(
                          (header, index) => (
                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }}>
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
                          <TableCell sx={{ fontWeight: 'bold' ,  border: '1px solid black' }}>{row.bank}</TableCell>
                          <TableCell sx={{ border: '1px solid black' }}>{row.amount}</TableCell>
                          <TableCell sx={{ border: '1px solid black' }}>{row.rate}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </div>
    </div>
  )
}

export default TypesForexCard
