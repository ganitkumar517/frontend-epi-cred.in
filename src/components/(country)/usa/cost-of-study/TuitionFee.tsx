import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';
import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import TitleToDescription from '@/components/services/scholarship/(country-scholarships)/common/TitleToDescription';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React from 'react'

export default function TuitionFee() {
    const tableData = [
        {
            type: 'Computer Science & IT',
            annualFees: '4 years Degree Courses / 1.5–2 years Graduate',
            fees: '$40,000 – $60,000',
        },
        {
            type: 'Business & Management (MBA)',
            annualFees: '2 years',
            fees: '$50,000 – $80,000',
        },
        {
            type: 'Engineering',
            annualFees: '4 years Degree Course / 1.5–2 years Graduate',
            fees: '$45,000 – $65,000',
        },
        {
            type: 'Data Science & AI',
            annualFees: '1.5–2 years Graduate',
            fees: '$50,000 – $70,000',
        },
        {
            type: 'Medicine & Healthcare',
            annualFees: '4-year degree Course',
            fees: '$60,000 – $80,000',
        },
        {
            type: 'Law & Legal Studies (JD)',
            annualFees: '3 years',
            fees: '$60,000 – $70,000',
        },
        {
            type: 'Liberal Arts & Humanities',
            annualFees: '4-year Degree Course',
            fees: '$40,000 – $55,000',
        },
    ];
    const tableData2 = [
        {
            type: 'Classroom-based (Humanities, Business, Social Sci)',
            annualFees: '£15,000 – £21,000 ',
            fees: '1722658 – 2411721',
        },
        {
            type: 'Laboratory-based (Science, Engineering)',
            annualFees: '£17,000 – £25,000',
            fees: '1952346 – 2871097',
        },
        {
            type: 'MBA',
            annualFees: '£15,200 – £28,000',
            fees: '1837502 – 4019536',
        },
    ];
    const tableData3 = [
        {
            type: 'Classroom-based',
            annualFees: '£15,000 – £16,000',
            fees: '1722658 – 1837502',
        },
        {
            type: 'Laboratory-based',
            annualFees: '£19,000 – £20,000',
            fees: '2182034 – 2296878',
        },
    ];
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <TitleToDescription title='Tuition Fees ' description=' in the USA by Program ' />
            <div className='flex flex-col gap-4'>
                <Description description='The top universities (Harvard, Stanford, Yale, Columbia, etc.) are in mostly metropolitan areas of the US, like Boston, New York, etc., so here is a list of programs in these universities, duration, and estimated tuition fees are presented here in a comprehensible way.' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Course', 'Typical Duration', 'Estimated Tuition Fees (per year)'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3'>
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.type}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.annualFees}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.fees}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <Description description='List of the top 5 universities of USA that offer high-paying courses:' />
            <div className='md:text-sm text-xs'>
                <strong> → Massachusetts Institute of Technology</strong> - Engineering and computer science course. <br />
                <strong> → Harvard University</strong> - Business, Law, and Medicine.<br />
                <strong> → Stanford University</strong> - Engineering, computer science, and business<br />
                <strong> → California, Berkeley</strong> - Engineering, Computer Science<br />
                <strong> → Columbia University</strong> - Law, Business, and Liberal Arts
            </div>
        </div>
    )
}
