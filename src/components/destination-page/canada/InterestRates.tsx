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
            interestRate: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>9.65% (for girls) </li>
                    <li>10.15% (for boys) </li>
                </ul>
            ),
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Union Bank of India',
            interestRate: '9.25% - 10.5%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Punjab National Bank',
            interestRate: 'Not specified',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Bank of Baroda',
            interestRate: 'Competitive rates',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Bank of India',
            interestRate: 'Competitive rates',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
    ];

    const columns = [
        {
            bank: 'HDFC',
            interestRate: 'Starts from 9.5%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'ICICI',
            interestRate: 'Starts from 10.5%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Axis',
            interestRate: 'Starts from 11%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Kotak Mahindra Bank',
            interestRate: 'Starts from 11.5%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Federal Bank',
            interestRate: 'Starts from 10.05%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        }
    ];

    const columnss = [
        {
            bank: 'Credila',
            interestRate: 'Starts at 10.25% (secured) and 11.50% (unsecured)',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Avanse Financial Services',
            interestRate: 'Starts at 10.25% (secured) and 11.50% (unsecured)',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'InCred',
            interestRate: '11.5% to 13%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Auxilo Finserve',
            interestRate: '10.5% to 13%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Prodigy Finance',
            interestRate: '12% to 14%',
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
                Interest Rate for     <span className="text-gradient">Loans to the Canada</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                Here is a detailed Interest rate of the Public Banks that provide educational loans for Canada
            </p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper}>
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
                                        className="w-1/2 md:text-sm text-xs"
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
                Check out the initial interest rates offered by major private banks for education loans, essential for planning your finances for studying in Canada.
            </p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper}>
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
                                        className="w-1/2 md:text-sm text-xs"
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
                Here are NBFC interest rates starting from 10.5%, giving you an idea of the minimum borrowing cost for studying in Canada.
            </p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper}>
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
                                        className="w-1/2 md:text-sm text-xs"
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
                        className="shin bg-custom-effect p-2 w-full lg:w-[600px] rounded-lg text-white md:text-base mxs:text-sm text-[10px] font-bold hover:scale-105 transition-custom"
                    >
                        Get the Best Education  Loan for Studying in Canada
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
