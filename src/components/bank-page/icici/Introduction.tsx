import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React from 'react'

export default function Introduction() {
    const tableData = [
        {
            feature: 'Loan Amount',
            details: 'Up to ₹3 Crore (based on course and profile); typically up to ₹1.5 Crore',
        },
        {
            feature: 'Eligible Courses',
            details: 'Undergraduate, Postgraduate, Diploma, and Certificate programs',
        },
        {
            feature: 'Covered Expenses',
            details: 'Tuition fees, hostel charges, living expenses, and related academic costs',
        },
        {
            feature: 'Interest Rate',
            details: (
                <>
                    <div>- Domestic: 9.50% per annum</div>
                    <div>- International: 14.25% per annum</div>
                </>
            ),
        },
        {
            feature: 'Loan Tenure',
            details: 'Up to 10 years',
        },
        {
            feature: 'Margin Money',
            details: '0% to 15% based on loan amount and university',
        },
        {
            feature: 'Processing Fee',
            details: 'Up to 2% of the loan amount',
        },
        {
            feature: 'Other Charges',
            details: 'No hidden charges',
        },
        {
            feature: 'Prepayment Charges',
            details: 'No penalty on early repayment',
        },
        {
            feature: 'Processing Time',
            details: '5 to 7 working days after complete document submission',
        },
        {
            feature: 'Tax Benefits',
            details: '100% tax deduction on interest under Section 80E (applicable under the old tax regime)',
        },
    ]

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <p className='md:text-sm text-xs font-light   '>Are you planning to study abroad but worried about finances? You can opt for an education loan to cover your overseas study expenses like accommodation costs, travel costs, academic materials, and many more.  An ICICI education loan offers students competitive interest rates, 100% coverage, and flexible terms. Leave your financial stress behind and focus on your studies. </p>
            <p className='md:text-sm text-xs font-light   '>We’ll explore ICICI education loan eligibility, documents required, interest rates, and how you can apply seamlessly with EpiCred.  </p>
            <p className='md:text-sm text-xs font-light   '>ICICI Bank is a leading private-sector bank established in 1994 offering banking products and financial services to both retail and corporate customers. Students can opt for a hassle-free loan and benefit from timely loan disbursement.</p>
            <p className='md:text-sm text-xs font-light  '>A partner bank of EpiCred we help students finance their education loan by an ICICI education loan. Our dedicated team works around the clock to guarantee the best deal for you. We have provided an overview of the key details of an ICICI education loan. </p>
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
