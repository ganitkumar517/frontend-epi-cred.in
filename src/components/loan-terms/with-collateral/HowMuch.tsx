import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const HowMuch = () => {

    const column = [
        {
            bank: 'SBI ',
            interestRate: '~70% ',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li> ₹70L for ₹1Cr property </li>
                </ul>
            ),
        },
        {
            bank: 'Bank of Baroda ',
            interestRate: '~100% ',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>₹1Cr for ₹1Cr property </li>
                </ul>
            ),
        },
        {
            bank: 'Axis Bank ',
            interestRate: '65%-70% ',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>₹65-70L for ₹1Cr property </li>
                </ul>
            ),
        },

    ];
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                How Much Collateral   <span className='text-gradient'>is Required?  </span>
            </h2>
            <p className='md:text-sm text-xs font-light '>Loan-to-collateral ratios differ by lender: </p>
            <div className="overflow-auto w-full ">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 text-xs md:text-sm'>Bank </TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 text-xs md:text-sm'>Collateral Value Considered  </TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 text-xs md:text-sm'>Loan Amount </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {column.map((row, index) => (
                                <TableRow
                                    key={row.bank}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className=' text-xs md:text-sm'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className=' text-xs md:text-sm'>{row.interestRate}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className=' text-xs md:text-sm'>{row.processingFees}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </div>
    );
};

export default HowMuch;
