import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';

const BestStudyAbroad = () => {

    const tableData = [
        { costType: 'State Bank of India ', amountEUR: 'Starting from 9.90% ' },
        { costType: 'Avanse Financial Services', amountEUR: '14.55% (Base Rate) + Spread  ' },
        { costType: 'ICICI Bank', amountEUR: 'Starting from 9.50 %  ' },
        { costType: 'IDFC First Bank', amountEUR: 'Starting from 9.5% ' },
        {
            costType: 'Bank of Baroda', amountEUR: '9.45% (for premier institutes) Starting from 9.95% (for non - premier institutes) '
        },
        { costType: 'Prodigy Finance ', amountEUR: '7.3% fixed + 5.06% variable ' },
        { costType: 'Credila', amountEUR: 'Starting from 10.25% ' },
        { costType: 'Auxilo ', amountEUR: '15.10 % (Base Rate) + Spread ' },
        { costType: 'Leap Finance ', amountEUR: 'Starting from 8.45% ' },
        { costType: 'Punjab National Bank ', amountEUR: 'Starting from 10.35%  ' },
    ]





    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Education Loans from
                <span className='text-gradient'> Chandigarh for Studying Abroad</span>
            </h2>
            <p className='md:text-sm text-xs font-light'>Are you thinking beyond India? If you have plans to study in countries like Canada, the UK, the USA, Germany, or Australia, your expenses will shoot up. This is sometimes 4 to 5 times higher than in Indian colleges. But lenders in Chandigarh are prepared for that too. Education loans for abroad studies are built to handle every possible cost, be it college fees, flights, stay, insurance, and even things like exam or visa charges. You do not always need to mortgage your house, either. The good thing is that many lenders offer unsecured loans if your university ranks well. These are a few top lenders offering loans for overseas education:</p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto ">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Bank/NBFC Name ', 'Interest Rate '].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>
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
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <p className='md:text-sm text-xs font-light'>Many of these lenders are open to giving loans without asking for property as collateral and yes, most of the loan process can be done online with the right support.</p>
        </div>
    )
}

export default BestStudyAbroad