import Image from 'next/image'
import React from 'react'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const HowToCalculate = () => {

    // Table data from the image
    const interestTableData = [
        {
            tenure: 'One year',
            totalAmount: '5,802,456',
            totalInterest: '8,02,456',
            interestRate: '10%'
        },
        {
            tenure: 'Two Year',
            totalAmount: '60,91,152',
            totalInterest: '10,91,152',
            interestRate: '10%'
        },
        {
            tenure: 'Three Year',
            totalAmount: '63,88,920',
            totalInterest: '13,88,920',
            interestRate: '10%'
        },
        {
            tenure: 'Four Year',
            totalAmount: '66,95,760',
            totalInterest: '16,95,760',
            interestRate: '10%'
        },
        {
            tenure: 'Five Year',
            totalAmount: '70,11,540',
            totalInterest: '20,11,540',
            interestRate: '10%'
        },
    ];


    return (
        <div className='flex flex-col gap-6 mt-12'>
            <h2 className="md:text-xl lg:text-2xl text-base  font-bold text-center">
                How to calculate the total <span className="text-gradient">interest in the EpiCred Interest Calculator tool?  </span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                Let's understand with a table.
            </p>
            <p className="md:text-sm text-xs  font-light">Assume the loan amount is 50 lacs and interest rate =10%, and check the interest in 5 years, you will clearly find the difference. This is the reason this tool helps a lot of students while calculating the financial budget. </p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan interest table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Year of Tenure", "Total Amount", "Total Interest Paid", "Interest Rate"].map((header, index) => (
                                    <TableCell
                                        key={index}
                                        sx={{
                                            color: "#fff",
                                            fontWeight: "bold",
                                            border: "1px solid black",
                                            textAlign: "center"
                                        }}
                                        className="md:text-sm text-xs"
                                    >
                                        {header}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {interestTableData.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{
                                        backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#EFE5FF",
                                    }}
                                >
                                    <TableCell sx={{ fontWeight: "bold", border: "1px solid black" }} className='md:text-sm text-xs'>
                                        {row.tenure}
                                    </TableCell>
                                    <TableCell sx={{ border: "1px solid black", textAlign: 'center' }} className='md:text-sm text-xs'>
                                        {row.totalAmount}
                                    </TableCell>
                                    <TableCell sx={{ border: "1px solid black", textAlign: 'center' }} className='md:text-sm text-xs'>
                                        {row.totalInterest}
                                    </TableCell>
                                    <TableCell sx={{ border: "1px solid black", textAlign: 'center' }} className='md:text-sm text-xs'>
                                        {row.interestRate}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </div >
    );
};

export default HowToCalculate;
