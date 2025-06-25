import React from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
} from "@mui/material";

const Significance = () => {
    const table3Data = [
        {
            bank: "Reduces Loan Amount",
            amount:
                "Lower loan amount = lower total repayment + lower interest burden",
        },
        {
            bank: "Affects Interest Accumulation ",
            amount:
                "Since you’re borrowing less, the interest that accumulates is also lower ",
        },
        {
            bank: "Demonstrates Financial Credibility ",
            amount:
                "A higher margin payment shows lenders that the borrower has some financial backing or commitment",
        },
        {
            bank: "Impacts Repayment Tenure",
            amount:
                "With a smaller loan amount due to margin money, borrowers can repay faster and save on interest",
        },
    ];

    return (
        <div className="flex flex-col gap-6 justify-center px-4 md:px-10 lg:px-20  ">
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center">
                Significance of Margin Money   <span className="text-gradient">in Total Education Loan Payoff </span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                Margin money is an important factor in education loan repayment because it determines the amount to be contributed by students or their parents for the first time and the amount to be repaid in total.
            </p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Steps", "Details "].map((header, index) => (
                                    <TableCell
                                        key={index}
                                        sx={{
                                            color: "#fff",
                                            fontWeight: "bold",
                                            border: "1px solid black",
                                        }}
                                        className="w-1/3 text-xs md:text-sm"
                                    >
                                        {header}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {table3Data.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{
                                        backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#EFE5FF",
                                    }}
                                >
                                    <TableCell
                                        sx={{ fontWeight: "bold", border: "1px solid black" }} className="text-xs md:text-sm"
                                    >
                                        {row.bank}
                                    </TableCell>
                                    <TableCell sx={{ border: "1px solid black" }} className="text-xs md:text-sm">
                                        {row.amount}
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

export default Significance