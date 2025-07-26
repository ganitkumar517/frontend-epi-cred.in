import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import { useState } from 'react';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";



const InterestRates = () => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleTalkToExpert = () => {
        setIsDialogOpen(true);
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };

    const publics = [
        {
            bank: 'SBI',
            interestRate: '7.90% to 10.90% (Based on different loan schemes offered by SBI)',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li> 1.5 Cr</li>
                </ul>
            ),
        },
        {
            bank: 'Union Bank of India',
            interestRate: 'From 9.25%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 1.5 Cr</li>
                </ul>
            ),
        },
        {
            bank: 'Punjab National Bank',
            interestRate: 'From 9.25%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Secured: Up to 1.5 Cr </li>
                    <li>Unsecured: Up to 40 lakh</li>
                </ul>
            ),
        },
        {
            bank: 'Bank of Baroda',
            interestRate: 'From 9.65%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 1.5 Cr</li>
                </ul>
            ),
        }
    ];

    const privates = [
        {
            bank: 'HDFC',
            interestRate: 'From 9.50%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 45 lakh</li>
                </ul>
            ),
        },
        {
            bank: 'IDFC First Bank',
            interestRate: 'From 8.75%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 1 Cr</li>
                </ul>
            ),
        },
        {
            bank: 'Axis Bank',
            interestRate: 'From 9%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 75 lakh</li>
                </ul>
            ),
        },
    ];

    const nbfc = [
        {
            bank: 'Credila',
            interestRate: 'From 11.5%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>1-1.25% of loan amount + GST </li>
                </ul>
            ),
        },
        {
            bank: 'Avanse Financial Services',
            interestRate: 'From 11%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>1-1.25% of loan amount + GST </li>
                </ul>
            ),
        },
        {
            bank: 'InCred ',
            interestRate: 'From 12%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Not specified</li>
                </ul>
            ),
        },
        {
            bank: 'Auxilo Finserve',
            interestRate: 'From 11.50%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Not specified</li>
                </ul>
            ),
        },
        {
            bank: 'Leap Finance',
            interestRate: 'From 11%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Not specified</li>
                </ul>
            ),
        },
    ];


    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Interest Rate for <span className='text-gradient'> Loans to Ireland</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>Here is a detailed Interest rate of the Public Banks that provide educational loans for Ireland.</p>
            <div className="overflow-auto  max-w-[1280px] mx-auto w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2  md:text-sm text-xs'>Bank Name</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>Interest Rate</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {publics.map((row, index) => (
                                <TableRow
                                    key={row.bank}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.interestRate}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <p className='md:text-sm text-xs font-light '>Here are the interest rates offered by leading private sector banks for education loans, helping you understand your borrowing costs better.</p>
            <div className="overflow-auto  max-w-[1280px] mx-auto w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>Bank Name</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>Interest Rate</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {privates.map((row, index) => (
                                <TableRow
                                    key={row.bank}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.interestRate}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <p className='md:text-sm text-xs font-light '>A breakdown of NBFC education loan choices tailored for international students applying to study in Ireland.</p>
            <div className="overflow-auto  max-w-[1280px] mx-auto w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>Bank Name</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>Interest Rate</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {nbfc.map((row, index) => (
                                <TableRow
                                    key={row.bank}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.interestRate}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className='flex flex-col justify-center items-center'>
                <a href='#form'>
                    <button
                        className="shin bg-custom-effect p-2 w-full lg:w-[600px] rounded-lg text-white md:text-base mxs:text-sm text-[10px] font-bold hover:scale-105 transition-custom"
                    >
                        Get the Best Education  Loan for Studying in Ireland
                    </button>
                </a>
            </div>
            <ClaimFormDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize='Education Loan'
                onClickName="lenders Education Loan"
                leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
            />


        </div>
    );
};

export default InterestRates;
