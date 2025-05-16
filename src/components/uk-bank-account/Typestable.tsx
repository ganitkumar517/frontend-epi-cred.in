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
        <div className='md:px-10 lg:px-24'>
        <div className="overflow-auto">
            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="types of account table">
                    <TableHead>
                        <TableRow sx={{ backgroundColor: '#640075' }}>
                            {['Type of Account', 'Ideal For', 'Main Features'].map(
                                (header, index) => (
                                    <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold' }}>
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
                                <TableCell sx={{ fontWeight: 'bold' }}>{row.type}</TableCell>
                                <TableCell>{row.items}</TableCell>
                                <TableCell>{row.Features}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </div>
        </div>
    )
}