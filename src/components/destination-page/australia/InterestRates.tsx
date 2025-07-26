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

    // --- Public Banks Table Data from Image ---
    const publicBanks = [
        {
            bank: 'State Bank of India',
            interestRate: (
                <ul style={{ margin: 0, paddingLeft: 0 }}>
                    <li>9.65% (for girls)</li>
                    <li>10.15% (for boys)</li>
                </ul>
            ),
            marginMoney: '10%',
        },
        {
            bank: 'Union Bank of India',
            interestRate: '9.25% - 10.5%',
            marginMoney: (
                <ul style={{ margin: 0, paddingLeft: 0 }}>
                    <li>10% (listed universities)</li>
                    <li>15% (non-listed universities)</li>
                </ul>
            ),
        },
        {
            bank: 'Punjab National Bank',
            interestRate: 'Not specified',
            marginMoney: 'Not specified',
        },
        {
            bank: 'Bank of Baroda',
            interestRate: 'Competitive rates',
            marginMoney: (
                <ul style={{ margin: 0, paddingLeft: 0 }}>
                    <li>100% for premier institutions</li>
                    <li>90% for others</li>
                </ul>
            ),
        },
        {
            bank: 'Bank of India',
            interestRate: 'Competitive rates',
            marginMoney: 'Not specified',
        },
    ];

    // --- Private Banks Table Data from Image ---
    const privateBanks = [
        {
            bank: 'ICICI Bank',
            interestRate: (
                <ul style={{ margin: 0, paddingLeft: 0 }}>
                    <li>9.50 % per annum</li>
                    <li>14.25 % per annum</li>
                </ul>
            ),
            marginMoney: 'Up to 2% of the loan amount',
        },
        {
            bank: 'Axis Bank',
            interestRate: (
                <ul style={{ margin: 0, paddingLeft: 0 }}>
                    <li>MCLR: 9.35%</li>
                    <li>Above 4 lakh: 11.08%</li>
                </ul>
            ),
            marginMoney: 'Up to 2% of loan amount + GST',
        },
        {
            bank: 'HDFC Bank',
            interestRate: 'Contact for more information',
            marginMoney: (
                <ul style={{ margin: 0, paddingLeft: 0 }}>
                    <li>Up to loan amount Rs. 7,50,000 INR : NIL</li>
                    <li>Above loan amount 7,50,000 INR : 1%</li>
                </ul>
            ),
        },
        {
            bank: 'IDFC First Bank',
            interestRate: 'ROI Starting from 9.5% - 16%',
            marginMoney: 'Up to 1.5% of the Loan Amount or as per any special scheme run by the bank',
        },
    ];

    // --- NBFC Table Data from Image ---
    const nbfc = [
        {
            bank: 'Avanse',
            interestRate: '14.55% (Base Rate) + Spread',
            processingFees: '1-2% of the loan amount',
        },
        {
            bank: 'InCred',
            interestRate: 'Contact for more information',
            processingFees: 'Contact for more information',
        },
        {
            bank: 'Auxilo',
            interestRate: '15.10 % (Base Rate) + Spread',
            processingFees: '2% of the sanction loan amount or as per Sanction Letter',
        },
        {
            bank: 'Leap Finance',
            interestRate: '8.45% - 9.49%',
            processingFees: '4%',
        },
        {
            bank: 'Prodigy Finance',
            interestRate: (
                <ul style={{ margin: 0, paddingLeft: 0 }}>
                    <li>(7.3% fixed + 5.06% variable)</li>
                    <li>Fixed interest rate, +5% administrative fee.</li>
                    <li>Rate depends on the current SOFR (Secured Overnight Financing Rate).</li>
                    <li>USD 42,000 (USD 40,000 amount borrowed + 5% admin fee)</li>
                </ul>
            ),
            processingFees: 'USD 500',
        },
        {
            bank: 'Propelled',
            interestRate: '11% - 15 %',
            processingFees: 'Contact for more information',
        },
    ];

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center">
                Interest Rate for     <span className="text-gradient">Loans to Australia</span>
            </h2>
            <p className=' font-semibold md:text-sm text-xs'>Here is a detailed Interest rate of the Public Banks that provide educational loans for the Australia</p>
            <p className="md:text-sm text-xs  font-light">
                The interest rate of public banks includes SBI, Union bank of India, PNB, BOB and Bank of India offers competitive rate starts from 9.25%.
            </p>
            <div className=" overflow-auto max-w-[1280px] mx-auto w-full  ">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                <TableCell sx={{ color: "#fff", fontWeight: "bold", border: "1px solid black" }} className='w-1/3 md:text-sm text-xs'>Bank</TableCell>
                                <TableCell sx={{ color: "#fff", fontWeight: "bold", border: "1px solid black" }} className='w-1/3 md:text-sm text-xs'>Interest Rate</TableCell>
                                <TableCell sx={{ color: "#fff", fontWeight: "bold", border: "1px solid black" }} className='w-1/3 md:text-sm text-xs'>Margin Money</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {publicBanks.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{ backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#EFE5FF" }}
                                >
                                    <TableCell sx={{ fontWeight: "bold", border: "1px solid black" }} className='md:text-sm text-xs'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: "1px solid black" }} className='md:text-sm text-xs'>{row.interestRate}</TableCell>
                                    <TableCell sx={{ border: "1px solid black" }} className='md:text-sm text-xs'>{row.marginMoney}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <p className=' font-semibold md:text-sm text-xs'>Here is a detailed Interest rate of the Private Banks that provide educational loans for the Australia</p>
            <p className="md:text-sm text-xs  font-light">
                For the Australia education loan, private banks like ICICI, Axis Bank, HDFC Bank, and IDFC First Bank offer interest rates starting at 9.35%. Here is a detailed comparison.
            </p>
            <div className=" overflow-auto max-w-[1280px] mx-auto w-full  ">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                <TableCell sx={{ color: "#fff", fontWeight: "bold", border: "1px solid black" }} className='w-1/3 md:text-sm text-xs'>Bank</TableCell>
                                <TableCell sx={{ color: "#fff", fontWeight: "bold", border: "1px solid black" }} className='w-1/3 md:text-sm text-xs'>Interest Rate</TableCell>
                                <TableCell sx={{ color: "#fff", fontWeight: "bold", border: "1px solid black" }} className='w-1/3 md:text-sm text-xs'>Margin Money</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {privateBanks.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{ backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#EFE5FF" }}
                                >
                                    <TableCell sx={{ fontWeight: "bold", border: "1px solid black" }} className='md:text-sm text-xs'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: "1px solid black" }} className='md:text-sm text-xs'>{row.interestRate}</TableCell>
                                    <TableCell sx={{ border: "1px solid black" }} className='md:text-sm text-xs'>{row.marginMoney}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <p className=' font-semibold md:text-sm text-xs'>Here is a detailed comparison of NBFC options for international students applying for education loans to the Australia</p>
            <p className="md:text-sm text-xs  font-light">
                NBFCs such as Avanse, InCred, Auxilo, Leap Finance, Prodigy Finance, and Propelled offer education loans with varying interest rates. Here is a comparison to help you explore your options.
            </p>
            <div className=" overflow-auto max-w-[1280px] mx-auto w-full   ">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                <TableCell sx={{ color: "#fff", fontWeight: "bold", border: "1px solid black" }} className='w-1/3 md:text-sm text-xs'>NBFC</TableCell>
                                <TableCell sx={{ color: "#fff", fontWeight: "bold", border: "1px solid black" }} className='w-1/3 md:text-sm text-xs'>Interest Rate (Abroad)</TableCell>
                                <TableCell sx={{ color: "#fff", fontWeight: "bold", border: "1px solid black" }} className='w-1/3 md:text-sm text-xs'>Processing Fees</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {nbfc.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{ backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#EFE5FF" }}
                                >
                                    <TableCell sx={{ fontWeight: "bold", border: "1px solid black" }} className='md:text-sm text-xs'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: "1px solid black" }} className='md:text-sm text-xs'>{row.interestRate}</TableCell>
                                    <TableCell sx={{ border: "1px solid black" }} className='md:text-sm text-xs'>{row.processingFees}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className=' flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-center md:text-left'>
                    With us, you don't have to worry about endless formalities or delays. Reach out to our experts today.
                </p>
                <a href='#form'>
                    <button className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg'>
                        <p
                            className='font-bold text-center text-gradient '

                        >
                            Talk To Our Expert
                        </p>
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
