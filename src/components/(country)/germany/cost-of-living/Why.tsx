import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';

const Why = () => {
    const tableData = [
        { costType: 'Rent (1-BHK outside city center)', amountEUR: '€714 – €1,252', amountINR: '₹63,146 – ₹1,10,839' },
        { costType: 'Food & Groceries', amountEUR: '€250 – €450', amountINR: '₹22,125 – ₹39,825' },
        { costType: 'Health Insurance', amountEUR: '€80 – €130', amountINR: '₹7,080 – ₹11,505' },
        { costType: 'Public Transportation (Monthly Pass)', amountEUR: '€52 – €74', amountINR: '₹4,590 – ₹6,558' },
        { costType: 'Utilities (Electricity, Heating, Water, etc.)', amountEUR: '€212 – €519', amountINR: '₹18,736 – ₹45,903' },
        { costType: 'Internet (Unlimited, 60 Mbps+)', amountEUR: '€37 – €53', amountINR: '₹3,279 – ₹4,684' },
        { costType: 'Mobile Plan (10 GB+ Data)', amountEUR: '€11 – €42', amountINR: '₹937 – ₹3,743' },
        { costType: 'Entertainment', amountEUR: '€50 – €110', amountINR: '₹4,425 – ₹9,735' },
    ]


    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4   '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                Why Understanding the <span className='text-gradient'> cost of living in Germany is Important ? </span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                Every student's lifestyle is different, but understanding these costs early can help you make smart choices once you're there. Germany offers incredible value for education, but don't forget to look beyond tuition. Knowing your potential monthly expenses gives you a clear picture—and if needed, an education loan can also cover your living costs, not just tuition fees.
            </p>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center md:mt-6 mt-4'>
                Average Monthly <span className='text-gradient'> Living Expense in Germany </span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light'>
                The average monthly cost of living in Germany depends on different factors and the lifestyle of students. The top 3 factors affecting the cost of living in Germany are accommodation, food, and the place or location. Many universities are located in the metro cities, so the accommodation is expensive if you are not living in on-campus housing. The average monthly living expense in Germany ranges from €1,000 to €1,500 (₹88,000 to ₹1.3 lakh), depending on lifestyle and location.. Here is the list of the average monthly cost of living in Germany.
            </p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Cost Type', 'Amount (€)', 'Amount (INR)'].map(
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

export default Why

