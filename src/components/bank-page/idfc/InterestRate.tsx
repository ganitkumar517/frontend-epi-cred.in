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
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const InterestRate = () => {
    const table3Data = [
        {
            bank: "Type of Interest Rate ",
            amount:
                "Floating rate linked to RBI’s repo rate",
            desc: [
                "Floating rate based on RBI’s repo rate",
            ],
        },
        {
            bank: "Base Rate Dependency ",
            amount:
                "Interest depends on the prevailing repo rate set by RBI",
            desc: [
                "Same repo-linked structure applies for overseas education loans",
            ],
        },
        {
            bank: "Starting Interest Rate",
            amount:
                "Starts from 9.5%, subject to applicant profile and loan terms",
            desc: [
                "Starts from 9.5%, may vary based on course, country, and financial background",
            ],
        },
    ];
    return (
        <div className="flex flex-col justify-center gap-6 lg:px-20 md:px-10 px-4">
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center">
                Interest Rate of
                <span className="text-gradient"> IDFC First Bank Education Loan</span>
            </h2>
            <div className=" overflow-auto max-w-[1280px]  mx-auto  w-full">
                <TableContainer component={Paper} className="!rounded-none">
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Parameter  ", "Domestic Education", "International Education"].map((header, index) => (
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
                                        sx={{ fontWeight: "bold", border: "1px solid black" }} className='text-xs md:text-sm'
                                    >
                                        {row.bank}
                                    </TableCell>
                                    <TableCell sx={{ border: "1px solid black" }} className='text-xs md:text-sm'>
                                        {row.amount}
                                    </TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} >
                                        <ul className="pl-4">
                                            {Array.isArray(row.desc) ? row.desc.map((item: string, idx: number) => (
                                                <li key={idx} className="md:text-sm text-xs">{item}</li>
                                            )) : <li className="md:text-sm text-xs">{row.desc}</li>}
                                        </ul>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className="flex flex-col gap-6 mt-6  ">
                <p className="  md:text-sm text-xs font-light">The Interest rate depends on various factors:   </p>
                <div className="grid grid-cols-1 gap-4 rounded-lg md:p-4 p-3" style={{ background: 'linear-gradient(90deg, #F1F7FF 0%, #F6F3FF 100%)' }}>
                    {[
                        "Current repo rate",
                        "Moratorium period",
                        "Your academic profile",
                        "Ranking of the university where you want to study",
                        "Your choice of country and the course",
                        "Repayment capacity of the co-borrower provided by you",
                        "Employment prospects post-course completion"
                    ].map((text, index) => (
                        <div key={index} className="flex items-start justify-start md:gap-4 gap-2 font-light">
                            <CheckCircleIcon className="text-[#0066FF]  w-5 h-5" />
                            <p className="md:text-sm text-xs font-normal">{text}</p>
                        </div>
                    ))}
                </div>
            </div>        </div >
    );
};

export default InterestRate;
