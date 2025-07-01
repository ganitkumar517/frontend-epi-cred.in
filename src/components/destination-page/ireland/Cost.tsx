import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';

const Cost = () => {
    const tableData = [
        { costType: "Undergraduate Tuition", amountEUR: 'Free(plus €3,000 student services charge)', amountINR: 'From €9,750 (~US $11,400) per year' },
        { costType: "Postgraduate Tuition", amountEUR: 'From €4,000 per year)', amountINR: 'From €4,000 (~US $4,700) per year' },
        { costType: 'Average Living Costs', amountEUR: '€12,000 (~ US $ 14,000) per year', amountINR: '€ 12,000 (~US $14,000) per year' },
    ]


    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4   '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                Cost of   <span className='text-gradient'> Education in Ireland</span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Well, we have compelling reasons to study in Ireland. But what about the cost? It is true that the cost of education in this country is slightly less than that of the US or UK. But still, that amount is also very high. It is possible that your savings wouldn’t be enough to cover them and an education loan to study in Ireland becomes essential.
            </p>
            <p className=' text-justify  md:text-sm text-xs  font-light'>Below, we have mentioned some of the common expenses that you will have to bear annually while you study in Ireland.</p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Category', 'EU/EEA Students', 'Non - EU/EEA Students'].map(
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
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.costType}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amountEUR}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.amountINR}</TableCell>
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

