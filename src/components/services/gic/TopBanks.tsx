import React from 'react'
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper
} from '@mui/material';

const TopBanks = () => {
  const tableData = [
    {
      bank: 'CIBC',
      amount: '20,635 - 50,000',
      rate: '1.25%',
      tenure: '2-4 days',
      collateral: '196.03 ',
    },
    {
      bank: 'Scotiabank',
      amount: '20,635 - 50,000',
      rate: 'Up to 1%',
      tenure: '2-10 days',
      collateral: '200 ',
    },
    {
      bank: 'ICICI Canada',
      amount: '20,635 - 30,000',
      rate: 'Not explicitly stated',
      tenure: 'Instant',
      collateral: '150 ',
    },
    {
      bank: 'Bank of Montreal',
      amount: '20,635 - 72,000',
      rate: 'Not Available',
      tenure: 'Instant',
      collateral: '150 ',
    },
    {
      bank: 'SBI Canada Bank',
      amount: '20,635 - 50,000',
      rate: 'Not explicitly stated',
      tenure: '1-2 days',
      collateral: '150 ',
    },
    {
      bank: 'Simplii Financial',
      amount: '20,635 - 72,000',
      rate: '0.5%',
      tenure: '1-2 days',
      collateral: '196 ',
    },
  ]
  return (
    <div className='flex flex-col justify-center  gap-6 mt-12 lg:px-20 md:px-10 px-4'>
      <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
        Top Banks That Offer
        <span className='text-gradient'> GIC Canada For Indian Students</span>
      </h2>
      <p className=' text-justify py-2 md:text-sm  text-xs font-light '>
        Below is a compact table of the banks from which Indian students can obtain a Guaranteed Investment Certificate account, with some relevant information for each of the listed institutions:
      </p>
      <div className="w-full overflow-x-auto max-w-[1280px] mx-auto ">
        <TableContainer component={Paper} className='!rounded-none'>
          <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
            <TableHead>
              <TableRow sx={{ backgroundColor: '#640075' }}>
                {['Bank Name', 'GIC Program Fee(in CAD)', 'Investment Amount(in CAD)', 'Interest Rate', 'Account Opening Time'].map(
                  (header, index) => (
                    <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>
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
                  <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.collateral}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amount}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.rate}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.tenure}</TableCell>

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
  )
}

export default TopBanks

