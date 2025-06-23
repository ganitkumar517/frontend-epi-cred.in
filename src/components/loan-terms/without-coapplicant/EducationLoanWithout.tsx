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

const EducationLoanWithout = () => {
    const table3Data = [
        {
            bank: "Co-Applicant Requirement",
            amount:
                "Mandatory (usually parent/family member)",
            desc: [
                "Not required (for select lenders/cases)",
            ],
        },
        {
            bank: "Collateral Requirement ",
            amount:
                "May or may not be required (depends on loan amount and lender)",
            desc: [
                "Usually not required (for select NBFCs/international lenders)",
            ],
        },
        {
            bank: "Eligibility",
            amount:
                "Based on co-applicant's income, credit, and student profile",
            desc: [
                "Based on student's academics, university ranking, work experience (for some), or selection at lender's partner universities",
            ],
        },
        {
            bank: "Repayment Responsibility",
            amount:
                "Shared by applicant and co-applicant",
            desc: [
                "Solely on applicant (or as per lender's terms)",
            ],
        },
        {
            bank: "Tax Benefits (Section 80E)",
            amount:
                "Available for loans from Indian banks/NBFCs",
            desc: [
                "Not available for loans from international lenders",
            ],
        },
        {
            bank: "Typical Lenders",
            amount:
                "Indian public/private banks, NBFCs",
            desc: [
                "Select NBFCs (like Propelld, MPOWER, Prodigy), international lenders (Prodigy Finance, MPOWER)",
            ],
        },
    ];
    return (
        <div className="flex flex-col gap-6 justify-center px-4 md:px-10 lg:px-20  ">
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center">
                What is an Education Loan
                <span className="text-gradient"> Without a Co-Applicant?</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                An education loan without a co-applicant means the student is solely responsible for the loan and does not need a guarantor or co-signer. These loans are generally offered based on the student's academic profile, course, university, and future earning potential.
            </p>
            <p className="md:text-sm text-xs  font-light">
                Here are the main differences between Co-Applicant and Without Co-Applicant education loans:
            </p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Feature/Criteria", "With Co-Applicant (Typical Indian Banks/NBFCs)", "Without Co-Applicant (Select NBFCs/International Lenders) "].map((header, index) => (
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
                                    <TableCell sx={{ border: '1px solid black' }}>
                                        <ul className="pl-4">
                                            {Array.isArray(row.desc) ? row.desc.map((item: string, idx: number) => (
                                                <li key={idx} className=" text-xs md:text-sm">{item}</li>
                                            )) : <li className=" text-xs md:text-sm">{row.desc}</li>}
                                        </ul>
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

export default EducationLoanWithout;