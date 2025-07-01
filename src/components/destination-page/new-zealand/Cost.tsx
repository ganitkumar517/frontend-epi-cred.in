import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';

const Cost = () => {
    const tableData = [
        {
            bank: 'Undergraduate',
            amount: 'NZD22,000–32,000',
            rate: 'Higher for subjects like medicine and veterinary science',
        },
        {
            bank: 'Postgraduate (Master’s)',
            amount: 'NZD26,000–37,000',
            rate: '$12,770 ',
        },
        {
            bank: 'PhD',
            amount: 'NZD6,500–9,000',
            rate: 'Same fees as domestic students in most fields',
        },
        {
            bank: ' Private Nonprofit Four Year',
            amount: '$41,540 ',
            rate: '$14,650 ',
        }

    ]

    const tableDatas = [
        {
            bank: 'Utilities',
            amount: 'NZD23',
        },
        {
            bank: 'Internet',
            amount: 'NZD8',
        },
        {
            bank: 'Food',
            amount: 'NZD120',
        },
        {
            bank: 'Insurance',
            amount: 'NZD8',
        },
        {
            bank: 'Transport',
            amount: 'NZD35',
        },
        {
            bank: 'Mobile Phone Plan',
            amount: 'NZD10',
        }

    ]

    const tableDatass = [
        {
            bank: 'Visa Requirement (minimum for 1 year)',
            amount: 'NZD15,000',
            rate: 'Required proof of funds for student visa',
        },
        {
            bank: 'Recommended by University of Auckland',
            amount: 'NZD20,000–25,000',
            rate: 'Actual living costs may vary by lifestyle and city',
        },

    ]

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4   '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                Cost of Education
                <span className='text-gradient'> in the New Zealand</span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                The expense of education in New Zealand for an Indian student is extremely different based on the course and the university attended.
            </p>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                <span className='text-gradient'> Tuition Fee</span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Tuition fees in New Zealand vary by study level and course, with professional programs typically costing more. Here’s a breakdown of average annual fees for Indian students.
            </p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Study Level', 'Annual Tuition Fees (NZD)', 'Notes'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amount}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.rate}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                <span className='text-gradient'> Living Expenses (Estimated)</span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Breakdown of common weekly costs for students, covering essentials such as food, transport, and utilities in New Zealand.
            </p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Item ', 'Cost per Week (NZD)'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>
                                            {header}
                                        </TableCell>
                                    )
                                )}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {tableDatas.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amount}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                <span className='text-gradient'> Additional Costs</span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Breakdown of common weekly costs for students, covering essentials such as food, transport, and utilities in New Zealand.
            </p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Purpose ', 'Cost (NZD)', 'Notes'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>
                                            {header}
                                        </TableCell>
                                    )
                                )}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {tableDatass.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amount}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.rate}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </div>
    )
}

export default Cost

