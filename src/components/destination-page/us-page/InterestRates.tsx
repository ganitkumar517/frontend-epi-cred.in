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


    const column = [
        {
            bank: 'SBI',
            interestRate: 'With Collateral: Up to 7.5 Lakh - 10.90% Without Collateral: Above 7.50 Lakh - 11.90%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Bank of Baroda',
            interestRate: '9.45% (for premier) Starting from 9.95% for premier institutes',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Punjab National Bank',
            interestRate: '10.35 - 12.35%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Union Bank of India',
            interestRate: 'Interest rates will vary depending on the loan amount (Starting from 10.30%)',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        }
    ];

    const columns = [
        {
            bank: 'HDFC',
            interestRate: 'Not Specified',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'ICICI',
            interestRate: '9.50% per annum',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Axis',
            interestRate: 'MCLR+ 9.5%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'IDFC First',
            interestRate: 'ROI Starting from 9.5%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        }
    ];

    const columnss = [
        {
            bank: 'Leap Finance',
            interestRate: '8.45% - 9.49%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Avanse Financial Services',
            interestRate: '14.5% (Base Rate) + Spread',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Auxilo',
            interestRate: '15% (Base Rate) + Spread',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'InCred',
            interestRate: '12.10% - 14.00%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Prodigy Finance',
            interestRate: '(7.3% fixed + 5.0% variable) Fixed interest rate, 4.5% administrative fee',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        }
    ];

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center">
                Interest Rate for    <span className="text-gradient">Loans to the USA</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                Here is a detailed Interest rate of the Public Banks that provide educational loans for the USA
            </p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Bank Names", "Interest Rate"].map((header, index) => (
                                    <TableCell
                                        key={index}
                                        sx={{
                                            color: "#fff",
                                            fontWeight: "bold",
                                            border: "1px solid black",
                                        }}
                                        className="w-1/3 md:text-sm text-xs"
                                    >
                                        {header}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {column.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{
                                        backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#EFE5FF",
                                    }}
                                >
                                    <TableCell
                                        sx={{ fontWeight: "bold", border: "1px solid black" }} className='md:text-sm text-xs'
                                    >
                                        {row.bank}
                                    </TableCell>
                                    <TableCell sx={{ border: "1px solid black" }} className='md:text-sm text-xs'>
                                        {row.interestRate}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <p className="md:text-sm text-xs  font-light">
                When choosing an education loan, understanding the applicable interest rates is essential. The table below outlines the current interest ranges for some of the top private lenders.
            </p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Bank Names", "Interest Rate"].map((header, index) => (
                                    <TableCell
                                        key={index}
                                        sx={{
                                            color: "#fff",
                                            fontWeight: "bold",
                                            border: "1px solid black",
                                        }}
                                        className="w-1/3 md:text-sm text-xs"
                                    >
                                        {header}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {columns.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{
                                        backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#EFE5FF",
                                    }}
                                >
                                    <TableCell
                                        sx={{ fontWeight: "bold", border: "1px solid black" }} className='md:text-sm text-xs'
                                    >
                                        {row.bank}
                                    </TableCell>
                                    <TableCell sx={{ border: "1px solid black" }} className='md:text-sm text-xs'>
                                        {row.interestRate}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <p className="md:text-sm text-xs  font-light">
                To help you assess the cost of borrowing from NBFCs, here’s a detailed view of their interest rates and how they are structured.
            </p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Bank Names", "Interest Rate"].map((header, index) => (
                                    <TableCell
                                        key={index}
                                        sx={{
                                            color: "#fff",
                                            fontWeight: "bold",
                                            border: "1px solid black",
                                        }}
                                        className="w-1/3 md:text-sm text-xs"
                                    >
                                        {header}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {columnss.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{
                                        backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#EFE5FF",
                                    }}
                                >
                                    <TableCell
                                        sx={{ fontWeight: "bold", border: "1px solid black" }} className='md:text-sm text-xs'
                                    >
                                        {row.bank}
                                    </TableCell>
                                    <TableCell sx={{ border: "1px solid black" }} className='md:text-sm text-xs'>
                                        {row.interestRate}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className='flex flex-col justify-center items-center'>
                <a href='#form'>
                    <button
                        className="shin bg-custom-effect p-2 w-full lg:w-[600px] md:text-base mxs:text-sm text-[10px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
                    >
                        Get the Best Education Loan for Studying in the USA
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
