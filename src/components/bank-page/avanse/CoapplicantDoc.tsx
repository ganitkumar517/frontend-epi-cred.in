import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';

const CoapplicantDoc = () => {
    const table3Data = [
        {
            bank: 'Identity Proof',
            amount: 'PAN, Passport, Driver’s License, Voter ID, or any government-issued ID',
        },
        {
            bank: 'Address Proof',
            amount: 'Recent utility bills (telephone, electricity, water, gas), passport, driving license, or Aadhaar card.',
        },
        {
            bank: 'Photographs',
            amount: '2 recent passport-size photos',
        },
        {
            bank: 'Previous Loan Statement',
            amount: '1-year loan account statement (if any existing loan with other banks). ',
        },
        {
            bank: 'Collateral Documents',
            amount: 'Legal and property documents for collateral ',
        },
        {
            bank: 'Co-borrower/Guarantor Bank Statement',
            amount: 'Last 8 months bank statement (for loan takeover) ',
        },
        {
            bank: 'Relationship Proof',
            amount: 'Required ',
        },
    ];
  return (
    <div className='flex flex-col justify-center items-center pt-8 px-4' >
              <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center'>
              Co- Applicants 
        <span className='text-gradient'> Documents</span>
      </h2>
                <div className=" overflow-auto  px-4 lg:px-20 mt-10  max-w-[1074px] w-full">
                    <TableContainer component={Paper}>
                        <Table  sx={{minWidth: 650}} aria-label="loan comparison table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    {['Expense Type', 'Coverage Details'].map(
                                        (header, index) => (
                                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold' , border: '1px solid black' }}>
                                                {header}
                                            </TableCell>
                                        )
                                    )}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {table3Data.map((row, index) => (
                                    <TableRow
                                        key={index}
                                        sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                    >
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.bank}</TableCell>
                                        <TableCell sx={{border: '1px solid black'}}>{row.amount}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
                <p className=' md:text-sm text-xs py-8 px-4 md:px-10  font-light'>Hate spending hours on paperwork and worrying about making mistakes. Now you can sit back and relax. How? Let EpiCred handle the documentation process.   </p>
            </div>
  )
}

export default CoapplicantDoc
