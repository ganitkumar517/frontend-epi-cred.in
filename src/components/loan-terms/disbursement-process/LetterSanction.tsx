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

const LetterSanction = () => {
    const table3Data = [
        {
            bank: "A Loan Sanction Letter by the lender (such as a bank or financial institution) to the borrower once the loan application has been approved. It outlines the terms and conditions of the loan, including the sanctioned loan amount, interest rate, repayment schedule, and any other relevant conditions",
            amount:
                "A Loan Sanction Letter by the lender when they actually transfer the sanctioned loan amount to the borrower's account. It serves as confirmation that the agreed-upon funds have been disbursed to the borrower and are now available for use as per the loan agreement terms",
        },
    ];


    return (
        <div className="flex flex-col gap-6 justify-center px-4 md:px-10 lg:px-20  ">
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center">
                Loan Disbursement   <span className="text-gradient">Letter vs. Sanction Letter </span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                A "Loan Sanction Letter" and a "Loan Disbursement Letter" are two distinct documents used in the loan process:
            </p>
            <div className=" overflow-auto max-w-[1070px] mx-auto  w-full">
                <TableContainer component={Paper} className="!rounded-none">
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Loan Sanction Letter", "Loan Disbursement Letter"].map((header, index) => (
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
                                        sx={{ border: "1px solid black" }} className="text-xs md:text-sm"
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

export default LetterSanction;