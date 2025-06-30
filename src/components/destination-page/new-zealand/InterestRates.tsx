import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const InterestRates = () => {


    const column = [
        {
            bank: 'State Bank of India',
            interestRate: 'Starting from 9.90%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Bank of Baroda',
            interestRate: 'Starting from 9.45%',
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
    ];

    const columns = [
        {
            bank: 'ICICI',
            interestRate: '9.50 % per annum -14.25 % per annum',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Axis Bank',
            interestRate: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>MCLR: 9.35% %</li>
                    <li> Above 4 lakhs: 11.08%</li>
                </ul>
            ),
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'HDFC Bank',
            interestRate: 'Competitive rates',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        }
    ];

    const columnss = [
        {
            bank: 'InCred Finance',
            interestRate: 'Not Specified',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Auxilo',
            interestRate: '15.10 % (Base Rate) + Spread',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Avanse Financial Services ',
            interestRate: '14.55% (Base Rate) + Spread',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
    ];

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center">
                Interest Rate for     <span className="text-gradient">Loans to New Zealand</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                Here is a detailed Interest rate of the Public Banks that provide educational loans for New Zealand
            </p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Step ", "Details "].map((header, index) => (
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
                Check out the initial interest rates offered by major private banks for education loans, essential for planning your finances for studying in New Zealand
            </p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Step ", "Details "].map((header, index) => (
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
                Here is a detailed comparison of NBFC options for international students applying for education loans to New Zealand
            </p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Step ", "Details "].map((header, index) => (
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
            <div className=' flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-center md:text-left'>
                    Get the Best Education Loan for Studying in the USA
                </p>

                <button className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg'>
                    <p
                        className='font-bold text-center text-gradient '

                    >
                        Talk To Our Expert
                    </p>
                </button>
            </div>



        </div>
    );
};

export default InterestRates;
