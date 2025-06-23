import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const GracePeriod = () => {

    const column = [
        {
            bank: 'Definition ',
            interestRate: 'A full "payment holiday" during your course and typically 6–12 months after, when EMIs are not due.  ',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>A short window (usually 15–30 days) after an EMI due date during which you can still pay without penalty.  </li>
                </ul>
            ),
        },
        {
            bank: 'Duration ',
            interestRate: 'Course duration + 6–12 months post-completion.  ',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Generally, 15 days beyond each EMI due date.  </li>
                </ul>
            ),
        },
        {
            bank: 'Repayment Obligation ',
            interestRate: 'No EMIs required; some lenders let you pay just interest if you choose. ',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Full EMI remains due, but you get extra days to pay before penalties apply.  </li>
                </ul>
            ),
        },
        {
            bank: 'Interest increment ',
            interestRate: 'Interest continues to accrue on the outstanding balance (unless subsidized).  ',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Interest component still applies; delayed payment of past grace may incur late fees.  </li>
                </ul>
            ),
        },
        {
            bank: 'Credit Impact ',
            interestRate: 'Skipped EMIs aren’t treated as defaults, so your credit score doesn’t hurt.  %-70%  ',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Paying within grace avoids negative marks; missing payment beyond grace can damage your score.  </li>
                </ul>
            ),
        },
    ];
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Difference between <span className='text-gradient'>Moratorium Period & Grace Period  </span>
            </h2>
            <p className='md:text-sm text-xs font-light '>Comparision between Moratorium Period and Grace Period in Education Loan understand via table: </p>
            <div className="overflow-auto w-full !rounded-none">
                <TableContainer
                    component={Paper} className='!rounded-none'
                >
                    <Table style={{ minWidth: 650, border: '1px solid black', borderRadius: 0 }} className='!rounded-none'>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 text-xs md:text-sm'>Feature </TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3  text-xs md:text-sm'>Moratorium Duration </TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3  text-xs md:text-sm'>Grace Period </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {column.map((row, index) => (
                                <TableRow
                                    key={row.bank}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='text-xs md:text-sm'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm'>{row.interestRate}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm '>{row.processingFees}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </div>
    );
};

export default GracePeriod;

