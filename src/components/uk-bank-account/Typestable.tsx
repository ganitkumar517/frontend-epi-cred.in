import React from 'react'
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
} from '@mui/material';

export default function Typestable() {
    const TableData = [
        {
            type: 'Basic Bank Account',
            items: 'Short-term students or minimal usage (Can not be opened from India)',
            Features: [
                'No monthly fees',
                'No overdraft',
                'Basic debit card access'
            ],
        },
        {
            type: 'International Student Account',
            items: 'New international students in the UK (Can not be opened from India)',
            Features: [
                'International transfers',
                'Easy documentation ',
                'Online setup options'
            ],
        },
        {
            type: 'Student Bank Account',
            items: 'Full-time university students in the UK (Some banks allow it)',
            Features: [
                'Interest-free overdraft',
                'Student offers & discounts',
                'No maintenance fees',
            ],
        },
        {
            type: 'UK Account via ICICI Bank UK',
            items: 'Indian students planning to study in the UK (Can be opened from India)',
            Features: [
                'Can be opened from India',
                'Loan disbursal ready',
                'Support in India and UK',
            ],
        },
    ]

    return (
        <div className='md:px-10 lg:px-20 px-4 '>
            <div className="overflow-auto max-w-[1280px] w-full ">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650 }} aria-label="types of account table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Type of Account', 'Ideal For', 'Main Features'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3 md:text-sm text-xs'>
                                            {header}
                                        </TableCell>
                                    )
                                )}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {TableData.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.type}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.items}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} >
                                        <ul className='list-disc pl-4 md:text-sm text-xs'>
                                            {row.Features.map((feature, idx) => (
                                                <li key={idx}>{feature}</li>
                                            ))}
                                        </ul>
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