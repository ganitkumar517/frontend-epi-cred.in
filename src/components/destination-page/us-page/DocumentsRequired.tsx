import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const DocumentsRequired = () => {

    const column = [
        {
            bank: 'Passport',
            interestRate: 'Admission letter from the Canadian university / college',
        },
        {
            bank: 'Pan card',
            interestRate: 'Scorecards of entrance exams (IELTS, TOEFL, GRE GMAT, etc.',
        },
        {
            bank: 'Aadhaar card(student and co-applicant)',
            interestRate: 'Statement of assets and liabilities',
        },
        {
            bank: 'Recent passport-sized photographs',
            interestRate: 'Property documents(if applying for a secured loan) ',
        },
        {
            bank: '10th,  12th, and latest degree mark sheets and certificates',
            interestRate: 'Co-applicant’s income proof (salary slips, ITR returns for the last 2-3 years, form 16, etc. ',
        }
    ];


    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className="md:text-xl lg:text-2xl text-base  font-bold text-center">
                Documents Required for   <span className="text-gradient">Education Loan in the USA</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                Apart from the eligibility information we discussed earlier, it is actually very much required that you make sure you have all of your documents ready before you apply for an education loan in the USA. The list is actually very long. So here are some general documents that you will need to get a study abroad loan for the USA–
            </p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Criteria  ", "Details "].map((header, index) => (
                                    <TableCell
                                        key={index}
                                        sx={{
                                            color: "#fff",
                                            fontWeight: "bold",
                                            border: "1px solid black",
                                            textAlign: "center"
                                        }}
                                        className="w-1/2 md:text-sm text-xs"
                                    >
                                        {header}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {column.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{
                                        backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#EFE5FF",
                                    }}
                                >
                                    <TableCell
                                        sx={{ fontWeight: "bold", border: "1px solid black" }} className='md:text-sm text-xs'
                                    >
                                        {row.bank}
                                    </TableCell>
                                    <TableCell sx={{ border: "1px solid black" }} className='md:text-sm text-xs'>
                                        {row.interestRate}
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

export default DocumentsRequired;
