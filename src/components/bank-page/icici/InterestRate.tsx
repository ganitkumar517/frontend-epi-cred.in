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
                "Floating interest rate linked to the RBI's repo rate",
            desc: [
                "Floating rate tied to repo rate",
                "Adjusting with economic conditions"
            ],
        },
        {
            bank: "Interest Formula",
            amount:
                "Interest = Repo Rate + Spread based on borrower profile",
            desc: [
                "Interest = Repo Rate + Spread",
                "Depending on credit score",
                "Course and collateral"
            ],
        },
        {
            bank: "Repo Rate",
            amount:
                "Determined by the Reserve Bank of India",
            desc: [
                "Set by RBI",
                "Influences how banks set lending rates"
            ],
        },
        {
            bank: "Spread ",
            amount:
                "Varies by academic profile, loan amount, and creditworthiness",
            desc: [
                "Depends on borrower's profile",
                "Loan terms",
                "Course location"
            ],
        },
    ];
    return (
        <div className="flex flex-col justify-center gap-6 lg:px-20 md:px-10 px-4">
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center">
                Interest Rate of
                <span className="text-gradient"> ICICI Education Loan</span>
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
                                        className="w-1/3 md:text-sm text-xs"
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
                                        sx={{ fontWeight: "bold", border: "1px solid black" }} className="md:text-sm text-xs"
                                    >
                                        {row.bank}
                                    </TableCell>
                                    <TableCell sx={{ border: "1px solid black" }} className="md:text-sm text-xs">
                                        {row.amount}
                                    </TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>
                                        <ul className="pl-4">
                                            {Array.isArray(row.desc) ? row.desc.map((item: string, idx: number) => (
                                                <li key={idx} className="md:text-sm text-xs">{item}</li>
                                            )) : <li className="text-xs md:text-sm">{row.desc}</li>}
                                        </ul>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className="flex flex-col gap-6 mt-6  ">
                <div className="grid grid-cols-1 gap-4 rounded-lg  md:p-4 p-2" style={{ background: 'linear-gradient(90deg, #F1F7FF 0%, #F6F3FF 100%)' }}>
                    {[
                        <div className="flex flex-col gap-4">
                            <p>The interest rate (Spread) of an ICICI Bank education loan depends on various factors</p>
                            <div className="flex xl:flex-row flex-col items-start xl:gap-6 gap-4">
                                <p>→ Current repo rate </p>
                                <p>→ Moratorium period</p>
                                <p>→ Your academic profile</p>
                                <p>→ Ranking of the university where you want to study</p>
                            </div>
                            <div className="flex xl:flex-row flex-col items-start xl:gap-6 gap-4">
                                <p>→ Your choice of country and the course</p>
                                <p>→ Repayment capacity of the co-borrower provided by you</p>
                            </div>
                            <p>→ Employment prospects post-course completion</p>
                        </div>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start justify-start md:gap-4 gap-2 font-light">
                            <CheckCircleIcon className="text-[#0066FF] mt-0.5 w-5 h-5" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>        </div >
    );
};

export default InterestRate;
