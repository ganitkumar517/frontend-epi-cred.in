import Image from 'next/image'
import React from 'react'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const HowToCalculate = () => {
    // Table data from the image
    const amortizationTableData = [
        { month: 1, emi: '₹32,238.15', roomBoard: '₹7,238.15', interestPaid: '₹25,000.00', balanceLeft: '₹29,92,761.85' },
        { month: 2, emi: '₹32,238.15', roomBoard: '₹7,298.47', interestPaid: '₹24,939.68', balanceLeft: '₹29,85,463.38' },
        { month: 3, emi: '₹32,238.15', roomBoard: '₹7,359.29', interestPaid: '₹24,878.86', balanceLeft: '₹29,78,104.09' },
        { month: 4, emi: '₹32,238.15', roomBoard: '₹7,420.62', interestPaid: '₹24,817.53', balanceLeft: '₹29,70,683.47' },
        { month: 5, emi: '₹32,238.15', roomBoard: '₹7,482.45', interestPaid: '₹24,755.70', balanceLeft: '₹29,63,201.02' },
        { month: 6, emi: '₹32,238.15', roomBoard: '₹7,544.81', interestPaid: '₹24,693.34', balanceLeft: '₹29,55,656.21' },
        { month: 7, emi: '₹32,238.15', roomBoard: '₹7,607.68', interestPaid: '₹24,630.47', balanceLeft: '₹29,48,048.53' },
        { month: 8, emi: '₹32,238.15', roomBoard: '₹7,671.08', interestPaid: '₹24,567.07', balanceLeft: '₹29,40,377.45' },
        { month: 9, emi: '₹32,238.15', roomBoard: '₹7,735.00', interestPaid: '₹24,503.15', balanceLeft: '₹29,32,642.45' },
        { month: 10, emi: '₹32,238.15', roomBoard: '₹7,799.45', interestPaid: '₹24,438.70', balanceLeft: '₹29,24,842.99' },
        { month: 11, emi: '₹32,238.15', roomBoard: '₹7,864.46', interestPaid: '₹24,373.69', balanceLeft: '₹29,16,978.53' },
        { month: 12, emi: '₹32,238.15', roomBoard: '₹7,930.00', interestPaid: '₹24,308.15', balanceLeft: '₹29,09,048.53' }
    ];

    return (
        <div className='flex flex-col gap-6 mt-12'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                How to Calculate the <span className='text-gradient'>Education Loan EMI  </span>
            </h2>
            <p className="md:text-sm text-xs font-light">
                If you want to manually calculate your EMI you can do it using the formula:
            </p>
            <p className="md:text-sm text-xs font-bold">
                EMI = P × R × (1 + R)^n / [(1 + R)^n - 1]
            </p>
            <p className="md:text-sm text-xs font-light">
                Where:
                <br className='font-bold' />P = Loan amount you're borrowing
                <br className='font-bold' />R = Monthly interest rate (not annual)
                <br className='font-bold' />n = Number of months you'll take to repay the loan
            </p>
            <p className="md:text-sm text-xs font-light">
                This is the basic info the EMI calculator needs to work out your monthly payments.
            </p>
            <p className="md:text-sm text-xs  font-bold">
                Example
                <br className='font-light' />Let's say Abhishek takes an education loan of ₹30,00,000 to pursue higher studies abroad. The annual interest rate of 10% for a term of 15 years (180 months). The monthly interest rate becomes 0.83% (≈ 10 / 12).
            </p>
            <p className='text-[#02347d] font-bold'>Using the EMI formula:</p>
            <p className="md:text-sm text-xs font-bold">
                <br />EMI = P × R × (1 + R)^n / [(1 + R)^n - 1]
                <br className='font-light' />Where:
                <br />P = ₹30,00,000
                <br />R = 0.00833 (monthly interest rate)
                <br />n = 180 (number of months)
            </p>
            <p className="md:text-sm text-xs font-light">
                Abhishek takes an education loan for his master's degree during his 2 years of course, he doesn't have to pay anything, because the bank offers a full moratorium covered under education loan. After completing the course, he gets a 6-month grace period to find a job and settle down.
            </p>
            <p className="md:text-sm text-xs font-light">
                So, Abhishek has started repaying the EMI after 2.5 years. Till the moratorium period, no interest is compounded during this time.
            </p>
            <p className="md:text-sm text-xs font-light">
                Your monthly EMI comes out to ₹32,238.
                <br />So, every month, Abhishek will pay ₹32,238 until the loan is fully repaid. In the beginning, a bigger chunk goes toward interest, but over time, more of your EMI pays off the principal. This pattern continues until the loan is fully paid off.
            </p>
            <p className="md:text-sm text-xs font-light">
                Here's the updated amortization table showing quarterly payments for a loan of ₹30,00,000 at 10% annual interest over 15 years, with a monthly EMI of ₹32,238:
            </p>
            <div className="overflow-auto max-w-[1280px] mx-auto w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="amortization table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: "#640075", border: "1px solid black" }}>
                                {["Month", "EMI (₹)", "Room & Board", "Interest Paid (₹)", "Balance Left (₹)"].map((header, index) => (
                                    <TableCell
                                        key={index}
                                        sx={{ color: "#fff", fontWeight: "bold", border: "1px solid black", textAlign: "center" }}
                                        className="md:text-sm text-xs"
                                    >
                                        {header}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {amortizationTableData.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{ backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#EFE5FF" }}
                                >
                                    <TableCell sx={{ fontWeight: "bold", border: "1px solid black" }} className='md:text-sm text-xs'>{row.month}</TableCell>
                                    <TableCell sx={{ border: "1px solid black", textAlign: 'center' }} className='md:text-sm text-xs'>{row.emi}</TableCell>
                                    <TableCell sx={{ border: "1px solid black", textAlign: 'center' }} className='md:text-sm text-xs'>{row.roomBoard}</TableCell>
                                    <TableCell sx={{ border: "1px solid black", textAlign: 'center' }} className='md:text-sm text-xs'>{row.interestPaid}</TableCell>
                                    <TableCell sx={{ border: "1px solid black", textAlign: 'center' }} className='md:text-sm text-xs'>{row.balanceLeft}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </div>
    );
};

export default HowToCalculate;