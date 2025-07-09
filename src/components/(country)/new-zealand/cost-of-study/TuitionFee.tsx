import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';
import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import TitleToDescription from '@/components/services/scholarship/(country-scholarships)/common/TitleToDescription';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React from 'react'

export default function TuitionFee() {
    const tableData = [
        {
            type: 'Humanities, Social Sciences, Law, Business',
            annualFees: '£14,000 – £27,000',
            fees: '1607814 – 3100785',
        },
        {
            type: 'Science, Engineering, Computer Science',
            annualFees: '£19,000 – £41,000',
            fees: '2182034 – 4708599',
        },
        {
            type: 'Architecture, Design, Geography, Music',
            annualFees: '£16,000 – £35,000',
            fees: '1837502 – 4019536',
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
            <TitleToDescription title='Tuition Fees ' description=' in the UK by Program ' />
            <div className='flex flex-col gap-4'>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Undergraduate Programs</p>
                <Description description='Below is a table showing typical annual tuition fees for undergraduate programs in the UK across various fields of study, along with their approximate costs in INR:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Program Type', 'Typical Annual Tuition Fee', 'Average Tuition Fees (INR)'].map(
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
            <div className='flex flex-col gap-4'>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Postgraduate/master's Programs </p>
                <Description description='Here’s a table outlining the typical annual tuition fees for postgraduate programs in the UK, along with their approximate costs in INR:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Program Type', 'Typical Annual Tuition Fee', 'Average Tuition Fees (INR)'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3'>
                                            {header}
                                        </TableCell>
                                    )
                                )}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {tableData2.map((row, index) => (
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
            <div className='flex flex-col gap-4'>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Doctoral (PhD) Programs</p>
                <Description description='Below is a table summarizing the tuition fees for doctoral (PhD) programs in the UK, including approximate amounts in INR:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Program Type', 'Typical Annual Tuition Fee', 'Average Tuition Fees (INR)'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3'>
                                            {header}
                                        </TableCell>
                                    )
                                )}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {tableData3.map((row, index) => (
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
            <Description description='INR values are approximate and may vary depending on the exchange rate.' />
        </div>
    )
}
