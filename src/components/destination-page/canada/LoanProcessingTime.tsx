import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const LoanProcessingTime = () => {

    const columnss = [
        {
            bank: 'Passport',
            interestRate: 'Admission letter from the Canadian university / college',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Pan card',
            interestRate: 'Scorecards of entrance exams (IELTS, TOEFL, GRE GMAT, etc.',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Aadhaar card(student and co-applicant)',
            interestRate: 'Statement of assets and liabilities',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: 'Recent passport-sized photographs',
            interestRate: 'Property documents(if applying for a secured loan) ',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        },
        {
            bank: '10th,  12th, and latest degree mark sheets and certificates',
            interestRate: 'Co-applicant’s income proof (salary slips, ITR returns for the last 2-3 years, form 16, etc.',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li></li>
                </ul>
            ),
        }
    ];

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Tax Deduction on
                <span className='text-gradient'> Interest Payments </span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>It can be costly to repay an education loan, but you can really lower that cost with some tax relief in accordance with Section 80E of the Income Tax Act of 1961. Below is a basic overview of how the repayment and the tax relief really work. </p>
            <p className='md:text-sm text-xs    font-light'>Section 80E will allow you to deduct interest on education loans availed for the sole purpose of higher studies. The deduction is allowed only on the interest part of the repayment of the loan and not on repayment of the principal. Surprisingly, there is no ceiling on the amount of interest that can be deducted.</p>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center lg:mt-6 md:mt-3  '>
                Duration of
                <span className='text-gradient'> Benefits </span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>You can take the tax deduction for a maximum period of eight years from the date you start repaying the loan or from the date you have repaid all the interest, whichever is earlier. So if you repay the loan in six years, you can take those deductions for six years. </p>
            <p className='md:text-sm text-xs    font-light'>The information provided is for general guidance only. Loan terms vary by lender. Read the loan agreement carefully before accepting to understand the terms, interest rates, and repayment obligations.</p>

            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center lg:mt-6 md:mt-3 '>
                Loan Processing
                <span className='text-gradient'> Time </span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>Education loan processing for Canada usually takes around 7 to 20 days, depending on the lender, whether it’s a bank or NBFC.. There is no fixed timeline, as each lender follows its own process. The total time depends on how quickly they verify documents, process the application, approve the loan, and disburse the amount.</p>
            <p className='md:text-sm text-xs    font-light'>Key stages that impact processing time:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <div className="grid xl:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-4 justify-between">
                        {[
                            "Document verification ",
                            "Application processing.",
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
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center lg:mt-6 md:mt-3  '>
                Document Required
                <span className='text-gradient'> for Education loan in Canada </span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>Apart from the eligibility information we discussed earlier, it is actually very much required that you make sure you have all of your documents ready before you apply for an education loan in Canada. The list is actually very long. So here are some general documents that you will need to get a study abroad loan for Canada –</p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Criteria", "Details "].map((header, index) => (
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
                            {columnss.map((row, index) => (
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
