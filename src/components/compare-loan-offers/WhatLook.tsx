import Image from 'next/image'
import React from 'react'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const WhatLook = () => {

    const tableData = [
        {
            factor: <a href="/education-loan/education-loan-interest-rates">Interest Rate</a>,
            why: 'Affects the total repayment amount; lower is better',
        },
        {
            factor: 'Processing Fees',
            why: 'Can add to upfront costs. Some banks offer waivers',
        },
        {
            factor: 'Repayment Tenure',
            why: 'Longer tenure = lower EMIs, but more interest overall',
        },
        {
            factor: <a href="/education-loan/moratorium-period-for-education-loan">Moratorium Period</a>,
            why: 'Allows you to begin repayment after completing your course',
        },
        {
            factor: <a >Margin Money</a>,
            why: 'The share you pay upfront. Ideally, this should be low or waived',
        },
        {
            factor: <a href="/education-loan/margin-money-in-education-loans">Collateral Requirement</a>,
            why: 'Some loans require property/security. Non-collateral loans are easier',
        },
    ];

    return (
        <div className='flex flex-col gap-6 mt-12'>
            <h2 className="md:text-xl lg:text-2xl text-base  font-bold text-center">
                What to Look for  <span className="text-gradient">While Comparing Education Loan?  </span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                Understanding these top features can help you make an informed decision:
            </p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Factor", "Why It Matters"].map((header, index) => (
                                    <TableCell
                                        key={index}
                                        sx={{
                                            color: "#fff",
                                            fontWeight: "bold",
                                            border: "1px solid black",
                                            textAlign: "center"
                                        }}
                                        className="w-1/2 md:text-sm text-xs"
                                    >
                                        {header}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {tableData.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{
                                        backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#EFE5FF",
                                    }}
                                >
                                    <TableCell
                                        sx={{ fontWeight: "bold", border: "1px solid black" }} className='md:text-sm text-xs'
                                    >
                                        {row.factor}
                                    </TableCell>
                                    <TableCell sx={{ border: "1px solid black" }} className='md:text-sm text-xs'>
                                        {row.why}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </div>
    );
};

export default WhatLook;