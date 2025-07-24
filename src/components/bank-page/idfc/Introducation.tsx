import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React from 'react'

export default function Introduction() {
    const tableData = [
        {
            feature: 'Loan Amount',
            details:
                (
                    <>
                        <div>- Up to ₹1.5 Cr with collateral</div>
                        <div>- Up to ₹75 Lakh without collateral</div>
                    </>
                ),
        },
        {
            feature: 'Interest Rate',
            details: ['ROI Starting from 9.5% '],
        },
        {
            feature: 'Processing Fee',
            details: 'Up to 1.5% of the Loan Amount or as per any special scheme run by the bank',
        },
        {
            feature: 'Loan Tenure',
            details: 'Maximum 15 years',
        },
        {
            feature: 'Moratorium Period',
            details: 'Course duration plus 12 months',
        },
        {
            feature: 'Age',
            details: 'Minimum 18 years',
        },
        {
            feature: 'Processing Time',
            details: 'Few days post document submission',
        },
        {
            feature: 'Tax Benefits',
            details: 'Applicable under Section 80E',
        },
        {
            feature: 'Prepayment Charges',
            details: 'No penalty ',
        },
        {
            feature: 'Margin Money',
            details: 'None (may vary by profile) ',
        },
        {
            feature: 'Eligible Applicants',
            details: 'Indian citizens, including NRIs',
        },
        {
            feature: 'Admission Requirement',
            details: 'Admission confirmation required post-eligibility compliance; Pre-admission loans are also sanctioned',
        },
        {
            feature: 'Accepted Co-Borrowers',
            details: 'Parents, siblings, spouse, in-laws',
        },
        {
            feature: 'Coverage - Academic',
            details: 'Tuition, examination fees, library/lab charges, books, uniforms, equipment',
        },
        {
            feature: 'Coverage - Living Expenses',
            details: 'Accommodation and daily living costs',
        },
        {
            feature: 'Coverage - Additional Expenses',
            details: 'Travel, laptop/computer, overseas and medical insurance premiums',
        },
    ]

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <p className='md:text-sm text-xs font-light   '>Worried about how to fund your higher education with rising education costs? Like lakhs of students, you too can opt for an IDFC First Bank education loan hassle-free with flexible loan terms and competitive interest rates.</p>
            <p className='md:text-sm text-xs font-light   '>IDFC First Bank is a leading private-sector bank offering a wide range of financial and banking services, formed in 2018 through the merger of IDFC Bank and Capital First. Education loans are offered for over 35,000 eligible courses across 4,500+ universities worldwide, helping students fund their global academic journey.`</p>
            <p className='md:text-sm text-xs font-light  '>Here we have provided an overview of the education loan by IDFC First Bank</p>
            <div className="w-full overflow-x-auto  max-w-[1280px] mx-auto ">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Feature', 'Details'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='text-xs md:text-sm'>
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='text-xs md:text-sm'>{row.feature}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm'>{row.details}</TableCell>

                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </div>
    )
}
