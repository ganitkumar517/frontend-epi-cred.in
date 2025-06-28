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

const DomesticAbroad = () => {
    const table3Data = [
        {
            bank: "Margin Money Needed",
            amount:
                "5% –10%, varies by lender",
            amounts:
                "10% – 15%, could be higher based on the lender",
        },
        {
            bank: "What’s Covered ",
            amount:
                "Covers tuition, basic living costs, and books",
            amounts:
                "Includes tuition, living costs, travel, and academic materials",
        },
        {
            bank: "Lender Policies",
            amount:
                "Generally, more relaxed due to lower overall expenses",
            amounts:
                "Stricter terms because of higher loan amounts",
        },
        {
            bank: "Role of Private Lenders",
            amount:
                "Many private banks and NBFCs offer full coverage without margin money",
            amounts:
                "Some lenders offer full funding, though often at higher interest",
        },
        {
            bank: "Support & Government Aid ",
            amount:
                "Broader access to government schemes and financial support",
            amounts:
                "Limited government aid, with select programs for overseas studies",
        },
    ];

    return (
        <div className="flex flex-col gap-6 justify-center px-4 md:px-10 lg:px-20  ">
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center">
                Education Loan Margin   <span className="text-gradient">for Domestic vs Abroad Studies </span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                The margin money in education loan for domestic studies is typically lower than for international studies. Let’s understand this in more detail through the table below:
            </p>
            <div className=" overflow-auto max-w-[1070px] mx-auto  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Criteria", "Loan for Studying in India", "Loan for Studying in Abroad"].map((header, index) => (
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
                                    <TableCell sx={{ border: "1px solid black" }} className="text-xs md:text-sm">
                                        {row.amounts}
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

export default DomesticAbroad