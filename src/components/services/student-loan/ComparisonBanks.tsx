import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';

const ComparisonBanks = () => {
    const tableData = [
        {
            bank: 'Income Proof',
            amount: 'Co-borrowers must demonstrate a stable source of income to ensure repayment capability',
        },
        {
            bank: 'Nationality',
            amount: 'Must be an Indian Citizen',
        },
        {
            bank: 'Age',
            amount: 'Typically, between 16 and 35 years of age',
        },
        {
            bank: 'Admission Status',
            amount: 'Must have secured admission in recognized and accredited educational institutions in India or abroad',
        },
        {
            bank: 'Co-borrower Requirement',
            amount: 'A Co-borrower is usually required, often a parent or guardian, who provides proof of income and financial stability',
        },
        {
            bank: 'Academic Performance ',
            amount: 'Some banks require a minimum percentage (e.g., 50%) in previous academic qualifications (HSC/Graduation)',
        }
    ];

    const table3Data = [
        {
            bank: 'Principle Amount',
            amount: 'The original sum of money borrowed from the lender, which must be repaid along with interest.',
        },
        {
            bank: 'Interest Rate',
            amount: 'The percentage charged on the principal amount for borrowing money. It can be fixed or floating.',
        },
        {
            bank: 'Equated Monthly Installment(EMI)',
            amount: 'The fixed monthly payment that includes both principal and interest, making it easier to budget.',
        },
        {
            bank: 'Tenure',
            amount: 'The duration over which the loan is to be repaid, typically ranging from 1 to 15 years for education loans.',
        },
        {
            bank: 'Credit Score',
            amount: 'A numerical representation of a borrowers creditworthiness, influencing loan approval and interest rates..',
        },
        {
            bank: 'Collateral',
            amount: 'An asset pledged by the borrower to secure a secured loan; may not be required for unsecured loans.',
        },
        {
            bank: 'Processing Fee',
            amount: 'A fee charged by the lender for processing the loan application, which can vary by institution.',
        },
        {
            bank: 'Prepayment',
            amount: 'The option to pay off part or all of the loan before the end of the tenure, potentially saving on the interest costs. Some lenders may charge a fee for this.',
        },
        {
            bank: 'Grace Period',
            amount: 'A period during which no payments are required, often applicable in education loans until after graduation. ',
        },
        {
            bank: 'Moratorium Period',
            amount: 'A temporary suspension of loan repayments that may be offered during challenging times; interest may still accrue during this period.',
        },
        {
            bank: 'Co-applicant',
            amount: 'An individual who shares responsibility for repaying the loan with the primary borrower, often improving eligibility and terms. ',
        },
        {
            bank: 'Amortization',
            amount: 'The gradual repayment of the loan through regular EMIs, where the interest portion decreases over time while the principal portion increases.',
        }
    ];

    const tablesData = [
        {
            bank: 'Collateral Requirement',
            amount: 'Often required for higher amounts ',
            rate: 'May require collateral above certain limits, but some offer collateral-free loans up to ₹7.5 Lakh',
            net: 'Most of them do not require collateral'
        },
        {
            bank: 'Interest Rate Range',
            amount: 'Range	8.15% to 16%',
            rate: '8.05% to 12% ',
            net: 'Starts from 9.99% onwards'
        },
        {
            bank: 'Processing Time',
            amount: 'Generally quick (1-3 weeks)',
            rate: 'Moderate (2-4 weeks)',
            net: 'Fast processing (often within a week) '
        },
        {
            bank: 'Prepayment Options',
            amount: 'Available with possible charges',
            rate: 'Generally allowed without charges',
            net: 'Can vary by lender'
        },
        {
            bank: 'Eligibility Criteria',
            amount: 'Based on income and credit score',
            rate: 'Government guidelines and income criteria apply',
            net: 'Varies; often more flexible'
        },
        {
            bank: 'Repayment Tenure',
            amount: 'Around 15 years',
            rate: 'Around 15 years',
            net: 'Around 15 years'
        },
        {
            bank: 'Loan Amount Range',
            amount: 'Up to ₹2 Crore',
            rate: 'Up to ₹1.5 Crore',
            net: 'Up to ₹1 Crore'
        }
    ];
    return (
        <div>
            <div className='flex flex-col justify-center items-center pt-16 px-4' >
                <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] font-bold text-center'>Comparison Of  <span className='text-gradient'> Private Banks, Public Banks and NBFC's</span> </h2>
                <p className=' md:px-10 md:text-sm text-xs px-4 py-6' >Selecting the correct education loan provider is crucial since all of them have varying advantages. Public banks provide lower rates of interest and government support, whereas private banks provide faster processing and convenient repayment facilities. NBFCs are ideal for those who lack collateral or a good credit rating. Here is a brief comparison:</p>
                <div className="overflow-auto w-full px-4 lg:px-20 mt-6">
                    <TableContainer component={Paper}>
                        <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    {['Factor', 'Private Banks', 'Public Sector Banks', 'NBFCs'].map(
                                        (header, index) => (
                                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }}>
                                                {header}
                                            </TableCell>
                                        )
                                    )}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {tablesData.map((row, index) => (
                                    <TableRow
                                        key={index}
                                        sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                    >
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.bank}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }}>{row.amount}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }}>{row.rate}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }}>{row.net}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
            </div>
            <div className='mt-16 flex flex-col justify-center items-center px-4'>
                <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] font-bold text-center'>Eligibility For an   <span className='text-gradient'> Education Loan</span> </h2>
                <p className='lg:px-20 md:px-10 text-xs md:text-sm px-4 py-6' >Eligibility requirements for education loans vary marginally from bank to bank, but there are certain general requirements that are applicable to most institutions. In the table below, you can read through these general requirements to be eligible for an education loan: </p>
                <div className="overflow-auto w-full px-4 lg:px-20 mt-6">
                    <TableContainer component={Paper}>
                        <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    {['Criteria', 'Detail'].map(
                                        (header, index) => (
                                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }}>
                                                {header}
                                            </TableCell>
                                        )
                                    )}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {tableData.map((row, index) => (
                                    <TableRow
                                        key={index}
                                        sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                    >
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.bank}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }}>{row.amount}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>


            </div>
            <div className='mt-16 flex flex-col justify-center items-center px-4'>
                <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] font-bold text-center'>Terms To Remember While   <span className='text-gradient'> Taking An Education Loan</span> </h2>
                <p className='lg:px-20 md:px-10 text-xs md:text-sm px-4 py-6' >If you are someone who is considering taking an education loan, there are certain terms you should keep in mind that will help you in this process and help you choose the right one according to your needs. In the image below, you can see some of the basic terms you should be aware of: </p>
                <div className="overflow-auto w-full px-4 lg:px-20 mt-6">
                    <TableContainer component={Paper}>
                        <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    {['Terms', 'Detail'].map(
                                        (header, index) => (
                                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }}>
                                                {header}
                                            </TableCell>
                                        )
                                    )}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {table3Data.map((row, index) => (
                                    <TableRow
                                        key={index}
                                        sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                    >
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.bank}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }}>{row.amount}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>

            </div>
        </div>
    )
}

export default ComparisonBanks
