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

const StepsClaim = () => {
    const table3Data = [
        {
            bank: "Obtain an interest certificate",
            amount:
                "Request it from your bank/lender. It should clearly show the interest and principal breakup",
        },
        {
            bank: "File your Income Tax Return ",
            amount:
                "Use the correct form. It is generally ITR-1 or ITR-2 for salaried individuals",
        },
        {
            bank: "Enter deduction under Section 80E",
            amount:
                "Input the interest amount under “Deductions under Chapter VI-A” in your ITR form",
        },
        {
            bank: "Attach or upload required documents",
            amount:
                "Upload interest certificate and any other documents required during e-verification",
        },
    ];

    return (
        <div className="flex flex-col gap-6 justify-center px-4 md:px-10 lg:px-20  ">
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center">
                Steps to Claim  <span className="text-gradient">Tax Benefits Under Section 80E </span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                Here’s how you can claim education loan tax benefits:
            </p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Step/Action", "Details "].map((header, index) => (
                                    <TableCell
                                        key={index}
                                        sx={{
                                            color: "#fff",
                                            fontWeight: "bold",
                                            border: "1px solid black",
                                            textAlign: 'center'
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
                                        sx={{ fontWeight: "bold", border: "1px solid black" }}
                                        className=" text-xs md:text-sm"
                                    >
                                        {row.bank}
                                    </TableCell>
                                    <TableCell sx={{ border: "1px solid black" }} className=" text-xs md:text-sm">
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

export default StepsClaim;