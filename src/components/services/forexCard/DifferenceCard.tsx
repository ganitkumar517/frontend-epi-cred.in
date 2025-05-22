import React from 'react'
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper
} from '@mui/material';

const DifferentCard = () => {
    const tableData = [
        {
          bank: 'Purpose',
          amount: 'Specifically designed for international travel, allowing users to preload foreign currencies.',
          rate: 'Provides access to funds in the users bank account  for local and international transactions.',
        },
        {
          bank: 'Currency Handling',
          amount: 'Can be loaded with multiple foreign currencies at fixed exchanges rates, protecting against currency  fluctuations.',
          rate: 'Transactions occur in the local currency, foreign transactions incur currency conversion fees.',
        },
        {
          bank: 'Exchange Rates',
          amount: 'Offers locked - in exchange rate when loaded, ensuring no fluctuations during  travel.',
          rate: 'Rates are determined at the time of transaction, often resulting in less favorable rates.',
        },
        {
          bank: 'Fees',
          amount: 'Generally has zero issuance, maintenance, or reload fees, minimal ATM withdrawal fees apply.',
          rate: 'May incur various fees such as issuance, annual fees, and foreign transaction fees (2.5%).',
        },
        {
          bank: 'Acceptance',
          amount: 'Widely accepted globally but may not be accepted at smaller vendor or in remote areas ',
          rate: 'Universally accepted at ATMs and merchants worldwide.',
        }
      ];

    
  return (
    <div className='flex flex-col justify-center items-center gap-8 '>
      <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center'>
      Difference Between 
        <span className='text-gradient'> Forex Card And Debit Card?</span>
      </h2>
      <p className='text-[#3A3A3A]  text-justify py-2 md:text-sm text-xs lg:px-20 md:px-10 px-4 font-light'>
      Forex cards and debit cards may appear alike, but they offer two very different services, especially when you study abroad. Forex cards allow you to cut down on cash transactions, while still connecting to your bank account online. Instead, Forex cards are developed specifically for foreign countries, promoting cashless transactions around the world without a significant financial strain to your budget. While debit cards are linked directly to your bank account, they can promote high foreign transaction fees to your account for using your bank account overseas and may even limit your transaction capabilities. Below will provide a comparison to each account specifically for student studying abroad. 
      </p>
       <div className="overflow-auto w-full px-4 lg:px-20">
                <TableContainer component={Paper}>
                  <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                    <TableHead>
                      <TableRow sx={{ backgroundColor: '#640075' }}>
                        {['Feature', 'Forex Card', 'Debit Card'].map(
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
  )
}

export default DifferentCard
