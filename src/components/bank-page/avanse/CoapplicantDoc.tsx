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
        <div className='flex flex-col justify-center  pt-6 px-4 md:px-10 lg:px-20' >
            <h2 className='md:text-xl lg:text-2xl text-base font-bold py-4 text-center'>
                Co- Applicants
                <span className='text-gradient'> Documents</span>
            </h2>
            <div className=" overflow-auto  mx-auto mt-6  max-w-[1280px] w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Document Type', 'Documents Applicable '].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }}

                                            className=' text-[12px] sm:text-[14px]'>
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className=' text-[12px] sm:text-[14px]'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className=' text-[12px] sm:text-[14px]'>{row.amount}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <p className=' md:text-sm text-xs py-8  font-bold text-center '>Hate spending hours on paperwork and worrying about making mistakes. Now you can sit back and relax. How? Let EpiCred handle the documentation process.   </p>
            <a href='#form' className='mx-auto'>
                <button
                    className="shin bg-custom-effect p-2 w-full lg:w-[180px] md:text-base text-sm rounded-lg text-white font-bold hover:scale-105 transition-custom mx-auto mt-6"
                >
                    Talk To Our Expert
                </button>
            </a>
        </div>
    )
}

export default CoapplicantDoc
