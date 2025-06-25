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

const PropellFin = () => {
    const table3Data = [
        {
            bank: "Maximum loan amount",
            amount:
                "Varies",
        },
        {
            bank: "Interest rate ",
            amount:
                "11% - 15 %",
        },
        {
            bank: "Processing fee",
            amount:
                "Varies",
        },
        {
            bank: "Moratorium period",
            amount:
                "2-3 months",
        },
        {
            bank: "Repayment tenure",
            amount:
                "7 to 15 years",
        },
    ];

    const table4Data = [
        {
            bank: "Maximum loan amount",
            amount:
                "US$100,000",
        },
        {
            bank: "Interest rate ",
            amount:
                "From 9.99% (11.16% APR)",
        },
        {
            bank: "Processing fee",
            amount:
                "6.5% (covers: processing application, charges for checking credit, and getting everything ready for you",
        },
        {
            bank: "Moratorium period",
            amount:
                "Entire course duration plus 6 months after graduation",
        },
        {
            bank: "Repayment tenure",
            amount:
                "10 years",
        },
    ];
    return (
        <div className="flex flex-col gap-6 justify-center px-4 md:px-10 lg:px-20  ">
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center">
                <span className="text-gradient">Propelld Finance</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                Among a few, Propelld is also an NBFC that provides education loans without a co-applicant but in select cases only. Propelld evaluates a student’s academic performance and future earning potential to approve loans. Offering quick discounts, attractive interest rates, and flexible repayment plans, Propelld is an excellent option for students seeking an education loan without the need for a co-applicant.
            </p>
            <p className="md:text-sm text-xs  font-light">
                Here are the main features of Propelld Finance’s education loan:
            </p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Feature ", "Information "].map((header, index) => (
                                    <TableCell
                                        key={index}
                                        sx={{
                                            color: "#fff",
                                            fontWeight: "bold",
                                            border: "1px solid black",
                                            textAlign: 'center'
                                        }}
                                        className="w-1/3  text-xs md:text-sm"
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
                                        sx={{ fontWeight: "bold", border: "1px solid black" }} className=" text-xs md:text-sm"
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
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center mt-6">
                <span className="text-gradient">MPOWER Finance</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                MPOWER Financing is a trusted U.S.-based company that offers education loans to international students studying in the U.S. or Canada. MPOWER stands out because it doesn’t require a co-signer, collateral, or credit history. The loan process is simple and fully online, with quick approvals and direct disbursals to schools. It’s a smart, student-friendly solution for financing your international education journey.</p>
            <p className="md:text-sm text-xs  font-light">
                Here are the main features of MPOWER Finance’s education loan:
            </p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Feature ", "Information "].map((header, index) => (
                                    <TableCell
                                        key={index}
                                        sx={{
                                            color: "#fff",
                                            fontWeight: "bold",
                                            border: "1px solid black",
                                            textAlign: 'center'
                                        }}
                                        className="w-1/3  text-xs md:text-sm"
                                    >
                                        {header}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {table4Data.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{
                                        backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#EFE5FF",
                                    }}
                                >
                                    <TableCell
                                        sx={{ fontWeight: "bold", border: "1px solid black" }} className=" text-xs md:text-sm"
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

export default PropellFin;