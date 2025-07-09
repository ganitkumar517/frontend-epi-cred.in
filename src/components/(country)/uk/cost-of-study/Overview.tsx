import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';
import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React from 'react'

export default function Overview() {
    const tableData = [
        {
            level: 'Undergraduate',
            cost: '£11,400 - £38,000',
            notes: 'Typically, undergraduate courses in England, Wales and Northern Ireland are for 3 years and in Scotland for 4 years'

        },
        {
            level: 'Postgraduate',
            cost: '£9,000 - £30,000',
            notes: 'Most of the PG programs in the UK last one year'

        },

    ];

    const tableData2 = [
        {
            type: 'Private Accommodation',
            cost: '£750 (London), £554 (Rest of UK)',
            notes: 'Typically, undergraduate courses in England, Wales and Northern Ireland are for 3 years and in Scotland for 4 years'
        },
        {
            type: 'Household bills',
            cost: '£140 (London), £80 (Rest of UK)',
            notes: 'Most of the PG programs in the UK last one year'
        },
        {
            type: 'Groceries',
            cost: '£155 (London), £116 (Rest of UK)',
            notes: 'Typically, undergraduate courses in England, Wales and Northern Ireland are for 3 years and in Scotland for 4 years'
        },
        {
            type: 'Public Transport',
            cost: '£103 (London), £54 (Rest of UK)',
            notes: 'Most of the PG programs in the UK last one year'
        },
        {
            type: 'Mobile Phone Bill',
            cost: 'London and Rest of UK: £18',
            notes: 'Typically, undergraduate courses in England, Wales and Northern Ireland are for 3 years and in Scotland for 4 years'
        },
        {
            type: 'Dining Out',
            cost: '£150 (London), £80 (Rest of UK)',
            notes: 'Most of the PG programs in the UK last one year'
        }
    ];
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <DescriptionToTitle title='Costs in UK' description='Overview of Study ' />
            <div className='flex flex-col gap-4'>
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Tuition Fees</p>
                <Description description='Here is a table showing the tuition fees for various programs in the UK:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Level of Study', 'Cost', 'Notes'].map(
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
                <p className='lg:text-xl md:text-base text-sm font-bold text-[#02347D]'>Living Expenses</p>
                <Description description='Below is a table outlining the estimated living expenses for students studying in the UK:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Type of Expenses', 'Cost', 'Notes'].map(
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
                                    <TableCell sx={{ border: '1px solid black' }}>{row.cost}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.notes}</TableCell>

                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
                <Description description='These expenses may vary depending on the university and the city you live in.' />
                <CTAButton buttonText='Use the Tool!' onClick={() => window.location.href = '/cost-of-studying-abroad'} description='Use Our Cost of Studying Abroad Tool to Find Out How Much Funds You Need' />
            </div>
        </div>
    )
}
