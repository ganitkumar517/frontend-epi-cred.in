import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';
import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React from 'react'

export default function Overview() {
    const tableData = [
        {
            level: 'Undergraduate',
            cost: 'NZ$22,000–32,000',
            notes: 'Could be higher for subjects like medicine and veterinary science'
        },
        {
            level: 'Postgraduate (Master’s)',
            cost: 'NZ$26,000–37,000',
            notes: '-'
        },
        {
            level: 'PhD',
            cost: 'NZ$6,500–9,000',
            notes: 'Same fees as domestic students in most fields'
        },

    ];

    const tableData2 = [
        {
            type: 'Utilities',
            cost: 'NZ$23',
        },
        {
            type: 'Internet',
            cost: 'NZ$8',
        },
        {
            type: 'Food',
            cost: 'NZ$120',
        },
        {
            type: 'Insurance',
            cost: 'NZ$8',
        },
        {
            type: 'Transport',
            cost: 'NZ$35',
        },
        {
            type: 'Phone Plan',
            cost: 'NZ$10',
        }
    ];
    const tableData3 = [
        {
            purpose: 'Visa Requirement (minimum for 1 year)',
            cost: 'NZD15,000',
            notes: 'Required proof of funds for student visa'
        },
        {
            purpose: 'Recommended by University of Auckland',
            cost: 'NZD20,000–25,000',
            notes: 'Actual living costs may vary depending on your lifestyle and city you choose to live in'
        },
    ];
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <DescriptionToTitle title='Costs in New Zealand' description='Overview of Study ' />
            <div className='flex flex-col gap-4'>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Tuition Fees</p>
                <Description description='This table outlines the typical annual tuition fees in New Zealand across different study levels, including notes on specific programs:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Study Level', 'Annual Tuition Fees (NZD)', 'Notes'].map(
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.level}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.cost}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.notes}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className='flex flex-col gap-4'>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Living Expenses (Estimated)</p>
                <Description description='Below is an estimate of weekly living expenses in New Zealand, covering essential costs like utilities, food, transport, and more:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Item', 'Cost Per Week (NZD)'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/2'>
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
                                    <TableCell sx={{ border: '1px solid black' }}>{row.cost}</TableCell>

                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
                <Description description='These expenses may vary depending on the university and the city you live in. ' />
            </div>
            <div className='flex flex-col gap-4'>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Additional Costs</p>
                <Description description='This table highlights additional costs to consider when studying in New Zealand, including visa fund requirements and recommended living expenses.' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Purpose', 'Cost (NZD)', 'Notes'].map(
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.purpose}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.cost}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.notes}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
                <CTAButton buttonText='Use the Tool!' onClick={() => window.location.href = '/cost-of-studying-abroad'} description='Use Our Cost of Studying Abroad Tool to Find Out How Much Funds You Need' />
            </div>
        </div>
    )
}
