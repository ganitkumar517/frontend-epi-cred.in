import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const LoanProcessingTime = () => {

    const column = [
        {
            bank: 'ID Proof ',
            interestRate: 'Passport, PAN card',
        },
        {
            bank: 'Admission Letter',
            interestRate: 'Acceptance letter in any course of a recognized university in Germany.',
        },
        {
            bank: 'Blocked Account ',
            interestRate: 'Bank confirmation letter for the blocked account with proof of the minimum amount.',
        },
        {
            bank: 'Financial Documents',
            interestRate: 'Last 3 months’ salary slips, Last 2 years’ Form 16, Last 3 years’ income tax returns (ITRs), Balance sheets and profit & loss accounts (if applicable), business proof (if applicable), Bank statements for the last 6 months',
        },
        {
            bank: 'Academic Documents',
            interestRate: '10th mark sheet, 12th mark sheet, Available semester mark sheets/transcripts, Degree Entrance exam scores (GRE/IELTS/TOEFL/ GMAT)',
        }
    ];

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Loan Processing
                <span className='text-gradient'> Time </span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>Loan Processing time is the duration where the loan approval and disbursement take place. It depends on the lender (Banks/ NBFCs etc) and may vary based on the internal procedure and document process. </p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <div className="grid xl:grid-cols-5 md:grid-cols-2 grid-cols-1 gap-4 justify-between">
                        {[
                            "Factors affecting the Loan processing time",
                            "Loan approval by lender",
                            "Disbursement of the approval loan amount",
                            "Application review and evaluation etc."
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <h2 className="md:text-xl lg:text-2xl text-base  font-bold text-center">
                Documents Required for   <span className="text-gradient">Education Loan for Germany</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                When applying for a study loan there are a few documents you need to provide.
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
    )
}

export default LoanProcessingTime
