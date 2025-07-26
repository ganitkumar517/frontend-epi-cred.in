import React, { useState } from 'react'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";


const Connection = () => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleTalkToExpert = () => {
        setIsDialogOpen(true);
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };

    const row = [
        {
            bank: 'Axis Bank',
            interestRate: '8.65% to 11.75%',
            processingFees: (
                <ul style={{ listStyleType: 'disc', paddingLeft: '', margin: 0 }}>
                    <li>No margin on education loan upto 400000 </li>
                    <li>5% margin on education loan above 400000 for studies in India </li>
                    <li>15% on education loan </li>
                    <li>15% margin on education loan above 400000 for studies abroad </li>
                </ul>
            ),
        },
        {
            bank: 'ICICI Bank',
            interestRate: 'Need-based finance to meet the expenses will be considered taking into account margin norms ',
            processingFees: (
                <ul style={{ listStyleType: 'disc', paddingLeft: '', margin: 0 }}>
                    <li>No margin for premier institutesGST</li>
                    <li>  15% margin for institutes in other categories </li>
                </ul>
            ),
        },
        {
            bank: 'IDFC First Bank ',
            interestRate: 'Starting from 9.70%',
            processingFees: (
                <ul style={{ listStyleType: 'disc', paddingLeft: '', margin: 0 }}>
                    <li>Upto 100% financing </li>
                </ul>
            ),
        },

    ];

    const rows = [
        {
            bank: 'SBI',
            interestRate: 'Starting from 11.00%',
            processingFees: (
                <ul style={{ listStyleType: 'disc', paddingLeft: '', margin: 0 }}>
                    <li>Up to 4 lakh: Nil </li>
                    <li>Above 4 lakh: 5% for studies in India, 15% for studies in abroad  </li>
                </ul>
            ),
        },
        {
            bank: 'Union Bank of India',
            interestRate: 'Starting from 9.50% to 14.25%',
            processingFees: (
                <ul style={{ listStyleType: 'disc', paddingLeft: '', margin: 0 }}>
                    <li>Up to 4 lakhs: Nil  </li>
                    <li>Above 4 lakhs: studies in India 5%, studies abroad 15%  </li>
                    <li>NRI students (irrespective of the loan amount): 15% </li>
                </ul>
            ),
        },
        {
            bank: 'Punjab National Bank',
            interestRate: 'Starting from 10.30%',
            processingFees: (
                <ul style={{ listStyleType: 'disc', paddingLeft: '', margin: 0 }}>
                    <li>Up to 4 lakhs: NIL </li>
                    <li> Above 4 lakhs: 15% </li>
                </ul >
            ),
        },
        {
            bank: 'Bank of Baroda',
            interestRate: 'Starting from Repo + 3.75%',
            processingFees: (
                <ul style={{ listStyleType: 'disc', paddingLeft: '', margin: 0 }}>
                    <li>Upto Rs. 4.00 Lakh: NIL </li>
                    <li>Above Rs. 4.00 Lakh: 5% </li>
                </ul >
            ),
        },
    ];

    const column = [
        {
            bank: 'InCred ',
            interestRate: 'Starting from 10.25% to 14%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>NIL </li>
                </ul>
            ),
        },
        {
            bank: 'Avanse Financial Services',
            interestRate: 'Starting from 10.50% to 15%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>No margin money required </li>
                </ul>
            ),
        },
        {
            bank: 'Auxilo',
            interestRate: 'Starting from 10.75%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>100% financing, no margin money required </li>
                </ul>
            ),
        },
        {
            bank: 'Leap Finance',
            interestRate: 'Starting from 10.75%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Upto 100% financing </li>
                </ul>
            ),
        },
        {
            bank: 'Prodigy Finance',
            interestRate: 'Starting from 10.75%',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Nil </li>
                </ul>
            ),
        },
    ];

    return (
        <div className='flex flex-col gap-6 px-4 md:px-10 lg:px-20 '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>What Is the Connection Between  <span className='text-gradient'>  Margin Money and Study Costs?</span> </h2>
            <p className='md:text-sm text-xs    font-light'>The concept of margin money in education loan is directly linked to the overall study costs. The margin is essentially the borrower’s financial commitment towards their education, and the rest is provided by the lender. The higher the margin percentage, the more funds you'll have to put down initially. This may influence the amount you'll need to save or borrow from other sources. Planning for this margin money in education loan can impact your overall education cost, and this includes your tuition fees, living costs, and miscellaneous expenses.</p>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center mt-6'>Margin Money in Education   <span className='text-gradient'>  Loan by Different Lenders</span> </h2>
            <p className='md:text-sm text-xs    font-light'>Public sector banks require higher margin money compared to private banks or NBFCs. Therefore, students need to bear a large part of the total cost themselves. On the other hand, most private banks and NBFCs provide education loans with negligible or even zero margin money. This is the reason that private sector banks and NBFCs are highly popular among students who require full funding.</p>
            <h3 className='md:text-base lg:text-xl text-sm   font-bold text-center mt-3'>Margin Money of  <span className='text-gradient'> Public Sector Banks</span> </h3>
            <div className="overflow-auto w-full ">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2 text-xs md:text-sm'>Name of the Bank</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2 text-xs md:text-sm'>Margin Money Required </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {rows.map((row, index) => (
                                <TableRow
                                    key={row.bank}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className=' text-xs md:text-sm'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='pl-7  text-xs md:text-sm'>{row.processingFees}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <h3 className='md:text-base lg:text-xl text-sm   font-bold text-center '>Margin Money of  <span className='text-gradient'>Private Sector Banks </span> </h3>
            <div className="overflow-auto w-full ">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2 text-xs md:text-sm'>Bank Name</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2 text-xs md:text-sm'>Margin Money Required </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {row.map((row, index) => (
                                <TableRow
                                    key={row.bank}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className=' text-xs md:text-sm'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='pl-7  text-xs md:text-sm'>{row.processingFees}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <h3 className='md:text-base lg:text-xl text-sm   font-bold text-center '> Margin Money for <span className='text-gradient'>NBFCs</span> </h3>
            <div className="overflow-auto w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2 text-xs md:text-sm'>Name of the Bank</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2 text-xs md:text-sm'>Margin Money Required </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {column.map((row, index) => (
                                <TableRow
                                    key={row.bank}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className=' text-xs md:text-sm'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className=' text-xs md:text-sm' >{row.processingFees}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <p className='md:text-sm text-xs    font-light'>If you are someone who wants his/her studies to be 100% financed through an education loan, then NBFCS are perfect option. Interest rates may be slightly higher, but you get everything covered. </p>
            <div className=' mt-6'>
                <div className=' flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 xl:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                    <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-justify md:text-left'>
                        If you’re ever confused or not sure what to do, just ask someone for help. You can always call or text an <span className='font-semibold'>EpiCred</span> advisor or counselor—they’re there to guide you. EpiCred has helped thousands of students get advice on education loans and studying abroad. Whether you talk to someone directly or just get the information you need, it’s a great place to start your journey.
                    </p>
                    <a href='#form'>
                        <button className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg'>
                            <p
                                className='font-bold text-center text-gradient '

                            >
                                Talk To Our Expert
                            </p>
                        </button>
                    </a>
                </div>
            </div>
            <ClaimFormDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize='Education Loan'
                onClickName="lenders Education Loan"
                leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
            />
        </div>
    )
}

export default Connection
