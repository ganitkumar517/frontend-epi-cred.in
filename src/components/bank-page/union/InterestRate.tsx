import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const InterestRate = () => {

    const tableData = [
        {
            category: 'Loans Secured Under CGFSEL Scheme',
            rows: [
                {
                    loanSlab: 'Up to ₹7.50 lakh',
                    baseRate: 'EBLR',
                    additionalRate: 'For Boys (E): 2.00% / For Girls (F): 2.00%',
                    totalInterestRate: 'Boys (D+E): 11.25% / Girls (D+F): 11.25%'
                }
            ]
        },
        {
            category: 'Loans Secured Under CGFSEL Scheme',
            rows: [
                {
                    loanBracket: 'Up to ₹4.00 lakh',
                    baseRate: 'EBLR',
                    premiumRate: 'Boys (E): 3.25% / Girls (F): 2.75%',
                    overallRate: 'Boys (D+E): 12.50% / Girls (D+F): 12.00%'
                },
                {
                    loanBracket: 'Above ₹4.50 lakh - ₹7.50 lakh',
                    baseRate: 'EBLR',
                    premiumRate: 'Boys (E): 3.00% / Girls (F): 2.50%',
                    overallRate: 'Boys (D+E): 12.25% / Girls (D+F): 11.75%'
                },
                {
                    loanBracket: 'Above ₹7.50 lakh',
                    baseRate: 'EBLR',
                    premiumRate: 'Boys (E): 2.10% / Girls (F): 1.60%',
                    overallRate: 'Boys (D+E): 11.35% / Girls (D+F): 10.85%'
                }
            ]
        }
    ];


    const columns = [
        {
            bank: 'Up to ₹40 Lakh',
            interestRate: 'No need for collateral or third-party assurance, regardless of the guarantor’s financial standing. Voluntarily offering collateral may make you eligible for a reduced interest rate',
        },
        {
            bank: 'Above ₹40 Lakh',
            interestRate: 'Physical collateral worth at least 50% of the sanctioned loan (including accrued interest during study and moratorium) must be provided. A 0.50% interest discount applies if 100% or more collateral is pledged',
        },
    ];

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Interest Rates of Union
                <span className='text-gradient'> Bank of India Education Loan Schemes</span>
            </h2>
            <p className='md:text-sm text-xs font-light'> Union Bank of India offers competitive interest rates on its education loan schemes. Below is a detailed breakdown:</p>
            <h3 className='md:text-base text-sm font-semibold text-[#02347d]'>Union Education</h3>
            <p className='md:text-sm text-xs font-light'>Below is the table for the Union Education loan scheme, showing interest rates based on different loan amount slabs:</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Eligibility for Students</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        "Students who secure admission to full-time medical courses (MBBS, MD, MS) in premier institutes listed by Union Bank of India through entrance exams are eligible ",
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Eligibility for Co-applicants</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        "The co-applicant or guarantor can be either of the student’s parents or spouse",
                        "The income or financial standing of the co-applicant/guarantor will not be factored into loan approval",
                        "The co-applicant/guarantor must have a minimum credit score (CIC or equivalent) of 650 or a score of –1",
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Quantum of Loan:</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        "Maximum loan amount: Up to ₹200 lakh",
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Margin</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        "A fixed margin of 10% applies, regardless of the loan amount",
                        "Scholarships received by the student will count toward the margin and must be deposited into the designated bank account ",
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <p className='md:text-sm text-xs font-semibold'>Security / Collateral</p>
            <p className='md:text-sm text-xs font-light'>The type of security required depends on the loan amount. Here is a breakdown to guide you:</p>
            <div className=" overflow-auto max-w-[1280px] mx-auto  w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow
                                sx={{ backgroundColor: "#640075", border: "1px solid black" }}
                            >
                                {["Loan Amount Range", "Required Security"].map((header, index) => (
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
                            {columns.map((row, index) => (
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
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Expenses Covered</h3>
                <div className="grid xl:grid-cols-6 md:grid-cols-2 grid-cols-1  gap-4">
                    {[
                        "Tuition Fees",
                        "Cost of books",
                        'Hostel charges',
                        "Mess charges",
                        "Living expenses",
                        "Insurance premium"
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Repayment Tenure</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        "The repayment period is up to 180 months (15 years) after the moratorium ends",
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className="w-full overflow-x-auto max-w-[1280px] mx-auto mt-6">
                <TableContainer className="!rounded-none" component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid #640075' }}>
                        <TableHead className="!border-b-[#640075]">
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className="w-1/4 md:text-sm text-xs">Loan Amount Slab</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className="w-1/4 md:text-sm text-xs">Base Rate (D)</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className="w-1/4 md:text-sm text-xs">Additional Rate / Premium Rate</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }} className="w-1/4 md:text-sm text-xs">Total Interest Rate</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {tableData.map((section) => (
                                <React.Fragment key={section.category}>
                                    <TableRow>
                                        <TableCell colSpan={4} sx={{ backgroundColor: '#640075', color: 'white', fontWeight: 'bold', textAlign: 'center', border: '1px solid black' }} className="md:text-sm text-xs">
                                            {section.category}
                                        </TableCell>
                                    </TableRow>
                                    {section.rows.map((row, index) => {
                                        // Normalize row fields for consistent access
                                        const loanSlab = (row as any).loanSlab ?? (row as any).loanBracket ?? '';
                                        const additionalRate = (row as any).additionalRate ?? (row as any).premiumRate ?? '';
                                        const totalInterestRate = (row as any).totalInterestRate ?? (row as any).overallRate ?? '';
                                        return (
                                            <TableRow
                                                key={loanSlab}
                                                sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                            >
                                                <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className="w-1/4 md:text-sm text-xs">
                                                    {loanSlab}
                                                </TableCell>
                                                <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className="w-1/4 md:text-sm text-xs">
                                                    {row.baseRate}
                                                </TableCell>
                                                <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className="w-1/4 md:text-sm text-xs">
                                                    {additionalRate}
                                                </TableCell>
                                                <TableCell sx={{ border: '1px solid black', textAlign: 'center' }} className="w-1/4 md:text-sm text-xs">
                                                    {totalInterestRate}
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })}
                                </React.Fragment>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <h3 className='md:text-base text-sm font-semibold text-[#02347d]'>Union Medicos</h3>
            <p className='md:text-sm text-xs font-light'><span className='font-semibold'>Motive:</span> To cover all essential education-related expenses such as tuition fees, books, deposits, hostel and mess charges, living costs, gadgets, insurance, and admission fees.</p>



        </div >
    )
}

export default InterestRate