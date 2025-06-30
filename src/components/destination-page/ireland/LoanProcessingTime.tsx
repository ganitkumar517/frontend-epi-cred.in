import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const LoanProcessingTime = () => {

    const column = [
        {
            bank: 'ID Proof ',
            interestRate: 'ID proof like Driving License, PAN Card, Passport, Voter ID, or Aadhaar Card can be used ',
        },
        {
            bank: 'Address Proof',
            interestRate: 'Aadhaar Card, Voter ID, Passport, Utility Bills, or Rent Agreement ',
        },
        {
            bank: 'Academic Documents',
            interestRate: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>10th, 12th, and latest degree marksheets & certificates  </li>
                    <li>Entrance exam scores (GRE/GMAT/ SAT/IELTS/TOEFL) </li>
                </ul>
            ),
        },
        {
            bank: 'Fee Structure',
            interestRate: 'You’ll need to submit fee structure of the university ',
        },
        {
            bank: 'Financial Documents (Co-applicant/Sponsor)',
            interestRate: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Income proof like Salary slips, ITR for last 2-3 years would work </li>
                    <li> Last six months’ bank statement from your co-applicant   </li>
                    <li> Form 16 (if salaried) or Business proof (if self-employed) </li>
                </ul>
            ),
        }
    ];

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Loan Processing
                <span className='text-gradient'> Time </span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>Education loan processing for Ireland usually takes around 7 to 20 days, depending on the lender (bank or NBFC). There is no fixed timeline, as each lender follows its own process. The total time depends on how quickly they verify documents, process the application, approve the loan, and disburse the amount.</p>
            <p className='md:text-sm text-xs    font-light'>Key stages that impact processing time:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <div className="grid xl:grid-cols-5 md:grid-cols-2 grid-cols-1 gap-4 justify-between">
                        {[
                            "Document verification",
                            "Application Processing",
                            "Loan approval",
                            "Fund disbursement"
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
                Documents Required for   <span className="text-gradient"> An Education Loan for Ireland</span>
            </h2>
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
                                        sx={{ fontWeight: "bold", border: "1px solid black" }}
                                        className='md:text-sm text-xs'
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
