import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const MoratoriumPeriod = () => {

    const column = [
        {
            bank: 'Public Sector Banks ',
            interestRate: 'Course duration + 6 months ',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>No repayment required </li>
                </ul>
            ),
        },
        {
            bank: 'Private Sector Banks ',
            interestRate: 'Course duration + 12 months ',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Simple interest payment may be required </li>
                </ul>
            ),
        },
        {
            bank: 'NBFCs ',
            interestRate: 'Course duration + 12 months ',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Partial or full interest payment may be required </li>
                </ul>
            ),
        },
    ];
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                What is the <span className='text-gradient'>Moratorium Period? </span>
            </h2>
            <p className='md:text-sm text-xs font-light '>The Moratorium Period is a temporary pause, or called a payment holiday by the lender, while you are pursuing the course in an education loan. In simple words, during the study, students do not have to pay the loan EMIs, but interest keeps accumulating. This is the reason a moratorium period is good for students to focus on their studies, and once the studies are completed, they start repaying the loan.  </p>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Types of <span className='text-gradient'>Moratorium Period </span>
            </h2>
            <p className='md:text-sm text-xs font-light '>It is mainly 2 types of periods: </p>

            <div className="grid grid-cols-1  gap-6">
                {[
                    <p><strong className='text-blue-400'>Full Moratorium Period:</strong> In this period, students are not required to repay their loans while pursuing the course, in addition to 6 to 12 months.  </p>,
                    <p><strong className='text-blue-400'>Partial Moratorium Period:</strong> In this period, students are not required to repay the principal amount but have to pay the partial simple interest or simple interest. It depends on the lender. </p>
                ].map((text, index) => (
                    <div key={index} className="flex items-start justify-start gap-4">
                        <SendIcon className="text-[#1F3F77] mt-0.5 w-4 h-4" />
                        <p className="md:text-sm text-xs">{text}</p>
                    </div>
                ))}
            </div>
            <p className='md:text-sm text-xs font-semibold '>Duration of Moratorium Period by Lender Type  </p>
            <div className="overflow-auto w-full ">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 text-xs md:text-sm'>Lender Type </TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3  text-xs md:text-sm'>Moratorium Duration </TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3  text-xs md:text-sm'>Repayment During Moratorium </TableCell>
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

export default MoratoriumPeriod;
