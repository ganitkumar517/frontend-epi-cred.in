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
    <div className='flex flex-col justify-center items-center gap-8 mt-12 '>
      <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center'>
      Top Banks That Offer 
        <span className='text-gradient'> GIC Canada For Indian Students</span>
      </h2>
      <p className='text-[#3A3A3A] text-justify py-2 md:text-sm  text-xs lg:px-20 md:px-10 px-4'>
      Below is a compact table of the banks from which Indian students can obtain a Guaranteed Investment Certificate account, with some relevant information for each of the listed institutions: 
      </p>
      <div className="w-full overflow-x-auto max-w-[1140px] px-4 lg:px-20">
  <TableContainer component={Paper}>
    <Table sx={{ minWidth: 650 , border: '1px solid black' }} aria-label="loan comparison table">
      <TableHead>
        <TableRow sx={{ backgroundColor: '#640075' }}>
          {['Bank Name', 'GIC Program Fee(in CAD)', 'Investment Amount(in CAD)', 'Interest Rate', 'Account Opening Time'].map(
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
            <TableCell sx={{ fontWeight: 'bold' , border: '1px solid black' }}>{row.bank}</TableCell>
            <TableCell sx={{ border: '1px solid black' }}>{row.collateral}</TableCell>
            <TableCell sx={{ border: '1px solid black' }}>{row.amount}</TableCell>
            <TableCell sx={{ border: '1px solid black' }}>{row.rate}</TableCell>
            <TableCell sx={{ border: '1px solid black' }}>{row.tenure}</TableCell>

          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
</div>
    </div>
  )
}

export default TopBanks

